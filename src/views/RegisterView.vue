<template>
  <div class="auth-page">
    <div class="auth-card">
      <RapimLogo />
      <form class="stack" @submit.prevent="submit" novalidate>
        <label class="field">Nama lengkap <input v-model.trim="f.name" autocomplete="name" />
          <span v-if="errs.name" class="err">Nama minimal 2 karakter.</span></label>
        <label class="field">Email <input v-model.trim="f.email" type="email" autocomplete="email" />
          <span v-if="errs.email" class="err">Format email tidak valid.</span></label>
        <label class="field">Kata Sandi <input v-model="f.password" type="password" autocomplete="new-password" />
          <span v-if="errs.password" class="err">Kata sandi minimal 8 karakter.</span></label>
        <label class="field">Jabatan <input v-model.trim="f.jobTitle" /></label>
        <label class="field">Perusahaan <input v-model.trim="f.company" /></label>
        <p v-if="error" class="err" role="alert" style="margin:0">{{ error }}</p>
        <button class="btn primary block" :disabled="busy">{{ busy ? 'Memproses…' : 'Daftar' }}</button>
      </form>
      <p class="small muted" style="margin:0;text-align:center">Sudah memiliki akun? <RouterLink to="/login">Masuk</RouterLink></p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import RapimLogo from '../components/RapimLogo.vue'
import { useAuth } from '../stores/auth'

const auth = useAuth()
const router = useRouter()
const f = reactive({ name: '', email: '', password: '', jobTitle: '', company: '' })
const errs = ref({})
const error = ref('')
const busy = ref(false)

async function submit() {
  busy.value = true
  error.value = ''
  errs.value = {}
  try {
    await auth.register({ ...f })
    router.push('/')
  } catch (e) {
    // 422 carries one message per JSON field; show them next to the inputs.
    if (e.status === 422) errs.value = e.details
    else error.value = e.status === 409 ? 'Email sudah terdaftar.' : 'Pendaftaran gagal. Silakan coba kembali.'
  } finally {
    busy.value = false
  }
}
</script>
