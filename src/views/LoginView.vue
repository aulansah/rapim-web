<template>
  <div class="auth-page">
    <section class="brand">
      <RapimLogo light />
      <div>
        <h1 style="font-size:2rem">Rapat Pimpinan TelkomGroup</h1>
        <p>Rundown, presensi, Ask the BoE dan pengumuman acara dalam satu tempat.</p>
      </div>
      <small>Amanah · Kompeten · Harmonis · Loyal · Adaptif · Kolaboratif</small>
    </section>
    <section class="form">
      <div>
        <h2>Masuk</h2>
        <form class="stack" @submit.prevent="submit">
          <label class="field">Email
            <input v-model.trim="email" type="email" autocomplete="username" required />
          </label>
          <label class="field">Password
            <input v-model="password" type="password" autocomplete="current-password" required />
          </label>
          <p v-if="error" class="err" role="alert">{{ error }}</p>
          <button class="btn primary" :disabled="busy">{{ busy ? 'Memproses…' : 'Masuk' }}</button>
        </form>
        <p class="small muted">Belum punya akun? <RouterLink to="/register">Daftar</RouterLink></p>
        <div class="demo">
          Akun demo (password <code>rapim12345</code>):
          <div class="row" style="margin-top:6px">
            <button class="btn sm" type="button" @click="fill('auldy@rapim.test')">Peserta</button>
            <button class="btn sm" type="button" @click="fill('admin@rapim.test')">Admin</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import RapimLogo from '../components/RapimLogo.vue'
import { useAuth } from '../stores/auth'

const auth = useAuth()
const router = useRouter()
const route = useRoute()
const email = ref('')
const password = ref('')
const error = ref('')
const busy = ref(false)

function fill(e) {
  email.value = e
  password.value = 'rapim12345'
}

async function submit() {
  busy.value = true
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    router.push(route.query.next || (auth.isAdmin ? '/admin' : '/'))
  } catch (e) {
    error.value = e.status === 401 ? 'Email atau password salah.' : e.message
  } finally {
    busy.value = false
  }
}
</script>
