<template>
  <h1>Materi &amp; Feedback</h1>
  <div class="grid two">
    <div class="card">
      <h2>Materi</h2>
      <LoadState :loading="content.loading.value" :error="content.error.value" :empty="!content.data.value.length" @retry="content.reload">
        <ul class="list">
          <li v-for="c in content.data.value" :key="c.id">
            <div><b>{{ c.name }}</b><div class="small muted">{{ c.meta }}</div></div>
            <span class="spacer"></span>
            <a class="btn sm" :href="c.fileUrl" target="_blank" rel="noopener">Unduh</a>
          </li>
        </ul>
      </LoadState>
    </div>
    <div class="card">
      <h2>Survei &amp; feedback</h2>
      <LoadState :loading="feedback.loading.value" :error="feedback.error.value" :empty="!feedback.data.value.length" @retry="feedback.reload">
        <div v-for="f in feedback.data.value" :key="f.id" style="padding:10px 0;border-bottom:1px solid var(--line)">
          <b>{{ f.title }}</b>
          <p class="small muted" style="white-space:pre-line;margin:4px 0">{{ f.description }}</p>
          <a class="btn sm primary" :href="f.url" target="_blank" rel="noopener">Isi survei</a>
        </div>
      </LoadState>
    </div>
    <div class="card">
      <h2>Bantuan</h2>
      <LoadState :loading="help.loading.value" :error="help.error.value" :empty="!help.data.value.length" @retry="help.reload">
        <details v-for="h in help.data.value" :key="h.id" style="padding:8px 0">
          <summary><b>{{ h.question }}</b></summary>
          <p class="small muted">{{ h.meta }}</p>
        </details>
      </LoadState>
    </div>
  </div>
</template>

<script setup>
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import LoadState from '../../components/LoadState.vue'

const content = useLoad(() => api.get('/api/content'), [])
const feedback = useLoad(() => api.get('/api/feedback'), [])
const help = useLoad(() => api.get('/api/help'), [])
</script>
