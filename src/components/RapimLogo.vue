<template>
  <span class="logo" :class="{ light, sm: small }">
    <span class="word">RAPIM</span>
    <small>TELKOMGROUP</small>
  </span>
</template>

<script setup>
defineProps({ light: Boolean, small: Boolean })
</script>
