<template>
  <section class="greet">
    <div class="avatar"><AppIcon name="profile" :size="30" /></div>
    <div>
      <div class="hi">{{ greeting }} 👋</div>
      <div class="name">{{ auth.user?.firstName || auth.user?.name }}</div>
    </div>
    <span class="spacer"></span>
    <RouterLink to="/notifications" class="icon-btn" aria-label="Notifikasi">
      <AppIcon name="bell" :size="24" />
      <span v-if="unread" class="dot" aria-hidden="true" style="position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%;background:var(--red)"></span>
    </RouterLink>
  </section>

  <div class="clock" role="timer" aria-live="off"><AppIcon name="calendar" :size="20" />{{ clock }}</div>

  <section class="akhlak-banner" aria-label="Nilai AKHLAK">
    <div class="akhlak-word"><span class="a">AKH</span><span class="b">LAK</span></div>
    <div class="akhlak-vals">
      <div v-for="(v, i) in akhlak" :key="v.key">
        <b :class="{ t: i >= 3 }">{{ v.key.toUpperCase() }}</b><span>{{ v.description }}</span>
      </div>
    </div>
  </section>

  <h2 class="section-label">Explore RAPIM</h2>
  <nav class="explore" aria-label="Explore RAPIM">
    <RouterLink v-for="m in menu" :key="m.to" :to="m.to" class="tile">
      <AppIcon :name="m.icon" :size="52" />
      <span>{{ m.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useAuth } from '../../stores/auth'
import { api } from '../../api/client'
import AppIcon from '../../components/AppIcon.vue'

const auth = useAuth()
const menu = [
  { to: '/news', label: 'News', icon: 'news' }, { to: '/rundown', label: 'Rundown', icon: 'rundown' },
  { to: '/gallery', label: 'Gallery', icon: 'gallery' }, { to: '/content', label: 'Content', icon: 'content' },
  { to: '/ask', label: 'Ask the BoE', icon: 'ask' }, { to: '/selfie', label: 'Selfie', icon: 'selfie' },
]
// Left column: Amanah, Kompeten, Harmonis; right column: Loyal, Adaptif, Kolaboratif (CSS flows by column).
const order = ['Amanah', 'Kompeten', 'Harmonis', 'Loyal', 'Adaptif', 'Kolaboratif']
const values = ref([])
const akhlak = computed(() => {
  const by = Object.fromEntries(values.value.map((v) => [v.key, v]))
  return order.map((k) => by[k] || { key: k, description: '' })
})

const now = ref(new Date())
let timer
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const pad = (n) => String(n).padStart(2, '0')
const clock = computed(() => {
  const d = now.value
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()} | ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
})
const greeting = computed(() => {
  const h = now.value.getHours()
  return h < 11 ? 'Good Morning' : h < 15 ? 'Good Afternoon' : h < 19 ? 'Good Evening' : 'Good Night'
})

const unread = ref(false)
onMounted(async () => {
  timer = setInterval(() => (now.value = new Date()), 1000)
  try { values.value = await api.get('/api/akhlak') } catch { /* banner keeps the keys */ }
  try { unread.value = (await api.get('/api/notifications')).some((n) => n.unread) } catch { /* ignore */ }
})
onBeforeUnmount(() => clearInterval(timer))
</script>
