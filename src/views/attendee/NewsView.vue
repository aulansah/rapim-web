<template>
  <h1>Berita</h1>
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <div class="grid">
      <RouterLink v-for="n in data" :key="n.id" :to="`/news/${n.id}`" class="card link">
        <span class="tag">{{ n.tag }}</span>
        <h3 style="margin-top:8px">{{ n.title }}</h3>
        <span class="small muted">{{ fmtDateTime(n.timestamp) }}</span>
      </RouterLink>
    </div>
  </LoadState>
</template>

<script setup>
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { fmtDateTime } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/news'), [])
</script>
