<template>
  <PageHeader title="Help & Support" back="/profile" />
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <details v-for="h in data" :key="h.id" class="card" style="margin-bottom:10px">
      <summary style="font-weight:500;cursor:pointer">{{ h.question }}</summary>
      <p class="small muted" style="margin:8px 0 0">{{ h.meta }}</p>
    </details>
  </LoadState>
  <div class="card" style="margin-top:14px">
    <b>Hubungi Panitia</b>
    <p class="small muted" style="margin:4px 0 0">Silakan mengunjungi meja registrasi di lobi auditorium atau mengirimkan pertanyaan melalui menu <RouterLink to="/ask">Ask the BoE</RouterLink>.</p>
  </div>
</template>

<script setup>
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import PageHeader from '../../components/PageHeader.vue'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/help'), [])
</script>
