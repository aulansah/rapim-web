<template>
  <PageHeader title="Gallery" back="/" />
  <div class="tabs">
    <button v-for="d in days" :key="d" type="button" :class="{ on: d === day }" @click="day = d">{{ d || 'Semua' }}</button>
  </div>
  <LoadState :loading="loading" :error="error" :empty="!shown.length" @retry="reload">
    <div class="gallery">
      <figure v-for="g in shown" :key="g.id">
        <img :src="g.imageUrl" :alt="g.caption || g.day" loading="lazy" @error="(e) => (e.target.style.display = 'none')" />
        <figcaption>{{ g.caption || g.day }}</figcaption>
      </figure>
    </div>
  </LoadState>
</template>

<script setup>
import PageHeader from '../../components/PageHeader.vue'
import { ref, computed } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/gallery'), [])
const day = ref('')
const days = computed(() => ['', ...new Set(data.value.map((g) => g.day))])
const shown = computed(() => data.value.filter((g) => !day.value || g.day === day.value))
</script>
