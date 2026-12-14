import { createApp } from 'vue'
import Panel from './Roaming.vue'
import type { Options, Roaming as API } from './index.d'
export interface Roaming extends API {}
export class Roaming {
  constructor(options: Options) {
    const view = createApp(Panel, { options })
    const api = view.mount(document.createElement('div'))
    for (const key of [
      'ready',
      'open',
      'close',
      'capture',
      'play',
      'pause',
      'resume',
      'stop',
      'reload',
      'getRoutes',
      'setStyle',
    ]) {
      Object.defineProperty(this, key, { value: Reflect.get(api, key) })
    }
    this.destroy = () => view.unmount()
  }
}
