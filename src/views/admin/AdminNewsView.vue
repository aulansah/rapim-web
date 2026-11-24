<template>
  <h1>Berita</h1>
  <form class="card stack" @submit.prevent="save">
    <h2>{{ editing ? 'Ubah berita' : 'Berita baru' }}</h2>
    <div class="grid two">
      <label class="field">Tag <input v-model.trim="f.tag" placeholder="Update / Pengumuman" />
        <span v-if="errs.tag" class="err">Tag wajib diisi (maksimal 40 karakter).</span></label>
      <label class="field">Judul <input v-model.trim="f.title" />
        <span v-if="errs.title" class="err">Judul wajib diisi (3–200 karakter).</span></label>
    </div>
    <label class="field">Isi <textarea v-model="f.body"></textarea></label>
    <div class="row">
      <button class="btn primary" :disabled="busy">{{ editing ? 'Simpan perubahan' : 'Terbitkan' }}</button>
      <button v-if="editing" class="btn" type="button" @click="reset">Batal</button>
    </div>
  </form>

  <div class="card table-wrap" style="margin-top:16px">
    <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
      <table>
        <thead><tr><th>Tag</th><th>Judul</th><th>Waktu</th><th></th></tr></thead>
        <tbody>
          <tr v-for="n in data" :key="n.id">
            <td><span class="tag">{{ n.tag }}</span></td>
            <td>{{ n.title }}</td>
            <td class="small muted">{{ fmtDateTime(n.timestamp) }}</td>
            <td class="row" style="flex-wrap:nowrap">
              <button class="btn sm" type="button" @click="edit(n)">Ubah</button>
              <button class="btn sm danger" type="button" @click="remove(n)">{{ confirmId === n.id ? 'Konfirmasi hapus' : 'Hapus' }}</button>
            </td>
          </tr>
        </tbody>
      </table>
    </LoadState>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import { fmtDateTime } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/news'), [])
const f = reactive({ tag: '', title: '', body: '' })
const editing = ref(null)
const errs = ref({})
const busy = ref(false)
const confirmId = ref(null)

function reset() {
  Object.assign(f, { tag: '', title: '', body: '' })
  editing.value = null
  errs.value = {}
}
function edit(n) {
  Object.assign(f, { tag: n.tag, title: n.title, body: n.body || '' })
  editing.value = n.id
}

async function save() {
  busy.value = true
  errs.value = {}
  try {
    if (editing.value) await api.put(`/api/news/${editing.value}`, { ...f })
    else await api.post('/api/news', { ...f })
    toast(editing.value ? 'Berita berhasil diperbarui' : 'Berita berhasil diterbitkan')
    reset()
    reload()
  } catch (e) {
    if (e.status === 422) errs.value = e.details
    else toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  } finally {
    busy.value = false
  }
}

// Two-step delete: first click arms, second click deletes (no blocking confirm dialog).
async function remove(n) {
  if (confirmId.value !== n.id) {
    confirmId.value = n.id
    return
  }
  confirmId.value = null
  try {
    await api.del(`/api/news/${n.id}`)
    toast('Berita berhasil dihapus')
    reload()
  } catch (e) {
    toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  }
}
</script>
