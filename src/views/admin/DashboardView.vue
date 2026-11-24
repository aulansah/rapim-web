<template>
  <h1>Dashboard</h1>
  <LoadState :loading="loading" :error="error" @retry="reload">
    <template v-if="data">
      <div class="stats">
        <div class="card stat"><span class="muted small">Berita</span><b>{{ data.news.length }}</b></div>
        <div class="card stat"><span class="muted small">Sesi rundown</span><b>{{ sessions }}</b></div>
        <div class="card stat"><span class="muted small">Pertanyaan menunggu</span><b>{{ waiting.length }}</b></div>
        <div class="card stat"><span class="muted small">Notifikasi terkirim</span><b>{{ data.notifications.length }}</b></div>
      </div>
      <div class="grid two" style="margin-top:16px">
        <div class="card">
          <div class="row"><h2 style="margin:0">Belum dijawab</h2><span class="spacer"></span><RouterLink to="/admin/questions" class="small">Jawab</RouterLink></div>
          <ul class="list">
            <li v-for="q in waiting.slice(0, 5)" :key="q.id"><span>{{ q.question }}</span><span class="spacer"></span><span class="badge warn">▲ {{ q.upvotes }}</span></li>
            <li v-if="!waiting.length" class="muted">Semua pertanyaan sudah dijawab.</li>
          </ul>
        </div>
        <div class="card">
          <div class="row"><h2 style="margin:0">Berita terbaru</h2><span class="spacer"></span><RouterLink to="/admin/news" class="small">Kelola</RouterLink></div>
          <ul class="list">
            <li v-for="n in data.news.slice(0, 5)" :key="n.id"><span class="tag">{{ n.tag }}</span><span>{{ n.title }}</span></li>
          </ul>
        </div>
      </div>
    </template>
  </LoadState>
</template>

<script setup>
import { computed } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import LoadState from '../../components/LoadState.vue'

// No dedicated stats endpoint: the dashboard reuses the list endpoints in parallel.
const { data, loading, error, reload } = useLoad(async () => {
  const [news, rundown, questions, notifications] = await Promise.all([
    api.get('/api/news'), api.get('/api/rundown'), api.get('/api/askboe'), api.get('/api/notifications'),
  ])
  return { news, rundown, questions, notifications }
})
const sessions = computed(() => data.value?.rundown.reduce((n, d) => n + d.sessions.length, 0) ?? 0)
const waiting = computed(() => data.value?.questions.filter((q) => !q.answered) ?? [])
</script>
