<template>
  <PageHeader title="Selfie" back="/" />
  <div class="selfie-stage">
    <canvas v-show="photo" ref="canvas" aria-label="Pratinjau selfie"></canvas>
    <div v-if="!photo" style="display:grid;justify-items:center;gap:8px;padding:20px;text-align:center">
      <AppIcon name="camera" :size="44" /><span class="small">Ambil foto atau pilih dari galeri</span>
    </div>
  </div>
  <div class="frames" style="margin-top:12px" role="radiogroup" aria-label="Frame">
    <button v-for="f in frames" :key="f" type="button" class="btn sm" :class="{ primary: f === frame }" role="radio" :aria-checked="f === frame" @click="frame = f; draw()">{{ f }}</button>
  </div>
  <div class="row" style="margin-top:14px">
    <label class="btn primary" style="flex:1">
      <AppIcon name="camera" :size="18" /> Ambil foto
      <input type="file" accept="image/*" capture="user" hidden @change="pick" />
    </label>
    <button class="btn" type="button" :disabled="!photo" style="flex:1" @click="save">Simpan</button>
  </div>
  <p class="small muted">Foto diproses di browser. Upload ke galeri acara belum tersedia di API.</p>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../../api/client'
import PageHeader from '../../components/PageHeader.vue'
import AppIcon from '../../components/AppIcon.vue'

const frames = ref(['No Frame'])
const frame = ref('No Frame')
const photo = ref(null)
const canvas = ref(null)

onMounted(async () => { try { frames.value = await api.get('/api/selfie/frames') } catch { /* keep default */ } })

function pick(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const img = new Image()
  img.onload = () => { photo.value = img; draw() }
  img.src = URL.createObjectURL(file)
}

// Draws the photo (cover-cropped to 3:4) and the chosen frame on a canvas.
function draw() {
  const img = photo.value, c = canvas.value
  if (!img || !c) return
  const W = 900, H = 1200
  c.width = W; c.height = H
  const g = c.getContext('2d')
  const s = Math.max(W / img.width, H / img.height)
  g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s)
  if (frame.value === 'No Frame') return
  g.lineWidth = 36; g.strokeStyle = '#E30613'; g.strokeRect(18, 18, W - 36, H - 36)
  g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, H - 150, W, 150)
  g.fillStyle = '#fff'; g.textAlign = 'center'
  g.font = '600 64px Poppins, sans-serif'; g.fillText(frame.value === 'AKHLAK' ? 'AKHLAK' : 'RAPIM', W / 2, H - 70)
  g.font = '400 30px Poppins, sans-serif'; g.fillText('TELKOMGROUP', W / 2, H - 30)
}

function save() {
  canvas.value.toBlob((b) => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(b)
    a.download = 'rapim-selfie.jpg'
    a.click()
  }, 'image/jpeg', 0.9)
}
</script>
