// Tiny fetch wrapper for rapim-api.
//
// - Adds `Authorization: Bearer <accessToken>`.
// - On 401 it refreshes the token ONCE (shared by all requests that failed at
//   the same time) and retries; if refresh fails the session is cleared.
// - Errors become ApiError with the backend's code/message/details.

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error || `HTTP ${status}`)
    this.status = status
    this.code = body?.code
    this.details = body?.details || {}
  }
}

const KEY = 'rapim.session'

export const session = {
  read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null } catch { return null }
  },
  write(s) {
    try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY) } catch { /* private mode */ }
  },
}

let refreshing = null
let onSessionChange = () => {}
export function setSessionListener(fn) { onSessionChange = fn }

async function parse(res) {
  if (res.status === 204) return null
  const text = await res.text()
  if (!text) return null
  try { return JSON.parse(text) } catch { return { error: text } }
}

async function refreshTokens() {
  const s = session.read()
  if (!s?.refreshToken) return false
  const res = await fetch('/api/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken: s.refreshToken }),
  })
  if (!res.ok) {
    session.write(null)
    onSessionChange(null)
    return false
  }
  const pair = await res.json()
  session.write(pair)
  onSessionChange(pair)
  return true
}

export async function request(method, path, body, { retry = true } = {}) {
  const s = session.read()
  const headers = { Accept: 'application/json' }
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (s?.accessToken) headers.Authorization = `Bearer ${s.accessToken}`

  const res = await fetch(path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })

  if (res.status === 401 && retry && !path.startsWith('/api/auth/')) {
    refreshing ??= refreshTokens().finally(() => { refreshing = null })
    if (await refreshing) return request(method, path, body, { retry: false })
  }
  const data = await parse(res)
  if (!res.ok) throw new ApiError(res.status, data)
  return data
}

export const api = {
  get: (p) => request('GET', p),
  post: (p, b = {}) => request('POST', p, b),
  put: (p, b) => request('PUT', p, b),
  patch: (p, b) => request('PATCH', p, b),
  del: (p) => request('DELETE', p),
}
