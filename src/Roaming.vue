<script setup>
import { ref, shallowRef, onUnmounted, onUpdated, watch, computed, reactive } from 'vue'
import { createCapture } from './capture'
import { createDraft, createStorage } from './storage'
import { createPlayer } from './player'
import PanelTitle from './PanelTitle.vue'
import sendIcon from './assets/send-icon.svg'
import { Edit, Delete } from '@element-plus/icons-vue'
import diamondBlue from './assets/StatusTable-diamond-blue.png'
import labelPoint from './assets/label-point.svg'
import { vOverflowScroll } from './overflowScroll.js'
const { options } = defineProps(['options'])
const { app, coreIns, ui = {}, playback = {}, events = {} } = options
const editable = ui.editable !== false
const fields = createCapture(app, options.capture)
const { canPublish, complete } = fields
const { persistent, loadRoaming, saveRoaming } = createStorage(coreIns, options.storage, canPublish)
const store = reactive({ roamingEditorOpen: false, roamingPlaying: false })
const target = (key) => ui[key]?.container ?? ui.container ?? document.body
const styles = reactive({})
function setStyle(key, style) {
  const overrides = {}
  if ('left' in style || 'right' in style)
    Object.assign(overrides, { left: 'auto', right: 'auto', transform: 'none' })
  if ('top' in style || 'bottom' in style) Object.assign(overrides, { top: 'auto', bottom: 'auto' })
  if ('position' in style && ['static', 'relative'].includes(style.position))
    Object.assign(overrides, { left: 'auto', right: 'auto', top: 'auto', bottom: 'auto', transform: 'none' })
  styles[key] = { ...styles[key], ...overrides, ...style }
}
for (const key of ['editor', 'player', 'entry']) setStyle(key, ui[key]?.style || {})
const draft = ref(createDraft())
const saved = ref(null)
const busy = ref(false)
const error = ref('')
const message = ref('')
const current = ref(-1)
const playbackProgress = ref(0)
const paused = ref(false)
const result = computed(() =>
  selectedPoint.value && complete(selectedPoint.value) ? JSON.stringify(selectedPoint.value, null, 2) : '',
)
const selectedId = ref(null)
const draggedId = ref(null)
const dropTargetId = ref(null)
const dropAfter = ref(false)
const activeGroupId = ref('default')
const playingRoute = shallowRef(null)
const selectedPoint = computed(() => draft.value.steps.find((step) => step.id === selectedId.value))
const activeGroup = computed(() => draft.value.groups.find((group) => group.id === activeGroupId.value))
const activeSteps = computed(() => draft.value.steps.filter((step) => step.groupId === activeGroupId.value))
const playbackArrivals = computed(() => {
  let elapsed = 0
  return (playingRoute.value?.steps || []).map((point) => {
    elapsed += fields.camera ? point.transitionMs : 0
    return elapsed
  })
})
const playbackDuration = computed(() => Math.max(1, playbackArrivals.value.at(-1) ?? 0))
const published = computed(
  () => saved.value?.records.find((r) => r.group.id === activeGroupId.value)?.published,
)
const canPlay = computed(() => canPublish({ steps: editable ? activeSteps.value : published.value || [] }))
const customPreview = computed(() =>
  fields.custom.filter(([key]) => Object.hasOwn(selectedPoint.value.custom || {}, key)),
)
const scrollArea = ref(null)
const scrollTop = ref(0)
const scrollHeight = ref(0)
const viewHeight = ref(0)
const thumbHeight = computed(() =>
  scrollHeight.value > viewHeight.value ? (viewHeight.value * viewHeight.value) / scrollHeight.value : 0,
)
const thumbTop = computed(() =>
  scrollHeight.value > viewHeight.value
    ? (scrollTop.value / (scrollHeight.value - viewHeight.value)) * (viewHeight.value - thumbHeight.value)
    : 0,
)
const routeListArea = ref(null)
const routeListTop = ref(0)
const routeListHeight = ref(0)
const routeListViewHeight = ref(0)
const routeListThumbHeight = computed(() =>
  routeListHeight.value > routeListViewHeight.value
    ? (routeListViewHeight.value * routeListViewHeight.value) / routeListHeight.value
    : 0,
)
const routeListThumbTop = computed(() =>
  routeListHeight.value > routeListViewHeight.value
    ? (routeListTop.value / (routeListHeight.value - routeListViewHeight.value)) *
      (routeListViewHeight.value - routeListThumbHeight.value)
    : 0,
)
const stationListAreas = new Map()
const stationListTop = ref(0)
const stationListHeight = ref(0)
const stationListViewHeight = ref(0)
const stationListThumbHeight = computed(() =>
  stationListHeight.value > stationListViewHeight.value
    ? (stationListViewHeight.value * stationListViewHeight.value) / stationListHeight.value
    : 0,
)
const stationListThumbTop = computed(() =>
  stationListHeight.value > stationListViewHeight.value
    ? (stationListTop.value / (stationListHeight.value - stationListViewHeight.value)) *
      (stationListViewHeight.value - stationListThumbHeight.value)
    : 0,
)
const resultArea = ref(null)
const resultTop = ref(0)
const resultHeight = ref(0)
const resultViewHeight = ref(0)
const resultThumbHeight = computed(() =>
  resultHeight.value > resultViewHeight.value
    ? (resultViewHeight.value * resultViewHeight.value) / resultHeight.value
    : 0,
)
const resultThumbTop = computed(() =>
  resultHeight.value > resultViewHeight.value
    ? (resultTop.value / (resultHeight.value - resultViewHeight.value)) *
      (resultViewHeight.value - resultThumbHeight.value)
    : 0,
)
function updateScrollbar() {
  scrollTop.value = scrollArea.value.scrollTop
  scrollHeight.value = scrollArea.value.scrollHeight
  viewHeight.value = scrollArea.value.clientHeight
}
function updateRouteListScrollbar() {
  routeListTop.value = routeListArea.value.scrollTop
  routeListHeight.value = routeListArea.value.scrollHeight
  routeListViewHeight.value = routeListArea.value.clientHeight
}
function setStationListArea(groupId, element) {
  if (element) stationListAreas.set(groupId, element)
  else stationListAreas.delete(groupId)
}
function updateStationListScrollbar() {
  const area = stationListAreas.get(activeGroupId.value)
  if (!area) return
  stationListTop.value = area.scrollTop
  stationListHeight.value = area.scrollHeight
  stationListViewHeight.value = area.clientHeight
}
function updateResultScrollbar() {
  resultTop.value = resultArea.value.scrollTop
  resultHeight.value = resultArea.value.scrollHeight
  resultViewHeight.value = resultArea.value.clientHeight
}
onUpdated(() => {
  if (scrollArea.value) updateScrollbar()
  if (routeListArea.value) updateRouteListScrollbar()
  updateStationListScrollbar()
  if (resultArea.value) updateResultScrollbar()
})
function addGroup() {
  const group = { id: crypto.randomUUID(), name: '新路线' }
  draft.value.groups.push(group)
  activeGroupId.value = group.id
  add(group.id)
}
function selectGroup(group) {
  activeGroupId.value = group.id
  selectedId.value = draft.value.steps.find((step) => step.groupId === group.id)?.id ?? null
}
function openFirstPoint() {
  if (!draft.value.groups.length) draft.value.groups.push({ id: crypto.randomUUID(), name: '默认线路' })
  const group = draft.value.groups[0]
  activeGroupId.value = group.id
  const point = draft.value.steps.find((step) => step.groupId === group.id)
  if (point) selectedId.value = point.id
  else if (editable) add(group.id)
}
function deleteGroup(group) {
  draft.value.groups.splice(draft.value.groups.indexOf(group), 1)
  draft.value.steps = draft.value.steps.filter((step) => step.groupId !== group.id)
  selectedId.value = null
  if (activeGroupId.value === group.id)
    activeGroupId.value = draft.value.groups.length ? draft.value.groups[0].id : null
}
const player = createPlayer(
  app,
  fields,
  (i) => {
    current.value = i
    events.onStepChange?.(playingRoute.value.steps[i], i)
  },
  (progress) => (playbackProgress.value = progress),
  playback,
)
let destroyed = false
onUnmounted(() => {
  destroyed = true
  stopDrag()
  player.stop()
})
async function run(action) {
  busy.value = true
  error.value = message.value = ''
  try {
    return await action()
  } catch (cause) {
    error.value = cause.message
    events.onError?.(cause)
    throw cause
  } finally {
    busy.value = false
  }
}
function fromUI(action) {
  action().catch(() => {
    /* run 已在面板中显示错误 */
  })
}
watch(
  () => store.roamingEditorOpen,
  (open) => {
    if (!open) stopDrag()
    events.onEditorChange?.(open)
  },
)
function reload() {
  return run(async () => {
    const loaded = await loadRoaming()
    if (destroyed) return
    saved.value = loaded
    draft.value = structuredClone(loaded.draft)
    openFirstPoint()
  })
}
const ready = reload().then(() => {
  if (!destroyed) events.onReady?.()
})
ready.catch(() => {})
function add(groupId) {
  const id = crypto.randomUUID()
  draft.value.steps.push({
    id,
    groupId,
    name: '新点位',
    transitionMs: playback.transitionMs ?? 2000,
    stayMs: playback.stayMs ?? 5000,
  })
  selectedId.value = id
}
function deletePoint(point) {
  draft.value.steps.splice(draft.value.steps.indexOf(point), 1)
  if (selectedId.value === point.id) selectedId.value = null
}
function editPoint(event) {
  const input = event.currentTarget.closest('.station-row').querySelector('.station-name')
  input.focus()
  input.select()
}
function capture(step) {
  fromUI(() =>
    run(async () => {
      const snapshot = await fields.capture()
      Object.assign(step, snapshot)
    }),
  )
}
let dragPointerId
let dragPreview
let dragSource
let dragOffsetX
let dragOffsetY
function startDrag(point, event) {
  event.preventDefault()
  draggedId.value = point.id
  dragPointerId = event.pointerId
  dragSource = event.currentTarget.closest('.station-row')
  const rect = dragSource.getBoundingClientRect()
  dragOffsetX = event.clientX - rect.left
  dragOffsetY = event.clientY - rect.top
  dragPreview = dragSource.cloneNode(true)
  dragPreview.querySelector('.station-name').value = dragSource.querySelector('.station-name').value
  dragPreview.classList.add('station-drag-preview')
  dragPreview.setAttribute('aria-hidden', 'true')
  Object.assign(dragPreview.style, {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  })
  document.body.appendChild(dragPreview)
  dragSource.classList.add('dragging')
  window.addEventListener('pointermove', dragMove)
  window.addEventListener('pointerup', finishDrag)
  window.addEventListener('pointercancel', stopDrag)
}
function dragMove(event) {
  if (event.pointerId !== dragPointerId) return
  event.preventDefault()
  dragPreview.style.left = `${event.clientX - dragOffsetX}px`
  dragPreview.style.top = `${event.clientY - dragOffsetY}px`
  const element = document.elementFromPoint(event.clientX, event.clientY)
  const row = element && element.closest('.station-row')
  dropTargetId.value = row && row.dataset.pointId !== draggedId.value ? row.dataset.pointId : null
  if (row)
    dropAfter.value = event.clientY > row.getBoundingClientRect().top + row.getBoundingClientRect().height / 2
}
function finishDrag(event) {
  if (event.pointerId !== dragPointerId) return
  dragMove(event)
  if (dropTargetId.value) {
    const steps = draft.value.steps
    const from = steps.findIndex((step) => step.id === draggedId.value)
    const [step] = steps.splice(from, 1)
    const to = steps.findIndex((step) => step.id === dropTargetId.value)
    steps.splice(to + Number(dropAfter.value), 0, step)
  }
  stopDrag()
}
function stopDrag() {
  window.removeEventListener('pointermove', dragMove)
  window.removeEventListener('pointerup', finishDrag)
  window.removeEventListener('pointercancel', stopDrag)
  dragPreview?.remove()
  dragSource?.classList.remove('dragging')
  dragPreview = null
  dragSource = null
  draggedId.value = null
  dropTargetId.value = null
}
function duration(step, key, event) {
  step[key] = event.target.value === '' ? null : Number(event.target.value)
}
async function save() {
  await run(async () => {
    draft.value.steps = draft.value.groups.flatMap((group) =>
      draft.value.steps.filter((step) => step.groupId === group.id),
    )
    saved.value = await saveRoaming(draft.value, saved.value)
    events.onSave?.(getRoutes())
    const status = canPublish({ steps: activeSteps.value })
      ? '已保存并发布'
      : '草稿已保存；步骤采集完整且时间有效后可发布'
    message.value = persistent ? status : status + '（仅当前实例有效）'
  })
}
function getRoutes() {
  return (saved.value?.records || []).map(({ group, published }) => ({ ...group, published: !!published }))
}
async function play(routeId) {
  if (!saved.value) await ready
  if (store.roamingPlaying || destroyed) return
  const record = saved.value.records.find((r) => r.group.id === routeId)
  const route =
    routeId === undefined && editable
      ? { ...activeGroup.value, steps: activeSteps.value }
      : { ...record?.group, steps: record?.published || [] }
  const reopen = store.roamingEditorOpen
  return run(async () => {
    if (!canPublish(route)) throw new Error('路线未发布或点位采集不完整')
    playingRoute.value = JSON.parse(JSON.stringify(route))
    store.roamingPlaying = true
    store.roamingEditorOpen = false
    let finished
    try {
      const task = player.play(playingRoute.value)
      events.onPlay?.(playingRoute.value)
      finished = await task
    } finally {
      store.roamingPlaying = false
      current.value = -1
      playbackProgress.value = 0
      paused.value = false
      if (reopen && !destroyed) store.roamingEditorOpen = true
    }
    if (!destroyed) {
      if (finished) events.onComplete?.()
      else events.onStop?.()
    }
  })
}
function pause() {
  if (store.roamingPlaying && !paused.value) {
    paused.value = true
    player.pause()
    events.onPause?.()
  }
}
function resume() {
  if (paused.value) {
    paused.value = false
    player.resume()
    events.onResume?.()
  }
}
function togglePause() {
  paused.value ? resume() : pause()
}
function stop() {
  player.stop()
}
function open() {
  if (!store.roamingPlaying) store.roamingEditorOpen = true
}
function close() {
  store.roamingEditorOpen = false
}
defineExpose({
  ready,
  open,
  close,
  capture: fields.capture,
  play,
  pause,
  resume,
  stop,
  reload,
  getRoutes,
  setStyle,
})
</script>
<template>
  <Teleport :to="target('entry')">
    <button
      v-if="ui.entry?.visible !== false && !store.roamingPlaying"
      class="roaming-entry"
      :style="styles.entry"
      type="button"
      aria-label="漫游配置"
      :aria-expanded="store.roamingEditorOpen"
      @click="store.roamingEditorOpen = !store.roamingEditorOpen"
    >
      <img :src="sendIcon" alt="" />
    </button>
  </Teleport>
  <Teleport :to="target('player')">
    <div v-if="store.roamingPlaying" class="roaming-playback" :style="styles.player">
      <div v-if="current >= 0" class="roaming-playback-status">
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
    </div> </Teleport
  ><Teleport :to="target('editor')"
    ><section :style="styles.editor" v-if="store.roamingEditorOpen" class="roaming-capture">
      <header class="roaming-header">
        <PanelTitle title="漫游配置" />
        <button type="button" aria-label="关闭漫游配置" @click="store.roamingEditorOpen = false">×</button>
      </header>
      <div class="roaming-scroll-shell">
        <div ref="scrollArea" class="roaming-body" @scroll="updateScrollbar">
          <div class="roaming-top">
            <aside class="route-list" :style="editable ? {} : { gridColumn: '1 / -1' }">
              <div class="block-heading">
                <div class="heading-title"><img :src="labelPoint" alt="" />路线列表</div>
                <span>共 {{ draft.groups.length }} 条</span>
              </div>
              <div class="route-list-scroll">
                <div ref="routeListArea" class="route-list-items" @scroll="updateRouteListScrollbar">
                  <div v-for="group in draft.groups" :key="group.id" class="route-entry">
                    <button
                      class="route-item"
                      :class="{ selected: activeGroupId === group.id }"
                      :title="group.name"
                      @click="selectGroup(group)"
                    >
                      <strong>{{ group.name }}</strong
                      ><small
                        >{{ draft.steps.filter((step) => step.groupId === group.id).length }} 个站点</small
                      >
                    </button>
                    <button
                      v-if="editable"
                      :disabled="busy"
                      class="route-delete"
                      type="button"
                      :aria-label="`删除路线${group.name}`"
                      @click="deleteGroup(group)"
                    >
                      <Delete />
                    </button>
                  </div>
                </div>
                <div
                  v-show="routeListHeight > routeListViewHeight"
                  class="route-list-scrollbar"
                  aria-hidden="true"
                >
                  <span
                    :style="{
                      height: `${routeListThumbHeight}px`,
                      transform: `translateY(${routeListThumbTop}px)`,
                    }"
                  ></span>
                </div>
              </div>
            </aside>
            <div v-if="editable" class="roaming-workspace">
              <section class="route-info">
                <div class="workspace-heading">
                  <h3><img :src="labelPoint" alt="" />漫游路线</h3>
                  <button class="primary" v-if="editable" :disabled="busy || !saved" @click="addGroup">
                    ＋ 新增路线
                  </button>
                </div>

                <fieldset :disabled="busy || !editable || !saved">
                  <div v-for="group in draft.groups" v-show="activeGroupId === group.id" :key="group.id">
                    <label>路线名称<input v-model="group.name" /></label>
                  </div>
                </fieldset>
              </section>
              <fieldset :disabled="busy || !editable || !saved">
                <div class="route-layout">
                  <div
                    class="route-main"
                    v-for="group in draft.groups"
                    v-show="activeGroupId === group.id"
                    :key="group.id"
                  >
                    <section class="stations">
                      <div class="block-heading">
                        <div class="heading-title"><img :src="labelPoint" alt="" />点位列表</div>
                        <button class="primary" @click="add(group.id)">＋ 新增站点</button>
                      </div>
                      <div class="station-head"><span>序号</span><span>点位名称</span><span>操作</span></div>
                      <div class="station-list-scroll">
                        <div
                          :ref="(element) => setStationListArea(group.id, element)"
                          class="station-list"
                          @scroll="updateStationListScrollbar"
                        >
                          <div
                            v-for="(point, index) in draft.steps.filter((step) => step.groupId === group.id)"
                            :key="point.id"
                            class="station-row"
                            :class="{
                              selected: selectedId === point.id,
                              'drop-before': dropTargetId === point.id && !dropAfter,
                              'drop-after': dropTargetId === point.id && dropAfter,
                            }"
                            :data-point-id="point.id"
                            @click="selectedId = point.id"
                          >
                            <img class="station-dot" :src="diamondBlue" alt="" />
                            <button
                              class="drag-handle"
                              type="button"
                              :aria-label="`拖拽排序：${point.name}`"
                              @pointerdown="startDrag(point, $event)"
                              @click.stop
                            >
                              ⠿
                            </button>
                            <span class="station-index">{{ index + 1 }}</span>
                            <div class="station-name-wrap">
                              <input
                                v-model="point.name"
                                class="station-name"
                                aria-label="点位名称"
                                @focus="selectedId = point.id"
                              />
                              <span class="station-name-display" v-overflow-scroll="activeGroupId"
                                ><span>{{ point.name }}</span></span
                              >
                            </div>
                            <div class="station-actions" @click.stop>
                              <button
                                type="button"
                                :aria-label="`编辑${point.name}`"
                                @click="editPoint($event)"
                              >
                                <Edit /></button
                              ><button
                                type="button"
                                :aria-label="`删除${point.name}`"
                                @click="deletePoint(point)"
                              >
                                <Delete />
                              </button>
                            </div>
                          </div>
                        </div>
                        <div
                          v-show="activeGroupId === group.id && stationListHeight > stationListViewHeight"
                          class="station-list-scrollbar"
                          aria-hidden="true"
                        >
                          <span
                            :style="{
                              height: `${stationListThumbHeight}px`,
                              transform: `translateY(${stationListThumbTop}px)`,
                            }"
                          ></span>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </fieldset>
            </div>
          </div>
          <fieldset v-if="editable" :disabled="busy || !saved">
            <section v-if="selectedPoint" class="station-detail">
              <div class="block-heading">
                <div class="heading-title"><img :src="labelPoint" alt="" />点位详情</div>
                <span>{{ selectedPoint.name }}</span>
              </div>
              <div v-if="complete(selectedPoint)" class="point-snapshot">
                <div v-if="fields.theme" class="point-snapshot__item">
                  <span>主题</span
                  ><strong
                    >{{ selectedPoint.theme.name
                    }}<template v-if="selectedPoint.theme.subTheme">
                      · {{ selectedPoint.theme.subTheme.name }}</template
                    ></strong
                  >
                </div>
                <div v-if="fields.level" class="point-snapshot__item">
                  <span>层级</span
                  ><strong>{{ selectedPoint.level.type }} · {{ selectedPoint.level.name }}</strong>
                </div>
                <div class="point-snapshot__item point-snapshot__item--wide" v-if="fields.popups">
                  <span>弹窗</span><strong v-if="!selectedPoint.popups.length">未打开</strong>
                  <div v-for="(popup, index) in selectedPoint.popups" :key="index" class="popup-snapshot">
                    <strong>{{ popup.type }} · {{ JSON.stringify(popup.params) }}</strong>
                  </div>
                </div>
                <div class="point-snapshot__item point-snapshot__item--wide" v-if="fields.camera">
                  <span>相机位置</span><strong>{{ selectedPoint.camera.position.join(', ') }}</strong>
                </div>
                <div class="point-snapshot__item point-snapshot__item--wide" v-if="fields.camera">
                  <span>观察目标</span><strong>{{ selectedPoint.camera.target.join(', ') }}</strong>
                </div>
                <div
                  v-for="[key, item] in customPreview"
                  :key="key"
                  class="point-snapshot__item point-snapshot__item--wide"
                >
                  <span>{{ item.name || key }}</span
                  ><strong>{{ JSON.stringify(selectedPoint.custom[key]) }}</strong>
                </div>
              </div>
              <div class="point-times">
                <label
                  >过渡时间（ms）<input
                    type="number"
                    min="0"
                    :value="selectedPoint.transitionMs"
                    @input="duration(selectedPoint, 'transitionMs', $event)"
                /></label>
                <label
                  >停留时间（ms）<input
                    type="number"
                    min="0"
                    :value="selectedPoint.stayMs"
                    @input="duration(selectedPoint, 'stayMs', $event)"
                /></label>
              </div>
              <button class="capture-action primary" @click="capture(selectedPoint)">
                {{ complete(selectedPoint) ? '重新采集当前状态' : '采集当前状态' }}
              </button>
            </section>
          </fieldset>
          <div class="roaming-feedback">
            <button v-if="!saved" :disabled="busy" @click="fromUI(reload)">重新加载</button>
            <p v-if="current >= 0">正在播放第 {{ current + 1 }} 步</p>
            <p v-if="error" role="alert">{{ error }}</p>
            <p v-if="message">{{ message }}</p>
            <details v-if="editable && options.debug !== false" @toggle="updateResultScrollbar">
              <summary>采集结果</summary>
              <div class="result-box">
                <textarea
                  ref="resultArea"
                  readonly
                  :value="result"
                  aria-label="采集结果"
                  @scroll="updateResultScrollbar"
                  @pointerup="updateResultScrollbar"
                />
                <div v-show="resultHeight > resultViewHeight" class="result-scrollbar" aria-hidden="true">
                  <span
                    :style="{
                      height: `${resultThumbHeight}px`,
                      transform: `translateY(${resultThumbTop}px)`,
                    }"
                  ></span>
                </div>
              </div>
            </details>
          </div>
        </div>
        <div v-show="scrollHeight > viewHeight" class="roaming-scrollbar" aria-hidden="true">
          <span :style="{ height: `${thumbHeight}px`, transform: `translateY(${thumbTop}px)` }"></span>
        </div>
      </div>
      <footer class="roaming-footer">
        <button @click="store.roamingEditorOpen = false">取消</button
        ><button :disabled="busy || !saved" class="primary" v-if="editable" @click="fromUI(save)">
          保存配置</button
        ><button
          :disabled="busy || !saved || !canPlay"
          @click="fromUI(() => play(editable ? undefined : activeGroupId))"
        >
          播放路线
        </button>
      </footer>
    </section>
  </Teleport>
</template>
<style scoped>
.roaming-capture {
  position: absolute;
  top: var(--charts-top, 5%);
  right: var(--charts-offset-right, 24px);
  height: calc(100% - var(--charts-top, 5%) - var(--charts-bottom, 5%));
  background: rgb(12 52 93 / 72%);
  border-radius: 20px;
  backdrop-filter: blur(7px);
  z-index: 10;
  display: flex;
  flex-direction: column;
  width: var(--charts-width, min(670px, 95%));
  box-sizing: border-box;
  overflow: visible;
  color: #e7f4ff;
  font-size: 18px;
  pointer-events: auto;
}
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
button {
  box-sizing: border-box;
  padding: 9px 14px;
  color: #d4ebfc;
  background: rgba(26, 68, 105, 0.48);
  border: 1px solid rgba(102, 169, 211, 0.42);
  border-radius: 7px;
  cursor: pointer;
  font: inherit;
}
button:hover:not(:disabled) {
  background: rgba(28, 75, 112, 0.2);
}
button.selected {
  background: rgba(28, 75, 112, 0.3);
}
button:disabled {
  opacity: 0.45;
  cursor: default;
}
button:focus-visible,
input:focus-visible {
  outline: 2px solid #65d8ff;
  outline-offset: 2px;
}
.primary {
  color: #fff;
  border-color: #2595d0;
  background: linear-gradient(180deg, #0877bd, #064b91);
  box-shadow:
    inset 0 1px rgba(255, 255, 255, 0.2),
    0 0 10px rgba(0, 105, 190, 0.2);
}
.primary:hover:not(:disabled) {
  background: linear-gradient(180deg, #0b88cb, #075aa2);
}
.roaming-header {
  position: relative;
  flex: none;
  height: 62px;
  border-bottom: 1px solid rgba(82, 170, 231, 0.4);
}
.roaming-header :deep(.panel-title) {
  position: absolute;
  top: 3px;
  left: -31px;
  width: calc(100% + 31px);
}
.workspace-heading h3 {
  margin: 0;
  color: #fff;
  font-size: 24px;
}
.roaming-header > button {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 0 8px;
  border: 0;
  background: none;
  font-size: 34px;
  line-height: 1;
}
.roaming-scroll-shell {
  position: relative;
  min-height: 0;
  flex: 1;
}
.roaming-body {
  height: 100%;
  overflow: auto;
  scrollbar-width: none;
}
.roaming-body::-webkit-scrollbar {
  display: none;
}
.roaming-top {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: 12px;
  padding: 18px 18px 0;
}
.roaming-workspace {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.roaming-workspace > fieldset {
  display: flex;
  flex: 1;
}
.roaming-scrollbar {
  position: absolute;
  top: 0;
  right: 3px;
  bottom: 0;
  width: 2px;
  pointer-events: none;
  background: rgba(3, 19, 35, 0.5);
}
.roaming-scrollbar span {
  display: block;
  width: 100%;
  border-radius: 4px;
  background: rgba(64, 111, 146, 0.72);
}
.workspace-heading,
.block-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.heading-title,
.workspace-heading h3 {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.heading-title img,
.workspace-heading h3 img {
  flex: none;
  width: 10px;
  height: 10px;
}
.workspace-heading {
  margin-bottom: 16px;
}
.workspace-heading h3 {
  font-size: 21px;
}
.workspace-heading button {
  white-space: nowrap;
}
fieldset {
  min-width: 0;
  padding: 0;
  border: 0;
}
.route-layout {
  display: flex;
  flex: 1;
}
.route-list,
.route-info,
.stations,
.station-detail {
  min-width: 0;
  padding: 12px;
  border: 1px solid rgba(80, 151, 202, 0.3);
  border-radius: 10px;
  background: rgb(12 52 93 / 40%);
  backdrop-filter: blur(6.666667px);
}
.route-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 18px 10px;
  border-right: 1px solid rgba(82, 170, 231, 0.25);
  border-radius: 10px;
}
.route-list-scroll,
.station-list-scroll {
  position: relative;
}
.route-list-items {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 460px;
  overflow-y: auto;
  scrollbar-width: none;
}
.route-list-items::-webkit-scrollbar,
.station-list::-webkit-scrollbar {
  display: none;
}
.route-list-scrollbar,
.station-list-scrollbar {
  position: absolute;
  top: 0;
  right: -7px;
  bottom: 0;
  width: 2px;
  pointer-events: none;
  background: rgba(3, 19, 35, 0.5);
}
.route-list-scrollbar span,
.station-list-scrollbar span {
  display: block;
  width: 100%;
  border-radius: 4px;
  background: rgba(64, 111, 146, 0.72);
}
.block-heading {
  margin-bottom: 12px;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}
.block-heading span,
.block-heading small {
  color: #9fbdd1;
  font-size: 18px;
  font-weight: 400;
}
.route-list .block-heading span {
  font-size: 15px;
}
.route-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  padding: 12px;
  text-align: left;
}
.route-entry {
  position: relative;
  flex: 0 0 70px;
}
.route-entry .route-item {
  height: 100%;
  padding-right: 40px;
  background: rgba(4, 30, 54, 0.55);
}
.route-entry:hover .route-item:not(.selected) {
  background: rgba(18, 64, 100, 0.7);
}
.route-entry .route-item.selected {
  border-color: #40d1ff;
  background: rgba(14, 93, 142, 0.65);
  box-shadow:
    inset 4px 0 #40d1ff,
    0 0 12px rgba(64, 209, 255, 0.2);
}
.route-entry .route-item.selected strong {
  color: #fff;
}
.route-delete {
  position: absolute;
  top: 50%;
  right: 5px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 5px;
  transform: translateY(-50%);
  color: #ff9daa;
  border: 0;
  background: transparent;
}
.route-delete:hover:not(:disabled) {
  border-color: transparent;
  background: transparent;
}
.route-delete svg {
  width: 18px;
  height: 18px;
}
.route-item strong {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 18px;
}
.route-item small {
  color: #9abbd4;
  font-size: 15px;
}
.route-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
.stations {
  flex: 1;
}
.route-info {
  margin-bottom: 10px;
}
.route-info label {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  margin-bottom: 0;
  line-height: 24px;
}
.route-info input {
  height: 36px;
  padding: 5px 9px;
}
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
  color: #aac8dc;
  font-size: 18px;
}
input,
textarea {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 8px 10px;
  color: #fff;
  border: 1px solid rgba(103, 166, 211, 0.4);
  border-radius: 6px;
  background: rgba(3, 21, 40, 0.72);
  font: inherit;
}
.station-head,
.station-row {
  display: grid;
  grid-template-columns: 18px 24px 42px minmax(0, 1fr) 72px;
  align-items: center;
  gap: 8px;
}
.station-head {
  padding: 10px 8px;
  color: #b9d7e9;
  border: 1px solid rgba(80, 151, 202, 0.28);
  border-radius: 6px 6px 0 0;
  font-size: 18px;
}
.station-head:last-child {
  border-radius: 6px;
}
.station-head span:first-child {
  grid-column: 3;
  text-align: center;
}
.station-head span:nth-child(2) {
  text-align: center;
}
.station-head span:last-child {
  text-align: center;
}
.station-list {
  max-height: 300px;
  overflow-y: auto;
  scrollbar-width: none;
}
.station-row {
  min-height: 50px;
  margin-top: 0;
  padding: 5px 8px;
  border: 1px solid rgba(80, 151, 202, 0.28);
  border-top: 0;
  background: rgba(4, 30, 54, 0.55);
  cursor: pointer;
}
.station-index {
  color: #b9d7e9;
  text-align: center;
}
.station-row:last-child {
  border-radius: 0 0 6px 6px;
}
.station-row:hover:not(.selected) {
  background: rgba(28, 75, 112, 0.2);
}
.station-row.selected {
  background: rgba(28, 75, 112, 0.3);
}
.station-row.dragging {
  border: 1px dashed rgba(64, 209, 255, 0.65);
  background: rgba(4, 30, 54, 0.3);
}
.station-row.dragging > * {
  opacity: 0.25;
}
.station-row.station-drag-preview {
  position: fixed;
  z-index: 10000;
  box-sizing: border-box;
  margin: 0;
  color: #e7f4ff;
  border: 1px solid #40d1ff;
  border-radius: 6px;
  background: rgba(12, 51, 83, 0.97);
  box-shadow: 0 12px 28px rgba(0, 8, 25, 0.5);
  font-size: 18px;
  pointer-events: none;
}
.station-row.drop-before {
  box-shadow: inset 0 3px #40d1ff;
}
.station-row.drop-after {
  box-shadow: inset 0 -3px #40d1ff;
}
.station-row button {
  min-width: 0;
  padding: 4px;
  border: 0;
  background: none;
}
.station-row button:hover:not(:disabled) {
  border-color: transparent;
  background: transparent;
}
.station-row .drag-handle {
  color: #a9cde4;
  cursor: grab;
  font-size: 23px;
  line-height: 1;
  touch-action: none;
  user-select: none;
}
.station-row .drag-handle:active {
  cursor: grabbing;
}
.station-name-wrap {
  position: relative;
  justify-self: center;
  width: calc(6em + 24px);
  max-width: calc(100% - 20px);
  height: 36px;
}
.station-row .station-name {
  width: 100%;
  height: 100%;
  padding: 4px 10px;
  color: transparent;
  caret-color: #fff;
  border: 1px solid rgba(103, 166, 211, 0.4);
  border-radius: 5px;
  background: rgba(3, 21, 40, 0.72);
  font-size: 20px;
}
.station-row .station-name:focus {
  color: #fff;
}
.station-name-display {
  position: absolute;
  top: 1px;
  right: 10px;
  left: 10px;
  height: 34px;
  color: #fff;
  font-size: 20px;
  line-height: 34px;
  pointer-events: none;
}
.station-name:focus + .station-name-display {
  opacity: 0;
}
.station-dot {
  width: 18px;
  height: 18px;
}
.station-actions {
  display: flex;
  justify-content: flex-end;
  gap: 2px;
}
.station-actions button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  color: #a9dbff;
}
.station-actions button:last-child {
  color: #ff9daa;
}
.station-actions svg {
  width: 19px;
  height: 19px;
}
.station-detail {
  margin: 14px 18px 0;
  padding: 16px;
}
.roaming-feedback {
  padding: 0 18px 18px;
}
.station-detail .block-heading {
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(96, 160, 209, 0.25);
}
.point-snapshot,
.point-times {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.point-snapshot {
  margin-bottom: 14px;
}
.point-snapshot__item {
  min-width: 0;
  padding: 9px;
  border: 1px solid rgba(82, 152, 194, 0.3);
  background: rgba(23, 65, 98, 0.48);
}
.point-snapshot__item--wide {
  grid-column: 1 / -1;
}
.point-snapshot__item span,
.point-snapshot__item strong {
  display: block;
  overflow-wrap: anywhere;
}
.point-snapshot__item span {
  color: #93b9cf;
  font-size: 18px;
}
.point-snapshot__item strong {
  color: #e5f6ff;
  font-size: 18px;
}
.popup-snapshot + .popup-snapshot {
  margin-top: 4px;
}
.capture-action {
  width: 100%;
  margin: 8px 0;
}
.roaming-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex: none;
  padding: 14px 18px;
  border-top: 1px solid rgba(82, 170, 231, 0.32);
}
.roaming-footer button {
  min-width: 95px;
}
.roaming-footer .primary {
  transition:
    filter 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}
.roaming-footer .primary:hover:not(:disabled) {
  border-color: #58c9f0;
  background: linear-gradient(180deg, #0b8bd0, #075da8);
  box-shadow:
    inset 0 1px rgba(255, 255, 255, 0.3),
    0 0 14px rgba(0, 145, 225, 0.32);
  filter: brightness(1.08);
}
details {
  margin-top: 14px;
  color: #9abbd1;
}
summary {
  cursor: pointer;
}
textarea {
  display: block;
  height: 120px;
  resize: vertical;
  scrollbar-width: none;
}
textarea::-webkit-scrollbar {
  display: none;
}
.result-box {
  position: relative;
  margin-top: 14px;
}
.result-scrollbar {
  position: absolute;
  top: 1px;
  right: 3px;
  bottom: 1px;
  width: 2px;
  pointer-events: none;
  background: rgba(3, 19, 35, 0.5);
}
.result-scrollbar span {
  display: block;
  width: 100%;
  border-radius: 4px;
  background: rgba(64, 111, 146, 0.72);
}
[role='alert'] {
  color: #ffb8b8;
  overflow-wrap: anywhere;
}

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
.roaming-capture :is(h3, p, fieldset) {
  margin: 0;
}
.roaming-capture *,
.roaming-playback * {
  box-sizing: border-box;
}
</style>
