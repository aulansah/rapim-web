<template>
  <div class="maps-page">
    <div ref="el" class="map" role="region" aria-label="Peta lokasi acara"></div>
    <div v-if="venue" class="loc-card">
      <span class="lbl">Location</span>
      <div class="place"><AppIcon name="pin" :size="26" /><span>{{ venue.name }}</span></div>
      <a class="btn primary block" :href="directions" target="_blank" rel="noopener">Go To Location</a>
    </div>
    <div v-else-if="error" class="loc-card"><span class="err">{{ error }}</span></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'
import { api } from '../../api/client'
import AppIcon from '../../components/AppIcon.vue'

const el = ref(null)
const venue = ref(null)
const error = ref('')
let map

const directions = computed(() => venue.value
  ? `https://www.google.com/maps/dir/?api=1&destination=${venue.value.lat},${venue.value.lng}`
  : '#')

onMounted(async () => {
  try {
    venue.value = await api.get('/api/location')
  } catch (e) {
    error.value = 'Lokasi acara gagal dimuat. Silakan periksa koneksi Anda.'
    return
  }
  const v = venue.value
  map = L.map(el.value, { zoomControl: false }).setView([v.lat, v.lng], 15)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map)
  L.circle([v.lat, v.lng], { radius: v.radiusMeters, color: '#E30613', weight: 1, fillColor: '#E30613', fillOpacity: 0.12 }).addTo(map)
  L.marker([v.lat, v.lng], { icon: L.divIcon({ className: '', html: '<div class="pulse"></div>', iconSize: [26, 26], iconAnchor: [13, 13] }) })
    .addTo(map).bindTooltip(v.name)
  map.panBy([0, 90], { animate: false }) // keep the marker above the location card
})
onBeforeUnmount(() => map && map.remove())
</script>
