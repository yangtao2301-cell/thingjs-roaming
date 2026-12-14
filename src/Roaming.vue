<script setup lang="ts">
import { useRoaming, type Fields } from './useRoaming'
import type { Options } from './types'
import RoamingEntry from './RoamingEntry.vue'
import RoamingPlayer from './RoamingPlayer.vue'
import RoamingEditor from './RoamingEditor.vue'
const props = defineProps<{ options: Options; fields: Fields }>()
const { target, ui, store, styles, player, editor, api } = useRoaming(props.options, props.fields)
defineExpose(api)
</script>
<template>
  <Teleport :to="target('entry')">
    <RoamingEntry
      v-if="ui.entry?.visible !== false && !store.roamingPlaying"
      v-model="store.roamingEditorOpen"
      :style="styles.entry"
    />
  </Teleport>
  <Teleport :to="target('player')"><RoamingPlayer :model="player" /></Teleport>
  <Teleport :to="target('editor')"><RoamingEditor :model="editor" /></Teleport>
</template>
