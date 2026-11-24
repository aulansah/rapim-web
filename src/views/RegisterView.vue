<template>
  <div class="auth-page">
    <section class="brand">
      <RapimLogo light />
      <h1 style="font-size:2rem">Daftar peserta</h1>
      <small>Akun baru selalu berperan sebagai peserta.</small>
    </section>
    <section class="form">
      <div>
        <h2>Buat akun</h2>
        <form class="stack" @submit.prevent="submit" novalidate>
          <label class="field">Nama lengkap <input v-model.trim="f.name" autocomplete="name" />
            <span v-if="errs.name" class="err">Nama {{ errs.name }}</span></label>
          <label class="field">Email <input v-model.trim="f.email" type="email" autocomplete="email" />
            <span v-if="errs.email" class="err">Email {{ errs.email }}</span></label>
          <label class="field">Password <input v-model="f.password" type="password" autocomplete="new-password" />
            <span v-if="errs.password" class="err">Password {{ errs.password }}</span></label>
          <label class="field">Jabatan <input v-model.trim="f.jobTitle" /></label>
          <label class="field">Perusahaan <input v-model.trim="f.company" /></label>
          <p v-if="error" class="err" role="alert">{{ error }}</p>
          <button class="btn primary" :disabled="busy">{{ busy ? 'Memproses…' : 'Daftar' }}</button>
        </form>
        <p class="small muted">Sudah punya akun? <RouterLink to="/login">Masuk</RouterLink></p>
      </div>
    </section>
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
    else error.value = e.status === 409 ? 'Email sudah terdaftar.' : e.message
  } finally {
    busy.value = false
  }
}
</script>
