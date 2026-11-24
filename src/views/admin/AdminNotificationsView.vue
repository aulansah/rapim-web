<template>
  <h1>Notifikasi</h1>
  <form class="card stack" @submit.prevent="publish">
    <h2>Kirim ke semua peserta</h2>
    <label class="field">Judul <input v-model.trim="f.title" placeholder="Sesi Panel Diskusi dimulai 10 menit lagi" /></label>
    <label class="field">Buka halaman (deep link)
      <select v-model="f.link">
        <option value="">Tidak ada</option>
        <option v-for="l in links" :key="l.value" :value="l.value">{{ l.label }} — {{ l.value }}</option>
      </select>
    </label>
    <div><button class="btn primary" :disabled="f.title.length < 3 || busy">Kirim</button></div>
    <p class="small muted" style="margin:0">Notifikasi akan disimpan dan dikirimkan ke seluruh perangkat peserta yang mengaktifkan notifikasi.</p>
  </form>
  <div class="card" style="margin-top:16px">
    <h2>Riwayat</h2>
    <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
      <ul class="list">
        <li v-for="n in data" :key="n.id"><div>{{ n.title }}<div class="small muted">{{ n.subtitle }}<span v-if="n.link"> · {{ n.link }}</span></div></div></li>
      </ul>
    </LoadState>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/notifications'), [])
const f = reactive({ title: '', link: 'rapim://app/rundown' })
const busy = ref(false)
const links = [
  { label: 'Rundown', value: 'rapim://app/rundown' }, { label: 'Presensi', value: 'rapim://app/presence' },
  { label: 'Feedback', value: 'rapim://app/feedback' }, { label: 'Berita', value: 'rapim://app/news' },
  { label: 'Ask the BoE', value: 'rapim://app/askboe' },
]

async function publish() {
  busy.value = true
  try {
    await api.post('/api/notifications', { ...f })
    toast('Notifikasi berhasil dikirim')
    f.title = ''
    reload()
  } catch (e) {
    toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  } finally {
    busy.value = false
  }
}
</script>
