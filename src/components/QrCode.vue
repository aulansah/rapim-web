<template>
  <canvas ref="el" class="qr" role="img" :aria-label="`QR presensi: ${value}`"></canvas>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import QRCode from 'qrcode'

const props = defineProps({ value: { type: String, required: true }, size: { type: Number, default: 220 } })
const el = ref(null)

function draw() {
  if (el.value && props.value) {
    QRCode.toCanvas(el.value, props.value, { width: props.size, margin: 1, color: { dark: '#1A1A1A', light: '#FFFFFF' } })
  }
}
onMounted(draw)
watch(() => props.value, draw)
</script>
