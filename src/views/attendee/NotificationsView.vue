<template>
  <PageHeader title="Notifications" back="/profile" />
  <div class="card">
    <LoadState :loading="loading" :error="error" :empty="!data.length" @retry="reload">
      <ul class="list">
        <li v-for="n in data" :key="n.id">
          <div>
            <div :class="{ unread: n.unread }">{{ n.title }}</div>
            <div class="small muted">{{ n.subtitle }}</div>
          </div>
          <span class="spacer"></span>
          <button class="btn sm" type="button" @click="open(n)">{{ n.link ? 'Buka' : 'Tandai dibaca' }}</button>
        </li>
      </ul>
    </LoadState>
  </div>
</template>

<script setup>
import PageHeader from '../../components/PageHeader.vue'
import { useRouter } from 'vue-router'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { deepLinkToRoute } from '../../components/format'
import LoadState from '../../components/LoadState.vue'

const router = useRouter()
const { data, loading, error, reload } = useLoad(() => api.get('/api/notifications'), [])

async function open(n) {
  if (n.unread) {
    try { Object.assign(n, await api.patch(`/api/notifications/${n.id}/read`)) } catch { /* not fatal */ }
  }
  const to = deepLinkToRoute(n.link)
  if (to) router.push(to)
}
</script>
