function readLevel(app) {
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
function validVector(value) {
  return Array.isArray(value) && value.length === 3 && [0, 1, 2].every((i) => Number.isFinite(value[i]))
}

export function createCapture(app, options = {}) {
  const camera = options.camera !== false
  const level = options.level === undefined ? true : options.level?.enabled !== false && options.level
  const theme = options.theme?.enabled === false ? false : options.theme
  const popups = options.popups?.enabled === false ? false : options.popups
  const missing = []
  function requireMethods(key, source, methods) {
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
  async function capture() {
    const state = {}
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
  function complete(step) {
    return (
      (!theme || step.theme != null) &&
      (!level || step.level != null) &&
      (!camera || (validVector(step.camera?.position) && validVector(step.camera?.target))) &&
      (!popups || Array.isArray(step.popups)) &&
      custom.every(([key]) => Object.hasOwn(step.custom || {}, key))
    )
  }
  function canPublish({ steps }) {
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
