<template>
  <h1>Galeri</h1>
  <form class="card stack" @submit.prevent="add">
    <h2>Tambah foto</h2>
    <div class="grid two">
      <label class="field">Hari <input v-model.trim="f.day" placeholder="Day 1" /></label>
      <label class="field">URL gambar <input v-model.trim="f.imageUrl" type="url" placeholder="https://…" />
        <span v-if="errs.imageUrl" class="err">URL gambar tidak valid.</span></label>
    </div>
    <label class="field">Keterangan <input v-model.trim="f.caption" /></label>
    <div><button class="btn primary" :disabled="!f.day || !f.imageUrl">Tambah</button></div>
  </form>
  <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
    <div class="gallery" style="margin-top:16px">
      <figure v-for="g in data" :key="g.id">
        <img :src="g.imageUrl" :alt="g.caption || g.day" loading="lazy" @error="(e) => (e.target.style.display = 'none')" />
        <figcaption>{{ g.caption || g.day }}</figcaption>
      </figure>
    </div>
  </LoadState>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import LoadState from '../../components/LoadState.vue'

const { data, loading, error, reload } = useLoad(() => api.get('/api/gallery'), [])
const f = reactive({ day: 'Day 1', imageUrl: '', caption: '' })
const errs = ref({})

async function add() {
  errs.value = {}
  try {
    await api.post('/api/gallery', { ...f })
    toast('Foto berhasil ditambahkan')
    Object.assign(f, { imageUrl: '', caption: '' })
    reload()
  } catch (e) {
    if (e.status === 422) errs.value = e.details
    else toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  }
}
</script>
