import { createApp } from 'vue'
import { createCapture } from './capture'
import Panel from './Roaming.vue'
import type { Options, RoamingAPI as API } from './types'
export type * from './types'
export interface Roaming extends API {}
export class Roaming {
  constructor(options: Options) {
    const fields = createCapture(options.app, options.capture)
    const view = createApp(Panel, { options, fields })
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
    ] satisfies (keyof API)[]) {
      Object.defineProperty(this, key, { value: Reflect.get(api, key) })
    }
    this.destroy = () => view.unmount()
  }
}
