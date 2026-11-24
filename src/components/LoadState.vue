<template>
  <div v-if="loading" class="state"><span class="spinner" aria-hidden="true"></span> Memuat…</div>
  <div v-else-if="error" class="state error">
    {{ error }} <button class="btn sm" type="button" @click="$emit('retry')">Muat ulang</button>
  </div>
  <div v-else-if="empty" class="state">{{ emptyText }}</div>
  <slot v-else />
</template>

<script setup>
defineProps({
  loading: Boolean,
  error: { type: String, default: '' },
  empty: Boolean,
  emptyText: { type: String, default: 'Belum ada data.' },
})
defineEmits(['retry'])
</script>
