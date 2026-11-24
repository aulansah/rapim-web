<template>
  <PageHeader title="Profile" />
  <section class="card" style="display:flex;gap:14px;align-items:center">
    <div class="avatar" style="width:60px;height:60px"><AppIcon name="profile" :size="36" /></div>
    <div style="min-width:0">
      <div style="font-weight:600;font-size:1.05rem">{{ auth.user?.name }}</div>
      <div class="small muted">{{ auth.user?.jobTitle }}</div>
      <div class="small muted">{{ auth.user?.company }}</div>
    </div>
  </section>
  <nav class="menu" aria-label="Menu profil" style="margin-top:10px">
    <RouterLink to="/attendance"><AppIcon class="ic" name="attendance" />My Attendance<AppIcon class="chev" name="chevron" :size="18" /></RouterLink>
    <RouterLink to="/notifications"><AppIcon class="ic" name="bell" />Notifications<AppIcon class="chev" name="chevron" :size="18" /></RouterLink>
    <RouterLink to="/settings"><AppIcon class="ic" name="settings" />Settings<AppIcon class="chev" name="chevron" :size="18" /></RouterLink>
    <RouterLink to="/help"><AppIcon class="ic" name="help" />Help &amp; Support<AppIcon class="chev" name="chevron" :size="18" /></RouterLink>
    <RouterLink v-if="auth.isAdmin" to="/admin"><AppIcon class="ic" name="content" />Panel Admin<AppIcon class="chev" name="chevron" :size="18" /></RouterLink>
    <button type="button" @click="logout"><AppIcon class="ic" name="logout" />Logout</button>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '../../stores/auth'
import PageHeader from '../../components/PageHeader.vue'
import AppIcon from '../../components/AppIcon.vue'

const auth = useAuth()
const router = useRouter()
async function logout() {
  await auth.logout()
  router.push('/login')
}
</script>
