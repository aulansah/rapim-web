<template>
  <PageHeader title="Content" back="/" />
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <ul class="list">
      <li v-for="c in data" :key="c.id">
        <AppIcon name="content" :size="40" />
        <div style="min-width:0"><b style="font-weight:500">{{ c.name }}</b><div class="small muted">{{ c.meta }}</div></div>
        <span class="spacer"></span>
        <a class="btn sm" :href="c.fileUrl" target="_blank" rel="noopener">Unduh</a>
      </li>
    </ul>
  </LoadState>
</template>

<script setup>
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import PageHeader from '../../components/PageHeader.vue'
import LoadState from '../../components/LoadState.vue'
import AppIcon from '../../components/AppIcon.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/content'), [])
</script>
