<template>
  <h1>Rundown</h1>
  <div class="grid two">
    <form class="card stack" @submit.prevent="addDay">
      <h2>Tambah hari</h2>
      <label class="field">Label <input v-model.trim="day.label" placeholder="Day 4 · 4 Nov" /></label>
      <label class="field">Tanggal <input v-model="day.date" type="date" /></label>
      <div><button class="btn primary" :disabled="!day.label || !day.date">Tambah hari</button></div>
    </form>
    <form class="card stack" @submit.prevent="addSession">
      <h2>Tambah sesi</h2>
      <label class="field">Hari
        <select v-model="s.dayId"><option v-for="d in data" :key="d.id" :value="d.id">{{ d.label }}</option></select>
      </label>
      <div class="grid two">
        <label class="field">Jam <input v-model.trim="s.time" placeholder="09.00" /></label>
        <label class="field">Lokasi <input v-model.trim="s.location" /></label>
      </div>
      <label class="field">Judul <input v-model.trim="s.title" /></label>
      <div><button class="btn primary" :disabled="!s.dayId || !s.time || !s.title">Tambah sesi</button></div>
    </form>
  </div>

  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <div class="card" v-for="d in data" :key="d.id" style="margin-top:16px">
      <h2>{{ d.label }} <span class="small muted">{{ d.date }}</span></h2>
      <ul class="timeline">
        <li v-for="x in d.sessions" :key="x.id">
          <span class="time">{{ x.time }}</span>
          <div><b>{{ x.title }}</b><div class="small muted">{{ x.location }}</div></div>
          <button class="btn sm danger" type="button" @click="removeSession(x)">Hapus</button>
        </li>
      </ul>
    </div>
  </LoadState>
</template>

<script setup>
import { reactive } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/rundown'), [])
const day = reactive({ label: '', date: '' })
const s = reactive({ dayId: '', time: '', title: '', location: '' })

async function run(fn, ok) {
  try {
    await fn()
    toast(ok)
    reload()
  } catch (e) {
    toast(e.status === 422 ? 'Data belum lengkap atau formatnya tidak valid.' : 'Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  }
}
const addDay = () => run(async () => {
  await api.post('/api/rundown/days', { ...day })
  Object.assign(day, { label: '', date: '' })
}, 'Hari berhasil ditambahkan')
const addSession = () => run(async () => {
  await api.post(`/api/rundown/days/${s.dayId}/sessions`, { time: s.time, title: s.title, location: s.location })
  Object.assign(s, { time: '', title: '', location: '' })
}, 'Sesi berhasil ditambahkan')
const removeSession = (x) => run(() => api.del(`/api/rundown/sessions/${x.id}`), 'Sesi berhasil dihapus')
</script>
