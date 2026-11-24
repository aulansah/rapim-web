<template>
  <PageHeader title="Presence">
    <RouterLink to="/attendance" class="btn sm">Riwayat</RouterLink>
  </PageHeader>
  <section class="presence">
    <div class="who">{{ presence?.userName || auth.user?.name }}</div>
    <div class="scan-art" aria-hidden="true">
      <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
      <svg width="120" height="120" viewBox="0 0 30 30"><path fill="#1A1A1A" d="M2 2h11v11H2zm3 3v5h5V5zM17 2h11v11H17zm3 3v5h5V5zM2 17h11v11H2zm3 3v5h5v-5zM17 17h3v3h-3zm5 0h6v2h-6zm-5 5h4v3h3v3h-7zm7 0h4v6h-4z"/><rect x="6.5" y="6.5" width="2" height="2" fill="#1A1A1A"/></svg>
      <span class="laser"></span>
    </div>
    <p class="hint">Please scan the QR Code to submit your attendance</p>
    <button class="btn primary block" type="button" :disabled="busy" @click="openScanner">{{ busy ? 'Memproses…' : 'Scan QR Code' }}</button>
    <div v-if="result" class="result" :class="result.success ? 'ok' : 'bad'" role="status">{{ result.message }}</div>
  </section>

  <div v-if="sheet" class="sheet-backdrop" @click.self="closeScanner">
    <div class="sheet" role="dialog" aria-modal="true" aria-label="Scan QR Code">
      <div class="row"><b>Scan QR Code</b><span class="spacer"></span><button class="btn sm" type="button" @click="closeScanner">Tutup</button></div>
      <template v-if="cameraOk">
        <video ref="video" playsinline muted></video>
        <p class="small muted" style="margin:0">Arahkan kamera ke QR presensi.</p>
      </template>
      <template v-else>
        <p class="small muted" style="margin:0">{{ cameraMsg }}</p>
        <div style="display:grid;place-items:center"><QrCode v-if="presence" :value="presence.qrValue" :size="180" /></div>
        <p class="small muted" style="margin:0">Di web, check-in memakai QR milikmu di atas plus lokasi browser.</p>
      </template>
      <button class="btn primary block" type="button" @click="submit(presence?.qrValue)">Check-in dengan QR saya</button>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { api } from '../../api/client'
import { useAuth } from '../../stores/auth'
import PageHeader from '../../components/PageHeader.vue'
import QrCode from '../../components/QrCode.vue'

const auth = useAuth()
const presence = ref(null)
const result = ref(null)
const busy = ref(false)
const sheet = ref(false)
const cameraOk = ref(false)
const cameraMsg = ref('')
const video = ref(null)
let stream = null
let scanTimer = null

onMounted(async () => { try { presence.value = await api.get('/api/presence') } catch { /* shown on submit */ } })
onBeforeUnmount(stopCamera)

function stopCamera() {
  clearInterval(scanTimer)
  stream?.getTracks().forEach((t) => t.stop())
  stream = null
}

// Uses the camera + BarcodeDetector when the browser has both (Chrome/Edge on
// Android, desktop Chrome). Otherwise falls back to the user's own QR.
async function openScanner() {
  sheet.value = true
  result.value = null
  cameraOk.value = false
  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
    cameraMsg.value = 'Browser ini belum bisa memindai QR lewat kamera.'
    return
  }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
    cameraOk.value = true
    await nextTick()
    video.value.srcObject = stream
    await video.value.play()
    const detector = new window.BarcodeDetector({ formats: ['qr_code'] })
    scanTimer = setInterval(async () => {
      try {
        const codes = await detector.detect(video.value)
        if (codes.length) submit(codes[0].rawValue)
      } catch { /* frame not ready */ }
    }, 400)
  } catch {
    cameraOk.value = false
    cameraMsg.value = 'Izin kamera ditolak atau kamera tidak tersedia.'
  }
}

function closeScanner() {
  stopCamera()
  sheet.value = false
}

function position() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null)
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 8000 },
    )
  })
}

// The backend decides: QR -> location -> geofence -> next pending slot.
async function submit(qrValue) {
  if (busy.value) return
  closeScanner()
  busy.value = true
  try {
    const pos = await position()
    result.value = await api.post('/api/presence/checkin', { qrValue: qrValue || '', ...(pos || {}) })
  } catch (e) {
    result.value = { success: false, message: e.message }
  } finally {
    busy.value = false
  }
}
</script>
