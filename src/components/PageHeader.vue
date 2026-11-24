<template>
  <header class="page-head">
    <button v-if="back" class="icon-btn" type="button" aria-label="Kembali" @click="goBack"><AppIcon name="back" :size="22" /></button>
    <h1>{{ title }}</h1>
    <span class="spacer"></span>
    <slot />
  </header>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'

const props = defineProps({ title: { type: String, required: true }, back: { type: [Boolean, String], default: false } })
const router = useRouter()
function goBack() {
  if (typeof props.back === 'string') router.push(props.back)
  else if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>
