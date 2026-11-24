<template>
  <span class="logo" :class="{ light }">
    <span class="mark">R</span>
    <span class="word">RAPIM<small>TelkomGroup</small></span>
  </span>
</template>

<script setup>
defineProps({ light: Boolean })
</script>
