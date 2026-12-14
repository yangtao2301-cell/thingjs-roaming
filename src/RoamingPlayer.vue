<script setup lang="ts">
import type { Controller } from './useRoaming'
const props = defineProps<{ model: Controller['player'] }>()
const {
  store,
  styles,
  current,
  playingRoute,
  paused,
  playbackProgress,
  playbackArrivals,
  playbackDuration,
  togglePause,
  stop,
} = props.model
</script>
<template>
  <div v-if="store.roamingPlaying" class="roaming-playback" :style="styles.player">
    <div v-if="current >= 0 && playingRoute" class="roaming-playback-status">
      <div class="roaming-playback-heading">
        <strong>{{ playingRoute.name }}</strong
        ><span>{{ current + 1 }} / {{ playingRoute.steps.length }}</span>
      </div>
      <div class="roaming-playback-header-line" aria-hidden="true"></div>
      <div class="roaming-playback-point">
        {{ paused ? '已暂停' : '正在播放' }}：{{ playingRoute.steps[current].name }}
      </div>
      <div
        class="roaming-playback-track"
        role="progressbar"
        :aria-valuenow="playbackProgress"
        aria-valuemin="0"
        :aria-valuemax="playbackDuration"
        aria-label="路线播放进度"
      >
        <span
          class="roaming-playback-fill"
          :style="{ transform: `scaleX(${playbackProgress / playbackDuration})` }"
        ></span>
        <span
          v-for="(point, index) in playingRoute.steps"
          :key="point.id"
          class="roaming-playback-node"
          :class="{
            reached: index < current || (index === current && playbackProgress >= playbackArrivals[index]),
            current: index === current,
          }"
          :style="{ left: `${(playbackArrivals[index] / playbackDuration) * 100}%` }"
          :title="point.name"
        ></span>
      </div>
    </div>
    <div class="roaming-playback-actions">
      <button class="primary" type="button" @click="togglePause">
        {{ paused ? '继续播放' : '暂停播放' }}
      </button>
      <button type="button" @click="stop">停止播放</button>
    </div>
  </div>
</template>
<style scoped src="./buttons.css"></style>
<style scoped>
.roaming-playback {
  position: absolute;
  bottom: var(--charts-bottom, 32px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 12;
  box-sizing: border-box;
  width: min(720px, 95%);
  padding: 12px 14px;
  color: #e7f4ff;
  border-radius: 8px;
  background: rgb(12 52 93 / 40%);
  backdrop-filter: blur(6.666667px);
  box-shadow: 0 8px 24px rgba(0, 8, 25, 0.35);
  font-size: 18px;
  pointer-events: auto;
}
.roaming-playback::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgb(182 243 255 / 7%) 28%,
    rgb(103 183 255 / 25%) 80%,
    rgb(103 183 255 / 65%) 100%
  );
  padding: 2px;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}
.roaming-playback-heading {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.roaming-playback-heading strong,
.roaming-playback-point {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.roaming-playback-heading span {
  color: #a9cde4;
}
.roaming-playback-header-line {
  position: relative;
  height: 4.7px;
  margin-top: 5px;
  background: linear-gradient(rgba(204, 241, 255, 0.6), rgba(204, 241, 255, 0.6)) bottom / 100% 1px no-repeat;
}
.roaming-playback-header-line::before,
.roaming-playback-header-line::after {
  content: '';
  position: absolute;
  top: 0;
  height: 100%;
  background: url('./assets/header-line.svg') left top / 385px 4.7px no-repeat;
}
.roaming-playback-header-line::before {
  left: 0;
  width: 55px;
}
.roaming-playback-header-line::after {
  right: 0;
  width: 47px;
  background-position: right top;
}
.roaming-playback-point {
  margin: 7px 0 10px;
  color: #b9d7e9;
}
.roaming-playback-track {
  position: relative;
  height: 6px;
  margin-right: 5px;
  border-radius: 6px;
  background: rgba(78, 127, 166, 0.4);
}
.roaming-playback-fill {
  display: block;
  height: 100%;
  transform-origin: left;
  border-radius: inherit;
  background: linear-gradient(90deg, #1595dc, #55d5ff);
}
.roaming-playback-node {
  position: absolute;
  top: 50%;
  box-sizing: border-box;
  width: 11px;
  height: 11px;
  transform: translate(-50%, -50%);
  border: 1px solid #739bb6;
  border-radius: 50%;
  background: #193a55;
}
.roaming-playback-node.reached {
  border-color: #55d5ff;
  background: #55d5ff;
}
.roaming-playback-node.current {
  z-index: 1;
  border-color: #e7f4ff;
  background: #1595dc;
  box-shadow: 0 0 7px #55d5ff;
}
.roaming-playback-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.roaming-playback * {
  box-sizing: border-box;
}
</style>
