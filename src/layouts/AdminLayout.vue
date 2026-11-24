<template>
  <div class="admin">
    <aside class="side">
      <RapimLogo light />
      <nav aria-label="Menu admin">
        <RouterLink to="/admin">Dashboard</RouterLink>
        <RouterLink to="/admin/news">Berita</RouterLink>
        <RouterLink to="/admin/rundown">Rundown</RouterLink>
        <RouterLink to="/admin/questions">Ask the BoE</RouterLink>
        <RouterLink to="/admin/notifications">Notifikasi</RouterLink>
        <RouterLink to="/admin/gallery">Galeri</RouterLink>
      </nav>
      <div class="foot">
        <span>{{ auth.user?.name }}</span>
        <RouterLink to="/" class="btn sm">Lihat sebagai peserta</RouterLink>
        <button class="btn sm" type="button" @click="logout">Keluar</button>
      </div>
    </aside>
    <main><RouterView /></main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import RapimLogo from '../components/RapimLogo.vue'
import { useAuth } from '../stores/auth'

const auth = useAuth()
const router = useRouter()
async function logout() {
  await auth.logout()
  router.push('/login')
}
</script>
