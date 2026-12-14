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
export function createCapture(app, options = {}) {
  const camera = options.camera !== false
  const level = options.level === undefined ? true : options.level?.enabled !== false && options.level
  const theme = options.theme && options.theme.enabled !== false && options.theme
  const popups = options.popups && options.popups.enabled !== false && options.popups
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
      (!camera || step.camera != null) &&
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
