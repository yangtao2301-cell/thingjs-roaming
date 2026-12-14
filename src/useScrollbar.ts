import { computed, ref, onUpdated } from 'vue'
export function useScrollbar(getArea: () => HTMLElement | null | undefined) {
  const top = ref(0),
    height = ref(0),
    view = ref(0)
  const thumbHeight = computed(() => (height.value > view.value ? view.value ** 2 / height.value : 0))
  const thumbTop = computed(() => (height.value > view.value ? (top.value * view.value) / height.value : 0))
  function update() {
    const area = getArea()
    if (!area) return
    top.value = area.scrollTop
    height.value = area.scrollHeight
    view.value = area.clientHeight
  }
  onUpdated(update)
  return { height, view, thumbHeight, thumbTop, update }
}
