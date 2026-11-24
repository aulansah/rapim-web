<template>
  <PageHeader title="Feedback" />
  <section class="fb-hero">
    <div class="ring"><RapimLogo small /></div>
    <h2>RAPIM TelkomGroup</h2>
  </section>
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <a v-for="(f, i) in data" :key="f.id" :href="f.url" target="_blank" rel="noopener" class="fb-card" :class="{ alt: i % 2 === 0 }">
      <div class="inner">
        <div>
          <div class="t">{{ f.title }}</div>
          <div class="d">{{ f.description }}</div>
        </div>
        <QrCode v-if="i % 2 === 0" :value="f.url" :size="110" />
      </div>
      <div class="cap"><span>{{ f.title }}</span><AppIcon name="more" :size="18" /></div>
    </a>
  </LoadState>
</template>

<script setup>
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import PageHeader from '../../components/PageHeader.vue'
import LoadState from '../../components/LoadState.vue'
import RapimLogo from '../../components/RapimLogo.vue'
import QrCode from '../../components/QrCode.vue'
import AppIcon from '../../components/AppIcon.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/feedback'), [])
</script>
