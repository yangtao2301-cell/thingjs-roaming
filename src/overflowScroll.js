import './overflow.css'

function updateOverflowScroll(element) {
  const distance = element.firstElementChild.scrollWidth - element.clientWidth
  element.style.setProperty('--roaming-overflow-scroll-distance', `${distance}px`)
  element.classList.toggle('roaming-overflow-scroll--active', distance > 0)
}

export const vOverflowScroll = {
  mounted(element) {
    element.classList.add('roaming-overflow-scroll')
    updateOverflowScroll(element)
  },
  updated: updateOverflowScroll,
}
