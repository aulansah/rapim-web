<template>
  <RouterLink to="/news" class="small">← Berita</RouterLink>
  <LoadState :loading="loading" :error="error" @retry="reload">
    <article class="card" style="margin-top:10px" v-if="data">
      <span class="tag">{{ data.tag }}</span>
      <h1 style="margin-top:10px">{{ data.title }}</h1>
      <p class="small muted">{{ fmtDateTime(data.timestamp) }}</p>
      <p style="white-space:pre-line">{{ data.body || 'Tidak ada detail tambahan.' }}</p>
    </article>
  </LoadState>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { fmtDateTime } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const route = useRoute()
const { data, loading, error, reload } = useLoad(() => api.get(`/api/news/${route.params.id}`))
</script>
