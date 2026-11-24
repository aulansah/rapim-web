<template>
  <div class="auth-page">
    <div class="auth-card">
      <RapimLogo />
      <form class="stack" @submit.prevent="submit">
        <label class="field">Email
          <input v-model.trim="email" type="email" autocomplete="username" required />
        </label>
        <label class="field">Kata Sandi
          <input v-model="password" type="password" autocomplete="current-password" required />
        </label>
        <p v-if="error" class="err" role="alert" style="margin:0">{{ error }}</p>
        <button class="btn primary block" :disabled="busy">{{ busy ? 'Memproses…' : 'Masuk' }}</button>
      </form>
      <p class="small muted" style="margin:0;text-align:center">Belum memiliki akun? <RouterLink to="/register">Daftar</RouterLink></p>
      <div class="demo">
        Akun demonstrasi (kata sandi: <code>rapim12345</code>)
        <div class="row" style="margin-top:6px">
          <button class="btn sm" type="button" @click="fill('auldy@rapim.test')">Peserta</button>
          <button class="btn sm" type="button" @click="fill('admin@rapim.test')">Admin</button>
        </div>
      </div>
    </div>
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
    error.value = e.status === 401 ? 'Email atau kata sandi salah.' : e.status === 429 ? 'Terlalu banyak percobaan. Silakan coba beberapa saat lagi.' : 'Tidak dapat terhubung ke server. Silakan coba kembali.'
  } finally {
    busy.value = false
  }
}
</script>
