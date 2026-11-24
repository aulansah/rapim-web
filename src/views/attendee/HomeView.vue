<template>
  <section class="hero">
    <p class="small" style="opacity:.85;margin:0">Selamat datang,</p>
    <h1>{{ auth.user?.name }}</h1>
    <p style="margin:0;opacity:.9">{{ auth.user?.jobTitle }}<span v-if="auth.user?.company"> · {{ auth.user.company }}</span></p>
    <div class="row" style="margin-top:14px">
      <RouterLink to="/presence" class="btn">📍 Presensi</RouterLink>
      <RouterLink to="/rundown" class="btn">🗓️ Rundown</RouterLink>
    </div>
  </section>

  <h2 style="margin-top:22px">Nilai AKHLAK</h2>
  <div class="akhlak">
    <div v-for="a in akhlak.data.value || []" :key="a.key" class="card"><b>{{ a.key }}</b><div class="small muted">{{ a.description }}</div></div>
  </div>

  <div class="row" style="margin-top:22px"><h2 style="margin:0">Berita terbaru</h2><span class="spacer"></span><RouterLink to="/news" class="small">Semua</RouterLink></div>
  <LoadState :loading="news.loading.value" :error="news.error.value" :empty="!news.data.value?.length" @retry="news.reload">
    <div class="grid two" style="margin-top:10px">
      <RouterLink v-for="n in news.data.value.slice(0, 4)" :key="n.id" :to="`/news/${n.id}`" class="card link">
        <span class="tag">{{ n.tag }}</span>
        <h3 style="margin-top:8px">{{ n.title }}</h3>
        <span class="small muted">{{ fmtDateTime(n.timestamp) }}</span>
      </RouterLink>
    </div>
  </LoadState>
</template>

<script setup>
import { useAuth } from '../../stores/auth'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { fmtDateTime } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const auth = useAuth()
const akhlak = useLoad(() => api.get('/api/akhlak'), [])
const news = useLoad(() => api.get('/api/news'), [])
</script>
