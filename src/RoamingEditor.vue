<script setup lang="ts">
import type { Controller } from './useRoaming'
const props = defineProps<{ model: Controller['editor'] }>()
const {
  store,
  styles,
  draft,
  saved,
  busy,
  current,
  error,
  message,
  result,
  editable,
  selectedPoint,
  selectedId,
  activeGroupId,
  canPlay,
  customPreview,
  fields,
  options,
  complete,
  addGroup,
  selectGroup,
  deleteGroup,
  add,
  deletePoint,
  capture,
  fromUI,
  reload,
  save,
  play,
} = props.model
import PanelTitle from './PanelTitle.vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import diamondBlue from './assets/StatusTable-diamond-blue.png'
import labelPoint from './assets/label-point.svg'
import { vOverflowScroll } from './overflowScroll'
import { ref } from 'vue'
import type { Step } from './types'
import { useDrag } from './useDrag'
import { useScrollbar } from './useScrollbar'
const { startDrag, dropTargetId, dropAfter } = useDrag(draft, () => store.roamingEditorOpen)
const scrollArea = ref<HTMLElement | null>(null)
const {
  height: scrollHeight,
  view: viewHeight,
  thumbTop: thumbTop,
  thumbHeight: thumbHeight,
  update: updateScrollbar,
} = useScrollbar(() => scrollArea.value)
const routeListArea = ref<HTMLElement | null>(null)
const {
  height: routeListHeight,
  view: routeListViewHeight,
  thumbTop: routeListThumbTop,
  thumbHeight: routeListThumbHeight,
  update: updateRouteListScrollbar,
} = useScrollbar(() => routeListArea.value)
const areas = new Map<string, HTMLElement>()
function setStationListArea(id: string, el: unknown) {
  if (el instanceof HTMLElement) areas.set(id, el)
  else areas.delete(id)
}
const {
  height: stationListHeight,
  view: stationListViewHeight,
  thumbTop: stationListThumbTop,
  thumbHeight: stationListThumbHeight,
  update: updateStationListScrollbar,
} = useScrollbar(() => areas.get(activeGroupId.value ?? ''))
const resultArea = ref<HTMLElement | null>(null)
const {
  height: resultHeight,
  view: resultViewHeight,
  thumbTop: resultThumbTop,
  thumbHeight: resultThumbHeight,
  update: updateResultScrollbar,
} = useScrollbar(() => resultArea.value)
function editPoint(event: Event) {
  const input = (event.currentTarget as HTMLElement)
    .closest('.station-row')!
    .querySelector<HTMLInputElement>('.station-name')!
  input.focus()
  input.select()
}
function duration(step: Step, key: 'transitionMs' | 'stayMs', event: Event) {
  const value = (event.target as HTMLInputElement).value
  step[key] = value === '' ? NaN : Number(value)
}
</script>
<template>
  <section :style="styles.editor" v-if="store.roamingEditorOpen" class="roaming-capture">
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
                <span>弹窗</span><strong v-if="!selectedPoint.popups?.length">未打开</strong>
                <div v-for="(popup, index) in selectedPoint.popups" :key="index" class="popup-snapshot">
                  <strong>{{ popup.type }} · {{ JSON.stringify(popup.params) }}</strong>
                </div>
              </div>
              <div class="point-snapshot__item point-snapshot__item--wide" v-if="fields.camera">
                <span>相机位置</span><strong>{{ selectedPoint.camera?.position.join(', ') }}</strong>
              </div>
              <div class="point-snapshot__item point-snapshot__item--wide" v-if="fields.camera">
                <span>观察目标</span><strong>{{ selectedPoint.camera?.target.join(', ') }}</strong>
              </div>
              <div
                v-for="[key, item] in customPreview"
                :key="key"
                class="point-snapshot__item point-snapshot__item--wide"
              >
                <span>{{ item.name || key }}</span
                ><strong>{{ JSON.stringify(selectedPoint.custom?.[key]) }}</strong>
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
        @click="fromUI(() => play(editable ? undefined : (activeGroupId ?? undefined)))"
      >
        播放路线
      </button>
    </footer>
  </section>
</template>
<style scoped src="./buttons.css"></style>
<style scoped src="./editor.css"></style>
