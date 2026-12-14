import test from 'node:test'
import assert from 'node:assert/strict'
import { createCapture } from '../src/capture.ts'
import { createPlayer } from '../src/player.ts'
import { createStorage, createDraft } from '../src/storage.ts'
const camera = { position: [1, 2, 3], target: [0, 0, 0] }
const step = { id: '1', groupId: 'default', name: '<A&B>', transitionMs: 0, stayMs: 0, camera }
function app() {
  return { camera: { ...structuredClone(camera), control: { enable: true }, stopFlying() {} } }
}
test('默认要求主题和弹窗，完整点位包含层级和相机双向量', async () => {
  const a = app()
  a.level = { current: { type: 'Campus', id: 1 } }
  const theme = { capture: () => 'overview', restore() {} }
  const popups = { capture: () => [], close() {}, types: {} }
  assert.throws(() => createCapture(a), /capture.theme.*capture.popups/)
  assert.throws(() => createCapture(a, { theme }), /capture.popups/)
  assert.throws(() => createCapture(a, { popups }), /capture.theme/)
  const fields = createCapture(a, { theme, popups })
  const state = await fields.capture()
  assert.deepEqual(state, {
    theme: 'overview',
    level: { type: 'Campus', id: '1', parentId: null },
    camera,
    popups: [],
  })
  assert.ok(fields.complete(state))
  for (const key of ['position', 'target']) {
    assert.ok(!fields.complete({ ...state, camera: { ...camera, [key]: undefined } }))
  }
})
test('相机独立采集，快照与场景隔离', async () => {
  const a = app(),
    fields = createCapture(a, { level: false, theme: { enabled: false }, popups: false })
  const state = await fields.capture()
  a.camera.position[0] = 9
  assert.deepEqual(state, { camera })
  assert.ok(fields.canPublish({ steps: [step] }))
  assert.ok(!fields.canPublish({ steps: [{ ...step, stayMs: null }] }))
})
test('层级与异步扩展、弹窗预取、失败跳过和到达顺序', async () => {
  const a = app(),
    log = []
  a.camera.flyTo = () => log.push('fly')
  a.level = {
    current: { id: 'f', type: 'Floor', parent: { id: 'b' } },
    change(x) {
      log.push(x.id)
      this.current = x
    },
  }
  a.query = (id) => [{ id: id.slice(1) }]
  const fields = createCapture(a, {
    theme: { capture: () => 1, restore: () => log.push('theme') },
    custom: { layers: { capture: async () => false, restore: (x) => log.push(x) } },
    popups: {
      capture: () => ['ok', 'bad', 'local'].map((type) => ({ type, params: { id: 3 } })),
      close: () => log.push('close'),
      types: {
        ok: {
          request: async (p) => {
            log.push('request')
            return p.id
          },
          open: (x) => log.push(x),
        },
        bad: {
          request: async () => {
            throw Error()
          },
          open: () => log.push('bad'),
        },
        local: { open: (_, p) => log.push(p.id + 1) },
      },
    },
  })
  const player = createPlayer(a, fields, () => {})
  await player.play({ steps: [{ ...step, ...(await fields.capture()), transitionMs: 1 }] })
  assert.deepEqual(log, ['close', 'theme', 'b', 'f', false, 'request', 'fly', 3, 4])
})
test('暂停继续及停止，迟到的接口不打开弹窗，恢复相机控制', async () => {
  const a = app(),
    pending = Promise.withResolvers(),
    started = Promise.withResolvers()
  let opened = false
  const fields = createCapture(a, {
    level: false,
    theme: false,
    popups: {
      capture: () => [],
      close() {},
      types: {
        p: {
          request() {
            started.resolve()
            return pending.promise
          },
          open() {
            opened = true
          },
        },
      },
    },
  })
  const player = createPlayer(a, fields, () => {}, undefined, { lockCamera: true })
  const task = player.play({ steps: [{ ...step, popups: [{ type: 'p', params: {} }] }] })
  await started.promise
  assert.equal(a.camera.control.enable, false)
  player.pause()
  player.resume()
  player.stop()
  await task
  pending.resolve()
  await Promise.resolve()
  assert.equal(opened, false)
  assert.equal(a.camera.control.enable, true)
})
test('JRM 新增、富文本转义、更新草稿保留发布、删除和旧版读取', async () => {
  let rows = []
  const core = {
    Api: {
      getTwinsObjectData: () => ({ 'R[]': rows }),
      request: {
        request({ url, data }) {
          if (url.endsWith('delete')) {
            assert.equal(data.uuid, 'u')
            rows = []
          } else rows = [{ uuid: 'u', ...data.R }]
        },
      },
    },
  }
  const db = createStorage(
    core,
    { tag: 'R', sceneCode: 'S', businessKey: 'K', dataField: 'D' },
    createCapture(app(), { level: false, theme: false, popups: false }).canPublish,
  )
  const draft = createDraft()
  draft.steps = [step]
  const first = await db.saveRoaming(draft, await db.loadRoaming())
  assert.equal(rows[0].UniqueCode, 'S|K|default')
  assert.equal(rows[0].D.match(/<h3>/g).length, 3)
  assert.match(rows[0].D, /&lt;A&amp;B&gt;/)
  draft.steps = []
  const next = await db.saveRoaming(draft, first)
  assert.deepEqual(next.records[0].published, [step])
  draft.groups = []
  await db.saveRoaming(draft, next)
  assert.equal(rows.length, 0)
  rows = [
    {
      UniqueCode: 'S|K|default',
      D: JSON.stringify({
        schemaVersion: 3,
        group: { id: 'default' },
        steps: [{ popups: [{ type: 'gate', objectId: 'a' }] }],
      }),
    },
  ]
  assert.deepEqual((await db.loadRoaming()).draft.steps[0].popups, [
    { type: 'gate', params: { objectId: 'a' } },
  ])
})

test('默认存储隔离实例，未完成的草稿保留上次发布内容', async () => {
  const canPublish = ({ steps }) => steps.length > 0
  const db = createStorage(undefined, undefined, canPublish)
  const { draft } = await db.loadRoaming()
  draft.steps.push(step)
  await db.saveRoaming(draft)
  draft.steps = []
  assert.deepEqual((await db.loadRoaming()).draft.steps, [step])
  const saved = await db.saveRoaming(draft)
  assert.deepEqual(saved.records[0].published, [step])
  assert.deepEqual(saved.draft.steps, [])
  for (const storage of [{}, { enabled: false }]) {
    const other = createStorage({}, storage, canPublish)
    assert.deepEqual((await other.loadRoaming()).records, [])
  }
})

test('底座开关优先于旧配置，缺失参数不可静默回退', async () => {
  const keys = { sceneCode: 'S', businessKey: 'K' }
  let reads = 0
  const core = {
    Api: {
      getTwinsObjectData() {
        reads++
        return {}
      },
    },
  }
  for (const enabled of [true, undefined, false]) {
    const db = createStorage(core, { ...keys, enabled })
    assert.equal(db.persistent, enabled !== false)
    await db.loadRoaming()
  }
  assert.equal(reads, 2)
  assert.throws(() => createStorage(null, keys), /coreIns/)
  assert.throws(() => createStorage(core, { sceneCode: 'S' }), /businessKey/)
  assert.throws(() => createStorage(core, { enabled: true }), /sceneCode/)
  assert.throws(() => createStorage(core, { enabled: 'false' }), /boolean|布尔/)
})
