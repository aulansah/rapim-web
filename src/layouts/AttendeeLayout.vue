<template>
  <header class="topbar">
    <div class="wrap">
      <RouterLink to="/" class="logo-link" aria-label="Beranda"><RapimLogo /></RouterLink>
      <nav class="topnav" aria-label="Menu utama">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</RouterLink>
      </nav>
      <span class="spacer"></span>
      <RouterLink to="/notifications" class="btn sm bell" aria-label="Notifikasi">
        🔔<span v-if="unread" class="dot" aria-hidden="true"></span>
      </RouterLink>
      <RouterLink v-if="auth.isAdmin" to="/admin" class="btn sm">Admin</RouterLink>
      <RouterLink to="/profile" class="btn sm">{{ auth.user?.firstName || 'Profil' }}</RouterLink>
    </div>
  </header>
  <main class="wrap page"><RouterView /></main>
  <nav class="bottomnav" aria-label="Menu bawah">
    <RouterLink v-for="l in mobile" :key="l.to" :to="l.to"><span aria-hidden="true">{{ l.icon }}</span>{{ l.label }}</RouterLink>
  </nav>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import RapimLogo from '../components/RapimLogo.vue'
import { useAuth } from '../stores/auth'
import { api } from '../api/client'

const auth = useAuth()
const route = useRoute()
const links = [
  { to: '/', label: 'Beranda' }, { to: '/rundown', label: 'Rundown' }, { to: '/news', label: 'Berita' },
  { to: '/ask', label: 'Ask the BoE' }, { to: '/presence', label: 'Presensi' }, { to: '/gallery', label: 'Galeri' },
  { to: '/materials', label: 'Materi' },
]
const mobile = [
  { to: '/', label: 'Beranda', icon: '🏠' }, { to: '/rundown', label: 'Rundown', icon: '🗓️' },
  { to: '/presence', label: 'Presensi', icon: '📍' }, { to: '/ask', label: 'Tanya', icon: '💬' },
  { to: '/profile', label: 'Profil', icon: '👤' },
]

const unread = ref(false)
async function checkUnread() {
  try { unread.value = (await api.get('/api/notifications')).some((n) => n.unread) } catch { /* ignore */ }
}
onMounted(checkUnread)
watch(() => route.path, checkUnread)
</script>
