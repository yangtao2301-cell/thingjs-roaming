import { ref, onUnmounted, watch, type Ref } from 'vue'
import type { Draft, Step } from './types'
export function useDrag(draft: Ref<Draft>, isOpen: () => boolean) {
  const draggedId = ref<string | null>(null)
  const dropTargetId = ref<string | null>(null)
  const dropAfter = ref(false)

  let dragPointerId: number
  let dragPreview: HTMLElement | null
  let dragSource: HTMLElement | null
  let dragOffsetX: number
  let dragOffsetY: number
  function startDrag(point: Step, event: PointerEvent) {
    event.preventDefault()
    draggedId.value = point.id
    dragPointerId = event.pointerId
    dragSource = (event.currentTarget as HTMLElement).closest<HTMLElement>('.station-row')!
    const rect = dragSource.getBoundingClientRect()
    dragOffsetX = event.clientX - rect.left
    dragOffsetY = event.clientY - rect.top
    dragPreview = dragSource.cloneNode(true) as HTMLElement
    dragPreview.querySelector<HTMLInputElement>('.station-name')!.value =
      dragSource.querySelector<HTMLInputElement>('.station-name')!.value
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
  function dragMove(event: PointerEvent) {
    if (!dragPreview) return
    if (event.pointerId !== dragPointerId) return
    event.preventDefault()
    dragPreview.style.left = `${event.clientX - dragOffsetX}px`
    dragPreview.style.top = `${event.clientY - dragOffsetY}px`
    const element = document.elementFromPoint(event.clientX, event.clientY)
    const row = element && element.closest<HTMLElement>('.station-row')
    dropTargetId.value = row && row.dataset.pointId !== draggedId.value ? (row.dataset.pointId ?? null) : null
    if (row)
      dropAfter.value =
        event.clientY > row.getBoundingClientRect().top + row.getBoundingClientRect().height / 2
  }
  function finishDrag(event: PointerEvent) {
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

  onUnmounted(stopDrag)
  watch(isOpen, (open) => {
    if (!open) stopDrag()
  })
  return { startDrag, dropTargetId, dropAfter }
}
