<template>
  <div class="app">
    <main class="app-main"><RouterView /></main>
    <nav class="tabbar" aria-label="Menu utama">
      <RouterLink v-for="t in tabs" :key="t.to" :to="t.to" :class="{ on: isOn(t) }" :aria-current="isOn(t) ? 'page' : undefined">
        <AppIcon class="ic" :name="isOn(t) && t.filled ? t.filled : t.icon" :size="26" />
        {{ t.label }}
      </RouterLink>
    </nav>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import AppIcon from '../components/AppIcon.vue'

// Same five tabs as the RAPIM app. Inner pages (news, rundown, ...) keep "Home" highlighted,
// profile sub-pages keep "Profile" highlighted.
const tabs = [
  { to: '/', label: 'Home', icon: 'home', filled: 'homeFill', match: ['/', '/news', '/rundown', '/gallery', '/content', '/ask', '/selfie'] },
  { to: '/feedback', label: 'Feedback', icon: 'feedback', match: ['/feedback'] },
  { to: '/presence', label: 'Presence', icon: 'presence', match: ['/presence'] },
  { to: '/maps', label: 'Maps', icon: 'maps', match: ['/maps'] },
  { to: '/profile', label: 'Profile', icon: 'profile', match: ['/profile', '/attendance', '/notifications', '/settings', '/help'] },
]
const route = useRoute()
const isOn = (t) => t.match.some((m) => (m === '/' ? route.path === '/' : route.path === m || route.path.startsWith(m + '/')))
</script>
