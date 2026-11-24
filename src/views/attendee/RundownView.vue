<template>
  <PageHeader title="Rundown" back="/" />
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <div class="tabs" role="tablist">
      <button v-for="(d, i) in data" :key="d.id" type="button" role="tab" :aria-selected="i === active" :class="{ on: i === active }" @click="active = i">{{ d.label }}</button>
    </div>
    <div class="card">
      <ul class="timeline" v-if="day">
        <li v-for="s in day.sessions" :key="s.id">
          <span class="time">{{ s.time }}</span>
          <div><b>{{ s.title }}</b><div class="small muted">{{ s.location }}</div></div>
        </li>
      </ul>
      <p v-if="day && !day.sessions.length" class="muted">Belum ada sesi yang dijadwalkan.</p>
    </div>
  </LoadState>
</template>

<script setup>
import PageHeader from '../../components/PageHeader.vue'
import { ref, computed } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/rundown'), [])
const active = ref(0)
const day = computed(() => data.value[active.value])
</script>
