<template>
  <h1>Ask the BoE</h1>
  <div class="tabs">
    <button type="button" :class="{ on: !showAll }" @click="showAll = false">Menunggu ({{ waiting.length }})</button>
    <button type="button" :class="{ on: showAll }" @click="showAll = true">Semua ({{ data.length }})</button>
  </div>
  <LoadState :loading="loading" :error="error" :empty="!shown.length" empty-text="Tidak ada pertanyaan pada kategori ini." @retry="reload">
    <div class="grid">
      <div v-for="q in shown" :key="q.id" class="card">
        <div class="row"><b>{{ q.question }}</b><span class="spacer"></span><span class="badge warn">▲ {{ q.upvotes }}</span></div>
        <p v-if="q.answered" class="small" style="margin:8px 0 0">{{ q.answer }} <span class="muted">— {{ q.meta }}</span></p>
        <form v-else class="stack" style="margin-top:10px" @submit.prevent="answer(q)">
          <textarea v-model="drafts[q.id]" placeholder="Jawaban"></textarea>
          <div class="row">
            <input v-model.trim="by[q.id]" placeholder="Dijawab oleh (contoh: Direktur Utama)" style="max-width:320px" />
            <button class="btn primary" :disabled="!drafts[q.id] || !by[q.id]">Kirim Jawaban</button>
          </div>
        </form>
      </div>
    </div>
  </LoadState>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/askboe'), [])
const showAll = ref(false)
const drafts = reactive({})
const by = reactive({})
const waiting = computed(() => data.value.filter((q) => !q.answered))
const shown = computed(() => (showAll.value ? data.value : waiting.value))

async function answer(q) {
  try {
    Object.assign(q, await api.put(`/api/askboe/${q.id}/answer`, { answer: drafts[q.id], answeredBy: by[q.id] }))
    toast('Jawaban berhasil dikirim')
  } catch (e) {
    toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  }
}
</script>
