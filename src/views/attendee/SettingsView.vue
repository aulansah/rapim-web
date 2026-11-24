<template>
  <PageHeader title="Settings" back="/profile" />
  <form class="card stack" @submit.prevent="saveProfile">
    <h2 style="font-size:1rem">Profil</h2>
    <label class="field">Nama <input v-model.trim="p.name" /></label>
    <label class="field">Jabatan <input v-model.trim="p.jobTitle" /></label>
    <label class="field">Perusahaan <input v-model.trim="p.company" /></label>
    <p class="small muted" style="margin:0">{{ auth.user?.email }}</p>
    <button class="btn primary">Simpan profil</button>
  </form>
  <div class="card" style="margin-top:14px">
    <h2 style="font-size:1rem">Preferensi</h2>
    <LoadState :loading="settings.loading.value" :error="settings.error.value" @retry="settings.reload">
      <form class="stack" v-if="settings.data.value" @change="saveSettings" @submit.prevent>
        <label class="row"><input type="checkbox" style="width:auto" v-model="settings.data.value.pushNotifications" /> Notifikasi push</label>
        <label class="row"><input type="checkbox" style="width:auto" v-model="settings.data.value.rundownReminder" /> Pengingat rundown</label>
        <label class="row"><input type="checkbox" style="width:auto" v-model="settings.data.value.darkMode" /> Mode gelap (aplikasi seluler)</label>
        <label class="field">Bahasa
          <select v-model="settings.data.value.language"><option>Indonesia</option><option>English</option></select>
        </label>
        <p class="small muted" style="margin:0">Versi aplikasi {{ settings.data.value.appVersion }} · Perubahan tersimpan secara otomatis</p>
      </form>
    </LoadState>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { api } from '../../api/client'
import { useAuth } from '../../stores/auth'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import PageHeader from '../../components/PageHeader.vue'
import LoadState from '../../components/LoadState.vue'

const auth = useAuth()
const p = reactive({ name: auth.user?.name || '', jobTitle: auth.user?.jobTitle || '', company: auth.user?.company || '' })
const settings = useLoad(() => api.get('/api/settings'))

async function saveProfile() {
  try {
    auth.updateUser(await api.patch('/api/profile', { ...p }))
    toast('Profil berhasil disimpan')
  } catch (e) {
    toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
  }
}
async function saveSettings() {
  try {
    settings.data.value = await api.put('/api/settings', settings.data.value)
    toast('Pengaturan berhasil disimpan')
  } catch (e) {
    toast('Perubahan gagal disimpan. Silakan coba kembali.', 'error')
    settings.reload()
  }
}
</script>
