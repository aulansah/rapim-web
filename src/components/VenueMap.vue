<template>
  <div ref="el" class="map" role="region" aria-label="Peta lokasi acara"></div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import L from 'leaflet'

// Shows the venue, its geofence circle and (optionally) the user's position.
const props = defineProps({
  venue: { type: Object, required: true },   // { name, lat, lng, radiusMeters }
  me: { type: Object, default: null },        // { lat, lng }
})
const el = ref(null)
let map, meMarker

onMounted(() => {
  map = L.map(el.value, { scrollWheelZoom: false }).setView([props.venue.lat, props.venue.lng], 16)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap',
  }).addTo(map)
  L.circle([props.venue.lat, props.venue.lng], {
    radius: props.venue.radiusMeters, color: '#E30613', fillColor: '#E30613', fillOpacity: 0.12, weight: 2,
  }).addTo(map)
  L.circleMarker([props.venue.lat, props.venue.lng], { radius: 7, color: '#fff', weight: 2, fillColor: '#E30613', fillOpacity: 1 })
    .addTo(map).bindTooltip(props.venue.name)
  placeMe()
})

function placeMe() {
  if (!map || !props.me) return
  const ll = [props.me.lat, props.me.lng]
  if (!meMarker) {
    meMarker = L.circleMarker(ll, { radius: 7, color: '#fff', weight: 2, fillColor: '#1565C0', fillOpacity: 1 }).addTo(map).bindTooltip('Kamu')
  } else {
    meMarker.setLatLng(ll)
  }
  map.fitBounds(L.latLngBounds([ll, [props.venue.lat, props.venue.lng]]).pad(0.4), { maxZoom: 17 })
}

watch(() => props.me, placeMe, { deep: true })
onBeforeUnmount(() => map && map.remove())
</script>
