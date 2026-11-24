<template>
  <PageHeader title="News" back="/news" />
  <LoadState :loading="loading" :error="error" @retry="reload">
    <article class="card" v-if="data">
      <span class="tag">{{ data.tag }}</span>
      <h2 style="margin-top:10px;font-size:1.25rem">{{ data.title }}</h2>
      <p class="small muted">{{ fmtDateTime(data.timestamp) }}</p>
      <p style="white-space:pre-line">{{ data.body || 'Tidak ada keterangan tambahan.' }}</p>
    </article>
  </LoadState>
</template>

<script setup>
import PageHeader from '../../components/PageHeader.vue'
import { useRoute } from 'vue-router'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { fmtDateTime } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const route = useRoute()
const { data, loading, error, reload } = useLoad(() => api.get(`/api/news/${route.params.id}`))
</script>
