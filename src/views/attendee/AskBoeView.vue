<template>
  <PageHeader title="Ask the BoE" back="/" />
  <form class="card stack" @submit.prevent="ask">
    <label class="field">Pertanyaan untuk Board of Executives
      <textarea v-model="question" maxlength="500" placeholder="Tulis pertanyaan Anda (5–500 karakter)"></textarea>
    </label>
    <div class="row">
      <span class="small muted">{{ question.length }}/500</span><span class="spacer"></span>
      <button class="btn primary" :disabled="question.trim().length < 5 || busy">Kirim</button>
    </div>
  </form>

  <h2 class="section-label">Pertanyaan populer</h2>
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <div class="grid">
      <div v-for="q in data" :key="q.id" class="card qa">
        <button class="vote" :class="{ on: q.upvoted }" type="button" :aria-pressed="q.upvoted" :aria-label="`Upvote, ${q.upvotes} suara`" @click="toggle(q)">▲<span>{{ q.upvotes }}</span></button>
        <div>
          <b>{{ q.question }}</b>
          <div class="row small" style="margin-top:4px">
            <span class="badge" :class="q.answered ? 'ok' : 'warn'">{{ q.answered ? 'Dijawab' : 'Menunggu' }}</span>
            <span class="muted">{{ q.meta }}</span>
          </div>
          <p v-if="q.answer" class="small" style="margin:8px 0 0">{{ q.answer }}</p>
        </div>
      </div>
    </div>
  </LoadState>
</template>

<script setup>
import PageHeader from '../../components/PageHeader.vue'
import { ref } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/askboe'), [])
const question = ref('')
const busy = ref(false)

async function ask() {
  busy.value = true
  try {
    const item = await api.post('/api/askboe', { question: question.value })
    data.value = [...data.value, item]
    question.value = ''
    toast('Pertanyaan berhasil dikirim')
  } catch (e) {
    toast(e.status === 422 ? 'Pertanyaan harus terdiri dari 5–500 karakter.' : 'Pertanyaan gagal dikirim. Silakan coba kembali.', 'error')
  } finally {
    busy.value = false
  }
}

// Optimistic toggle: update the UI first, roll back if the API says no.
async function toggle(q) {
  const before = { upvoted: q.upvoted, upvotes: q.upvotes }
  q.upvoted = !q.upvoted
  q.upvotes += q.upvoted ? 1 : -1
  try {
    const fresh = q.upvoted ? await api.post(`/api/askboe/${q.id}/upvote`) : await api.del(`/api/askboe/${q.id}/upvote`)
    Object.assign(q, fresh)
  } catch (e) {
    Object.assign(q, before)
    toast('Dukungan gagal disimpan. Silakan coba kembali.', 'error')
  }
}
</script>
