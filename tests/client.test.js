import { describe, it, expect, beforeEach, vi } from 'vitest'
import { request, session, ApiError } from '../src/api/client'

const json = (status, body) => new Response(body == null ? null : JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

beforeEach(() => {
  localStorage.clear()
  vi.restoreAllMocks()
})

describe('api client', () => {
  it('sends the bearer token', async () => {
    session.write({ accessToken: 'A1', refreshToken: 'R1' })
    const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(json(200, { ok: true }))
    await request('GET', '/api/profile')
    expect(fetch.mock.calls[0][1].headers.Authorization).toBe('Bearer A1')
  })

  it('refreshes once on 401 and retries with the new token', async () => {
    session.write({ accessToken: 'old', refreshToken: 'R1' })
    const fetch = vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, opt) => {
      if (url === '/api/auth/refresh') return json(200, { accessToken: 'new', refreshToken: 'R2', user: {} })
      return opt.headers.Authorization === 'Bearer new' ? json(200, { id: 1 }) : json(401, { code: 'unauthorized', error: 'expired' })
    })
    // three requests fail at once -> only ONE refresh call
    const results = await Promise.all([request('GET', '/a'), request('GET', '/b'), request('GET', '/c')])
    expect(results).toEqual([{ id: 1 }, { id: 1 }, { id: 1 }])
    expect(fetch.mock.calls.filter(([u]) => u === '/api/auth/refresh')).toHaveLength(1)
    expect(session.read().refreshToken).toBe('R2')
  })

  it('clears the session when refresh fails', async () => {
    session.write({ accessToken: 'old', refreshToken: 'reused' })
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) =>
      url === '/api/auth/refresh' ? json(401, { error: 'invalid refresh token' }) : json(401, { error: 'expired' }))
    await expect(request('GET', '/api/profile')).rejects.toBeInstanceOf(ApiError)
    expect(session.read()).toBeNull()
  })

  it('maps validation errors to details per field', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(json(422, { code: 'validation_failed', error: 'validation failed', details: { title: 'is required' } }))
    const err = await request('POST', '/api/news', {}).catch((e) => e)
    expect(err.status).toBe(422)
    expect(err.details.title).toBe('is required')
  })

  it('returns null for 204', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 204 }))
    expect(await request('DELETE', '/api/news/1')).toBeNull()
  })
})
