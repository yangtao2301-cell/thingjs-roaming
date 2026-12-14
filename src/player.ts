import type { createCapture } from './capture'
import type { Options, PlayRoute } from './types'

export function createPlayer(
  app: Options['app'],
  fields: ReturnType<typeof createCapture>,
  onStep: (index: number) => void,
  onProgress?: (ms: number) => void,
  playback: Options['playback'] = {},
) {
  const { camera, level, theme, popups, custom } = fields
  let controller: AbortController | null = null
  let paused = false
  let wake: (() => void) | null = null
  let interrupt: (() => void) | null = null
  const wait = (
    ms: number,
    signal: AbortSignal,
    onPause?: () => void,
    reportProgress?: (left: number) => void,
  ) =>
    new Promise<number>((resolve, reject) => {
      signal.throwIfAborted()
      const deadline = performance.now() + ms
      const remainingTime = () => Math.min(ms, Math.max(1, deadline - performance.now()))
      const progressTimer = reportProgress && setInterval(() => reportProgress(remainingTime()), 16)
      function cleanup() {
        clearTimeout(timer)
        clearInterval(progressTimer)
        signal.removeEventListener('abort', abort)
        if (onPause) interrupt = null
      }
      const abort = () => {
        cleanup()
        reject(signal.reason)
      }
      const finish = (remaining: number) => {
        cleanup()
        reportProgress?.(remaining)
        resolve(remaining)
      }
      const timer = setTimeout(() => finish(0), ms)
      signal.addEventListener('abort', abort, { once: true })
      if (onPause) {
        interrupt = () => {
          finish(remainingTime())
          onPause()
        }
      }
    })
  async function waitForResume(signal: AbortSignal) {
    while (paused) {
      signal.throwIfAborted()
      await new Promise<void>((resolve) => {
        wake = resolve
      })
    }
    signal.throwIfAborted()
  }
  async function settle(signal: AbortSignal) {
    const deadline = Date.now() + 30000
    do {
      signal.throwIfAborted()
      await wait(100, signal)
      if (Date.now() > deadline) throw new Error('场景相机切换超时')
    } while (app.camera.isFlying)
  }
  async function play(config: PlayRoute) {
    controller = new AbortController()
    const { signal } = controller
    const previousInput = playback.lockCamera && app.camera.control.enable
    const cancelled = new Promise<never[]>((resolve) =>
      signal.addEventListener('abort', () => resolve([]), { once: true }),
    )
    try {
      if (playback.lockCamera) app.camera.control.enable = false
      do {
        let completedTransitionMs = 0
        onProgress?.(0)
        for (let i = 0; i < config.steps.length; i++) {
          await waitForResume(signal)
          const step = config.steps[i]
          const arrivalMs = completedTransitionMs + (camera ? step.transitionMs : 0)
          onStep(i)
          await waitForResume(signal)
          if (popups) await Promise.race([popups.close(signal), cancelled])
          await waitForResume(signal)
          if (theme) await Promise.race([theme.restore(step.theme, signal), cancelled])
          await waitForResume(signal)
          if (level && level !== true) await Promise.race([level.restore(step.level, signal), cancelled])
          if (level === true) {
            const levelIds =
              step.level.type === 'Floor' ? [step.level.parentId, step.level.id] : [step.level.id]
            for (const levelId of levelIds) {
              await waitForResume(signal)
              const target = app.query(`#${levelId}`)[0]
              if (!target) throw new Error(`未找到场景层级：${levelId}`)
              if (String(app.level.current.id) !== levelId) {
                app.level.change(target)
                const deadline = Date.now() + 30000
                while (String(app.level.current.id) !== levelId) {
                  await wait(100, signal)
                  if (Date.now() > deadline) throw new Error('场景层级切换超时')
                }
              }
              await settle(signal)
            }
            await waitForResume(signal)
          }
          for (const [key, item] of custom) {
            await waitForResume(signal)
            await Promise.race([item.restore(step.custom![key], signal), cancelled])
          }
          await waitForResume(signal)
          const pending =
            popups &&
            Promise.all(
              step.popups!.map(async ({ type, params }) => {
                const popup = popups.types[type]
                try {
                  const data = await popup.request?.(params, signal)
                  return () => popup.open(data, params, signal)
                } catch {
                  return null
                }
              }),
            )
          if (camera) {
            let time = step.transitionMs
            if (time === 0) {
              app.camera.position = [...step.camera!.position]
              app.camera.target = [...step.camera!.target]
            } else {
              while (time > 0) {
                await waitForResume(signal)
                app.camera.flyTo({ position: step.camera!.position, target: step.camera!.target, time })
                time = await wait(
                  time,
                  signal,
                  () => app.camera.stopFlying(),
                  (left) => onProgress?.(arrivalMs - left),
                )
              }
              await settle(signal)
            }
          }
          completedTransitionMs = arrivalMs
          await waitForResume(signal)
          if (pending) {
            for (const open of await Promise.race([pending, cancelled])) {
              await waitForResume(signal)
              if (open) await Promise.race([open(), cancelled])
            }
          }
          await waitForResume(signal)
          let remaining = step.stayMs
          while (remaining > 0) {
            await waitForResume(signal)
            remaining = await wait(remaining, signal, () => {})
          }
        }
        if (playback.loop) await wait(0, signal)
      } while (playback.loop)
      signal.throwIfAborted()
      return true
    } catch (error) {
      if (camera || level) app.camera.stopFlying()
      if (!signal.aborted) {
        controller.abort()
        throw error
      }
    } finally {
      if (playback.lockCamera) app.camera.control.enable = previousInput
      controller = null
      paused = false
      wake = null
    }
  }
  function pause() {
    paused = true
    interrupt?.()
  }
  function resume() {
    paused = false
    wake?.()
    wake = null
  }
  function stop() {
    if (!controller) return
    controller.abort()
    resume()
    if (camera || level) app.camera.stopFlying()
  }
  return { play, pause, resume, stop }
}
