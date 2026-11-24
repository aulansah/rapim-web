<template>
  <svg :width="size" :height="size" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false" v-html="paths[name] || ''"></svg>
</template>

<script setup>
// Original line icons in the style of the RAPIM app: dark outline + red accents.
defineProps({ name: { type: String, required: true }, size: { type: [Number, String], default: 24 } })

const S = 'stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
const D = 'stroke="#1A1A1A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'
const R = '#E30613'
const paths = {
  // bottom navigation (outline, colour from CSS)
  home: `<path ${S} d="M8 21 24 8l16 13v17a2 2 0 0 1-2 2H30V29h-12v11H10a2 2 0 0 1-2-2z"/>`,
  homeFill: `<path fill="currentColor" d="M6.7 19.4 22.7 6.4a2 2 0 0 1 2.6 0l16 13c.5.4.7.9.7 1.6V38a4 4 0 0 1-4 4h-7a1 1 0 0 1-1-1V31h-12v10a1 1 0 0 1-1 1h-7a4 4 0 0 1-4-4V21c0-.6.3-1.2.7-1.6z"/>`,
  feedback: `<circle ${S} cx="24" cy="24" r="16"/><path ${S} d="M17 28c2 3 4.5 4 7 4s5-1 7-4"/><circle fill="currentColor" cx="18.5" cy="20" r="2.3"/><circle fill="currentColor" cx="29.5" cy="20" r="2.3"/>`,
  presence: `<path ${S} d="M8 16v-4a4 4 0 0 1 4-4h4M32 8h4a4 4 0 0 1 4 4v4M40 32v4a4 4 0 0 1-4 4h-4M16 40h-4a4 4 0 0 1-4-4v-4M8 24h32"/>`,
  maps: `<path ${S} d="M24 42s13-11.5 13-22a13 13 0 0 0-26 0c0 10.5 13 22 13 22z"/><circle ${S} cx="24" cy="20" r="4.5"/>`,
  profile: `<circle ${S} cx="24" cy="16" r="8"/><path ${S} d="M9 41c1.5-8 7.5-12 15-12s13.5 4 15 12z"/>`,
  // explore tiles (two-tone)
  news: `<rect ${D} x="14" y="6" width="22" height="30" rx="3" fill="#fff"/><rect ${D} x="9" y="11" width="24" height="31" rx="3" fill="#fff"/><path fill="${R}" d="M9 30h24v9a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z"/><path ${D} d="M14 18h14M14 23h14M14 28h9"/>`,
  rundown: `<circle cx="24" cy="24" r="17" fill="${R}"/><circle ${D} cx="24" cy="24" r="17"/><path ${D} d="M24 13v11l7 6"/><circle fill="#1A1A1A" cx="24" cy="24" r="2"/>`,
  gallery: `<rect ${D} x="7" y="7" width="9" height="34" rx="2"/><rect ${D} x="20" y="7" width="9" height="34" rx="2"/><rect x="33" y="7" width="9" height="20" rx="2" fill="${R}"/><rect ${D} x="33" y="31" width="9" height="10" rx="2"/><path ${D} d="M11.5 14v4M24.5 14v4"/>`,
  content: `<rect ${D} x="7" y="12" width="30" height="29" rx="3" fill="#fff"/><path fill="${R}" d="m38.5 5.5 4 4L26 26l-5.5 1.5L22 22z"/><path ${D} d="m38.5 5.5 4 4L26 26l-5.5 1.5L22 22zM13 34h4M23 34h8"/>`,
  ask: `<rect ${D} x="6" y="13" width="32" height="24" rx="3" fill="#fff"/><path ${D} d="m6 15 16 12 16-12"/><path fill="${R}" d="m30 30 13 3-9 9z"/><path fill="${R}" d="m40 6 1.6 3.4 3.4.6-2.5 2.4.6 3.6-3.1-1.7-3.1 1.7.6-3.6L35 10l3.4-.6z"/><path fill="${R}" d="m8 38 1 2 2 .3-1.5 1.4.4 2.2L8 42.8 6.1 43.9l.4-2.2L5 40.3l2-.3z"/>`,
  selfie: `<path fill="${R}" d="M10 21c0-9 6.5-15 14-15s14 6 14 15z"/><path ${D} d="M10 21c0-9 6.5-15 14-15s14 6 14 15"/><path ${D} d="M11 22c0 11 5.6 20 13 20s13-9 13-20"/><rect x="8" y="22" width="13" height="7" rx="2" fill="${R}"/><rect x="27" y="22" width="13" height="7" rx="2" fill="${R}"/><path ${D} d="M21 25h6M19 35c3 2.4 7 2.4 10 0"/>`,
  // misc
  back: `<path ${S} d="M40 24H9m12-13L8 24l13 13"/>`,
  calendar: `<rect ${S} x="7" y="10" width="34" height="31" rx="4"/><path ${S} d="M7 19h34M16 6v8M32 6v8"/>`,
  bell: `<path ${S} d="M12 34V22a12 12 0 0 1 24 0v12l3 4H9zM20 42a4 4 0 0 0 8 0"/>`,
  chevron: `<path ${S} d="m18 10 14 14-14 14"/>`,
  attendance: `<rect ${S} x="9" y="7" width="30" height="35" rx="4"/><path ${S} d="m17 25 5 5 10-11"/>`,
  settings: `<circle ${S} cx="24" cy="24" r="6"/><path ${S} d="M24 5v6M24 37v6M43 24h-6M11 24H5M37.4 10.6l-4.2 4.2M14.8 33.2l-4.2 4.2M37.4 37.4l-4.2-4.2M14.8 14.8l-4.2-4.2"/>`,
  help: `<circle ${S} cx="24" cy="24" r="17"/><path ${S} d="M19 19a5 5 0 1 1 6.5 4.8c-1 .3-1.5 1.2-1.5 2.2v2"/><circle fill="currentColor" cx="24" cy="34" r="2"/>`,
  logout: `<path ${S} d="M20 8H11a3 3 0 0 0-3 3v26a3 3 0 0 0 3 3h9M31 16l8 8-8 8M39 24H19"/>`,
  pin: `<path fill="${R}" d="M24 44s14-12.3 14-23.5a14 14 0 0 0-28 0C10 31.7 24 44 24 44z"/><circle fill="#fff" cx="24" cy="20.5" r="5"/>`,
  more: `<circle fill="currentColor" cx="12" cy="24" r="3"/><circle fill="currentColor" cx="24" cy="24" r="3"/><circle fill="currentColor" cx="36" cy="24" r="3"/>`,
  camera: `<path ${S} d="M7 16a3 3 0 0 1 3-3h5l3-5h12l3 5h5a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z"/><circle ${S} cx="24" cy="26" r="7"/>`,
}
</script>
