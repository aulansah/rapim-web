<template>
  <h1>Presensi</h1>
  <div class="grid two">
    <div class="card" style="text-align:center">
      <h2>QR presensi</h2>
      <LoadState :loading="presence.loading.value" :error="presence.error.value" @retry="presence.reload">
        <QrCode v-if="presence.data.value" :value="presence.data.value.qrValue" />
        <p class="small muted">{{ presence.data.value?.userName }}</p>
      </LoadState>
      <button class="btn primary" type="button" :disabled="busy" @click="checkIn">{{ busy ? 'Mengecek lokasi…' : 'Check-in sekarang' }}</button>
      <p v-if="result" class="small" :class="result.success ? '' : 'err'" role="status" style="margin-bottom:0">{{ result.message }}</p>
    </div>
    <div class="card">
      <h2>Lokasi acara</h2>
      <LoadState :loading="venue.loading.value" :error="venue.error.value" @retry="venue.reload">
        <template v-if="venue.data.value">
          <VenueMap :venue="venue.data.value" :me="me" />
          <p class="small" style="margin-bottom:0"><b>{{ venue.data.value.name }}</b> · radius {{ venue.data.value.radiusMeters }} m
            <span v-if="distance"> · kamu {{ fmtDistance(distance.distanceMeters) }}
              <span class="badge" :class="distance.inside ? 'ok' : 'warn'">{{ distance.inside ? 'di dalam area' : 'di luar area' }}</span></span>
          </p>
        </template>
      </LoadState>
    </div>
  </div>

  <h2 style="margin-top:20px">Riwayat presensi</h2>
  <div class="card">
    <LoadState :loading="records.loading.value" :error="records.error.value" :empty="!records.data.value.length" @retry="records.reload">
      <ul class="list">
        <li v-for="r in records.data.value" :key="r.id">
          <div><b>{{ r.title }}</b><div class="small muted">{{ r.subtitle }}</div></div>
          <span class="spacer"></span>
          <span class="badge" :class="r.status === 'present' ? 'ok' : 'warn'">{{ r.status === 'present' ? 'Hadir' : 'Belum' }}</span>
        </li>
      </ul>
    </LoadState>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { api } from '../../api/client'
import { useLoad } from '../../components/useLoad'
import { fmtDistance } from '../../components/format'
import LoadState from '../../components/LoadState.vue'
import QrCode from '../../components/QrCode.vue'
import VenueMap from '../../components/VenueMap.vue'

const presence = useLoad(() => api.get('/api/presence'))
const venue = useLoad(() => api.get('/api/location'))
const records = useLoad(() => api.get('/api/attendance'), [])
const me = ref(null)
const distance = ref(null)
const result = ref(null)
const busy = ref(false)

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

// The browser plays the role of the phone: it sends the user's own QR value
// plus the current position, and the backend decides (QR -> geofence -> slot).
async function checkIn() {
  busy.value = true
  result.value = null
  try {
    const pos = await position()
    if (pos) {
      me.value = pos
      distance.value = await api.get(`/api/location/distance?lat=${pos.lat}&lng=${pos.lng}`)
    }
    result.value = await api.post('/api/presence/checkin', { qrValue: presence.data.value?.qrValue, ...(pos || {}) })
    if (result.value.success) records.reload()
  } catch (e) {
    result.value = { success: false, message: e.message }
  } finally {
    busy.value = false
  }
}
</script>
