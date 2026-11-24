<template>
  <h1>Profil &amp; pengaturan</h1>
  <div class="grid two">
    <form class="card stack" @submit.prevent="saveProfile">
      <h2>Profil</h2>
      <label class="field">Nama <input v-model.trim="p.name" /></label>
      <label class="field">Jabatan <input v-model.trim="p.jobTitle" /></label>
      <label class="field">Perusahaan <input v-model.trim="p.company" /></label>
      <p class="small muted" style="margin:0">{{ auth.user?.email }} · peran: {{ auth.user?.role }}</p>
      <div><button class="btn primary">Simpan profil</button></div>
    </form>
    <div class="card">
      <h2>Pengaturan</h2>
      <LoadState :loading="settings.loading.value" :error="settings.error.value" @retry="settings.reload">
        <form class="stack" v-if="settings.data.value" @change="saveSettings" @submit.prevent>
          <label class="row"><input type="checkbox" style="width:auto" v-model="settings.data.value.pushNotifications" /> Push notification</label>
          <label class="row"><input type="checkbox" style="width:auto" v-model="settings.data.value.rundownReminder" /> Pengingat rundown</label>
          <label class="row"><input type="checkbox" style="width:auto" v-model="settings.data.value.darkMode" /> Mode gelap (di app)</label>
          <label class="field">Bahasa
            <select v-model="settings.data.value.language"><option>Indonesia</option><option>English</option></select>
          </label>
          <p class="small muted" style="margin:0">Versi app {{ settings.data.value.appVersion }} · tersimpan otomatis</p>
        </form>
      </LoadState>
      <button class="btn danger" type="button" style="margin-top:16px" @click="logout">Keluar</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../../api/client'
import { useAuth } from '../../stores/auth'
import { useLoad } from '../../components/useLoad'
import { toast } from '../../components/toast'
import LoadState from '../../components/LoadState.vue'

const auth = useAuth()
const router = useRouter()
const p = reactive({ name: auth.user?.name || '', jobTitle: auth.user?.jobTitle || '', company: auth.user?.company || '' })
const settings = useLoad(() => api.get('/api/settings'))

async function saveProfile() {
  try {
    auth.updateUser(await api.patch('/api/profile', { ...p }))
    toast('Profil disimpan')
  } catch (e) {
    toast(e.message, 'error')
  }
}

async function saveSettings() {
  try {
    settings.data.value = await api.put('/api/settings', settings.data.value)
    toast('Pengaturan disimpan')
  } catch (e) {
    toast(e.message, 'error')
    settings.reload()
  }
}

async function logout() {
  await auth.logout()
  router.push('/login')
}
</script>
