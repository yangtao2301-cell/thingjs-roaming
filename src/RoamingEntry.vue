<script setup lang="ts">
import sendIcon from './assets/send-icon.svg'
const open = defineModel<boolean>({ required: true })
</script>
<template>
  <button
    class="roaming-entry"
    type="button"
    aria-label="漫游配置"
    :aria-expanded="open"
    @click="open = !open"
  >
    <img :src="sendIcon" alt="" />
  </button>
</template>
<style scoped src="./buttons.css"></style>
<style scoped>
.roaming-entry {
  position: absolute;
  right: 24px;
  top: 12px;
  width: 70px;
  padding: 0;
  border: 0;
  pointer-events: auto;
  background: transparent;
  z-index: 11;
}
.roaming-entry img {
  display: block;
  width: 100%;
}
</style>
