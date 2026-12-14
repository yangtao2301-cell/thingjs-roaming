import type { Options, Snapshot, Step, Source } from './types'
type PopupSource = Exclude<Options['capture']['popups'], false | { enabled: false }>
function readLevel(app: Options['app']) {
  let level = app.level.current
  while (level && !['Campus', 'Building', 'Floor'].includes(level.type)) level = level.parent
  if (!level) return null
  return {
    type: level.type,
    id: String(level.id),
    name: level.name,
    parentId: level.parent ? String(level.parent.id) : null,
  }
}
function validVector(value: unknown) {
  return Array.isArray(value) && value.length === 3 && [0, 1, 2].every((i) => Number.isFinite(value[i]))
}

export function createCapture(app: Options['app'], options: Partial<Options['capture']> = {}) {
  const camera = options.camera !== false
  const level =
    typeof options.level === 'object' && options.level?.enabled === false
      ? false
      : options.level === undefined
        ? true
        : options.level
  const theme = (options.theme && options.theme.enabled === false ? false : options.theme) as Source | false
  const popups = (options.popups && options.popups.enabled === false ? false : options.popups) as
    PopupSource | false
  const missing: string[] = []
  function requireMethods(key: string, source: Record<string, unknown> | undefined, methods: string[]) {
    for (const method of methods) {
      if (typeof source?.[method] !== 'function') missing.push('capture.' + key + '.' + method)
    }
  }
  if (theme !== false) requireMethods('theme', theme, ['capture', 'restore'])
  if (level !== true && level !== false) requireMethods('level', level, ['capture', 'restore'])
  if (popups !== false) {
    requireMethods('popups', popups, ['capture', 'close'])
    if (!popups?.types || typeof popups.types !== 'object' || Array.isArray(popups.types)) {
      missing.push('capture.popups.types')
    } else {
      for (const [type, handler] of Object.entries(popups.types)) {
        requireMethods('popups.types.' + type, handler, ['open'])
      }
    }
  }
  if (missing.length) throw new TypeError('漫游采集配置缺失或无效：' + missing.join('、'))
  const custom = Object.entries(options.custom || {}).filter(([, item]) => item.enabled !== false)
  async function capture(): Promise<Snapshot> {
    const state: Snapshot = {}
    if (theme) state.theme = await theme.capture()
    if (level) state.level = level === true ? readLevel(app) : await level.capture()
    if (camera) state.camera = { position: [...app.camera.position], target: [...app.camera.target] }
    if (popups) state.popups = await popups.capture()
    if (custom.length) {
      state.custom = {}
      for (const [key, item] of custom) state.custom[key] = await item.capture()
    }
    return JSON.parse(JSON.stringify(state))
  }
  function complete(step: Snapshot) {
    return (
      (!theme || step.theme != null) &&
      (!level || step.level != null) &&
      (!camera || (validVector(step.camera?.position) && validVector(step.camera?.target))) &&
      (!popups || Array.isArray(step.popups)) &&
      custom.every(([key]) => Object.hasOwn(step.custom || {}, key))
    )
  }
  function canPublish({ steps }: { steps: Step[] }) {
    return (
      steps.length > 0 &&
      steps.every(
        (step) =>
          complete(step) && [step.transitionMs, step.stayMs].every((ms) => Number.isFinite(ms) && ms >= 0),
      )
    )
  }
  return { capture, complete, canPublish, camera, level, theme, popups, custom }
}
