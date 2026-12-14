type Async<T> = T | Promise<T>
type Params = Record<string, any>
type Container = string | HTMLElement
export type Region = 'entry' | 'player' | 'editor'
export type Style = import('vue').CSSProperties
export type Source<T = any> = {
  enabled?: boolean
  name?: string
  capture(): Async<T>
  restore(value: T, signal: AbortSignal): Async<void>
}
export interface Popup {
  type: string
  params: Params
}
export interface Snapshot {
  camera?: { position: number[]; target: number[] }
  level?: any
  theme?: any
  popups?: Popup[]
  custom?: Params
}
export interface Step extends Snapshot {
  id: string
  groupId: string
  name: string
  transitionMs: number
  stayMs: number
}
export interface Route {
  id: string
  name: string
  published: boolean
}
export interface Options {
  app: any
  coreIns?: any
  storage?: {
    /** 省略时兼容旧版场景与业务标识配置，显式 false 始终使用内存。 */
    enabled?: boolean
    tag?: string
    dataField?: string
    sceneCode?: string
    businessKey?: string
  }
  debug?: boolean
  playback?: { transitionMs?: number; stayMs?: number; loop?: boolean; lockCamera?: boolean }
  ui?: { container?: Container; editable?: boolean; entry?: { visible?: boolean } } & Partial<
    Record<Region, { container?: Container; style?: Style }>
  >
  capture: {
    camera?: boolean
    level?: boolean | Source
    theme: false | { enabled: false } | Source
    custom?: Record<string, Source>
    popups:
      | false
      | { enabled: false }
      | {
          enabled?: boolean
          capture(): Async<Popup[]>
          close(signal: AbortSignal): Async<void>
          types: Record<
            string,
            {
              name?: string
              request?(params: Params, signal: AbortSignal): Async<any>
              open(data: any, params: Params, signal: AbortSignal): Async<void>
            }
          >
        }
  }
  events?: {
    onReady?(): void
    onEditorChange?(open: boolean): void
    onPlay?(route: { id: string; name: string; steps: Step[] }): void
    onPause?(): void
    onResume?(): void
    onStepChange?(step: Step, index: number): void
    onStop?(): void
    onComplete?(): void
    onSave?(routes: Route[]): void
    onError?(error: Error): void
  }
}
export interface RoamingAPI {
  readonly ready: Promise<void>
  open(): void
  close(): void
  capture(): Promise<Snapshot>
  play(routeId: string): Promise<void>
  pause(): void
  resume(): void
  stop(): void
  reload(): Promise<void>
  getRoutes(): Route[]
  setStyle(key: Region, style: Style): void
  destroy(): void
}

export interface Group {
  id: string
  name: string
}
export interface Draft {
  name: string
  groups: Group[]
  steps: Step[]
}
export interface RouteRecord {
  group: Group
  steps: Step[]
  published: Step[] | null
  uuid?: string
  order?: number
  needsFormat?: boolean
  updatedAt?: string
  schemaVersion?: number
}
export interface Saved {
  draft: Draft
  records: RouteRecord[]
}
export type PlayRoute = Group & { steps: Step[] }
