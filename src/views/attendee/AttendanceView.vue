<template>
  <PageHeader title="My Attendance" back="/profile" />
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <ul class="list">
      <li v-for="r in data" :key="r.id">
        <div><b style="font-weight:500">{{ r.title }}</b><div class="small muted">{{ r.subtitle }}</div></div>
        <span class="spacer"></span>
        <span class="badge" :class="r.status === 'present' ? 'ok' : 'warn'">{{ r.status === 'present' ? 'Hadir' : 'Belum' }}</span>
      </li>
    </ul>
  </LoadState>
  <RouterLink to="/presence" class="btn primary block" style="margin-top:16px">Scan QR Code</RouterLink>
</template>

<script setup>
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import PageHeader from '../../components/PageHeader.vue'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/attendance'), [])
</script>
