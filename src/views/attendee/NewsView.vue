<template>
  <PageHeader title="News" back="/" />
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <div class="grid">
      <RouterLink v-for="n in data" :key="n.id" :to="`/news/${n.id}`" class="card news-card">
        <span class="thumb">RAPIM</span>
        <div style="min-width:0">
          <span class="tag">{{ n.tag }}</span>
          <div style="font-weight:600;margin-top:6px;line-height:1.35">{{ n.title }}</div>
          <span class="small muted">{{ fmtDateTime(n.timestamp) }}</span>
        </div>
      </RouterLink>
    </div>
  </LoadState>
</template>

<script setup>
import PageHeader from '../../components/PageHeader.vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { fmtDateTime } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/news'), [])
</script>
