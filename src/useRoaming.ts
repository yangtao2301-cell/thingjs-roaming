import { ref, shallowRef, onUnmounted, watch, computed, reactive } from 'vue'
import { createDraft, createStorage } from './storage'
import { createPlayer } from './player'
import type { Options, Group, RoamingAPI, Region, Style, PlayRoute, Saved, Step } from './types'
import type { createCapture } from './capture'
export type Fields = ReturnType<typeof createCapture>
export function useRoaming(options: Options, fields: Fields) {
  const { app, coreIns, ui = {}, playback = {}, events = {} } = options
  const editable = ui.editable !== false
  const { canPublish, complete } = fields
  const { persistent, loadRoaming, saveRoaming } = createStorage(coreIns, options.storage, canPublish)
  const store = reactive({ roamingEditorOpen: false, roamingPlaying: false })
  const target = (key: Region) => ui[key]?.container ?? ui.container ?? document.body
  const styles = reactive<Partial<Record<Region, Style>>>({})
  function setStyle(key: Region, style: Style) {
    const overrides = {}
    if ('left' in style || 'right' in style)
      Object.assign(overrides, { left: 'auto', right: 'auto', transform: 'none' })
    if ('top' in style || 'bottom' in style) Object.assign(overrides, { top: 'auto', bottom: 'auto' })
    if ('position' in style && ['static', 'relative'].includes(style.position ?? ''))
      Object.assign(overrides, {
        left: 'auto',
        right: 'auto',
        top: 'auto',
        bottom: 'auto',
        transform: 'none',
      })
    styles[key] = { ...styles[key], ...overrides, ...style }
  }
  for (const key of ['editor', 'player', 'entry'] as const) setStyle(key, ui[key]?.style || {})
  const draft = ref(createDraft())
  const saved = ref<Saved | null>(null)
  const busy = ref(false)
  const error = ref('')
  const message = ref('')
  const current = ref(-1)
  const playbackProgress = ref(0)
  const paused = ref(false)
  const result = computed(() =>
    selectedPoint.value && complete(selectedPoint.value) ? JSON.stringify(selectedPoint.value, null, 2) : '',
  )
  const selectedId = ref<string | null>(null)
  const activeGroupId = ref<string | null>('default')
  const playingRoute = shallowRef<PlayRoute | null>(null)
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
    fields.custom.filter(([key]) => Object.hasOwn(selectedPoint.value?.custom || {}, key)),
  )
  function addGroup() {
    const group = { id: crypto.randomUUID(), name: '新路线' }
    draft.value.groups.push(group)
    activeGroupId.value = group.id
    add(group.id)
  }
  function selectGroup(group: Group) {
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
  function deleteGroup(group: Group) {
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
      events.onStepChange?.(playingRoute.value!.steps[i], i)
    },
    (progress) => (playbackProgress.value = progress),
    playback,
  )
  let destroyed = false
  onUnmounted(() => {
    destroyed = true
    player.stop()
  })
  async function run(action: () => Promise<void>) {
    busy.value = true
    error.value = message.value = ''
    try {
      return await action()
    } catch (cause) {
      const failure = cause instanceof Error ? cause : new Error(String(cause))
      error.value = failure.message
      events.onError?.(failure)
      throw cause
    } finally {
      busy.value = false
    }
  }
  function fromUI(action: () => Promise<void>) {
    action().catch(() => {
      /* run 已在面板中显示错误 */
    })
  }
  watch(
    () => store.roamingEditorOpen,
    (open) => {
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
  function add(groupId: string) {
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
  function deletePoint(point: Step) {
    draft.value.steps.splice(draft.value.steps.indexOf(point), 1)
    if (selectedId.value === point.id) selectedId.value = null
  }
  function capture(step: Step) {
    fromUI(() =>
      run(async () => {
        const snapshot = await fields.capture()
        Object.assign(step, snapshot)
      }),
    )
  }
  async function save() {
    await run(async () => {
      draft.value.steps = draft.value.groups.flatMap((group) =>
        draft.value.steps.filter((step) => step.groupId === group.id),
      )
      saved.value = await saveRoaming(draft.value, saved.value!)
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
  async function play(routeId?: string) {
    if (!saved.value) await ready
    if (!saved.value || store.roamingPlaying || destroyed) return
    const record = saved.value.records.find((r) => r.group.id === routeId)
    const route =
      routeId === undefined && editable
        ? { ...activeGroup.value, steps: activeSteps.value }
        : { ...record?.group, steps: record?.published || [] }
    const reopen = store.roamingEditorOpen
    return run(async () => {
      if (!canPublish(route)) throw new Error('路线未发布或点位采集不完整')
      const snapshot: PlayRoute = JSON.parse(JSON.stringify(route))
      playingRoute.value = snapshot
      store.roamingPlaying = true
      store.roamingEditorOpen = false
      let finished
      try {
        const task = player.play(snapshot)
        events.onPlay?.(snapshot)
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
  return {
    target,
    ui,
    styles,
    store,
    editor: {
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
    },
    player: {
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
    },
    api: {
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
    } satisfies Omit<RoamingAPI, 'destroy'>,
  }
}
export type Controller = ReturnType<typeof useRoaming>
