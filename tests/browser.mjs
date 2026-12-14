import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { build, createServer, preview } from 'vite'
import vue from '@vitejs/plugin-vue'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const production = process.argv.includes('--production')
const outDir = mkdtempSync(join(tmpdir(), 'roaming-build-'))
const config = {
  root: 'tests/host',
  configFile: false,
  plugins: [vue()],
  logLevel: 'error',
  optimizeDeps: { include: ['vue', 'thingjs-roaming > @element-plus/icons-vue'] },
  build: { outDir, emptyOutDir: false },
  server: { host: '127.0.0.1', port: 0, open: false },
  preview: { host: '127.0.0.1', port: 0, open: false },
}
const browser = await chromium.launch({ channel: 'chrome', headless: true })
let server
try {
  if (production) {
    await build(config)
    server = await preview(config)
  } else {
    server = await createServer(config)
    await server.listen()
  }
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  page.setDefaultTimeout(3500)
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e)
    console.error(e)
  })
  await page.goto(server.resolvedUrls.local[0])
  await page.waitForFunction(() => !!window.Roaming)
  await page.evaluate(async () => {
    let rows = []
    window.log = []
    const campus = { id: '1', type: 'Campus', name: '园区' }
    const options = {
      app: {
        level: { current: campus },
        query: () => [campus],
        camera: { position: [1, 2, 3], target: [0, 0, 0], stopFlying() {} },
      },
      coreIns: {
        Api: {
          getTwinsObjectData: () => ({ 'R[]': rows }),
          request: {
            request: ({ data }) => {
              rows = [{ uuid: 'id', ...data.R }]
            },
          },
        },
      },
      storage: { enabled: true, tag: 'R', sceneCode: 's', businessKey: 'k' },
      ui: { entry: { container: '#tools' } },
      capture: {
        theme: { capture: () => ({ id: 'overview', name: '总览' }), restore() {} },
        popups: { capture: () => [], close() {}, types: {} },
      },
      playback: { transitionMs: 0, stayMs: 400 },
      events: {
        onPause: () => log.push('pause'),
        onResume: () => log.push('resume'),
        onComplete: () => log.push('complete'),
        onStop: () => log.push('stop'),
      },
    }
    window.create = (legacy = false) => {
      const storage = { ...options.storage }
      if (legacy) delete storage.enabled
      return new Roaming({ ...options, storage })
    }
    const local = new Roaming({ app: options.app, capture: options.capture })
    await local.ready
    local.open()
    window.localRoaming = local
  })
  await page.locator('.roaming-entry img').evaluate((img) => img.decode())
  assert.equal(await page.locator('.roaming-entry').evaluate((el) => getComputedStyle(el).width), '70px')
  const newPoint = page.getByRole('button', { name: /新增站点/ }).first()
  await newPoint.click()
  assert.equal(await page.locator('.station-row').count(), 2)
  await page.locator('.station-name').last().fill('临时点位')
  const handle = await page.locator('.drag-handle').last().boundingBox()
  const firstRow = await page.locator('.station-row').first().boundingBox()
  await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2)
  await page.mouse.down()
  await page.mouse.move(firstRow.x + 20, firstRow.y + 3, { steps: 6 })
  await page.mouse.up()
  assert.equal(await page.locator('.station-name').first().inputValue(), '临时点位')
  assert.equal(await page.locator('.station-drag-preview').count(), 0)
  await page.getByRole('button', { name: '删除临时点位' }).click()
  await page.locator('.station-row').first().click()
  await page.getByRole('button', { name: '采集当前状态', exact: true }).click()
  await page.getByRole('button', { name: '保存配置', exact: true }).click()
  await page.getByText('已保存并发布（仅当前实例有效）').waitFor()
  assert.equal(
    await page.evaluate(async () => {
      await localRoaming.reload()
      const published = localRoaming.getRoutes()[0].published
      localRoaming.destroy()
      return published
    }),
    true,
  )
  await page.evaluate(async () => {
    window.r = create(true)
    await r.ready
  })
  await page.locator('#tools .roaming-entry').click()
  const click = (name) => page.getByRole('button', { name, exact: true }).click()
  await click('采集当前状态')
  await click('保存配置')
  await page.getByText('已保存并发布', { exact: true }).waitFor()
  assert.equal(await page.evaluate(() => r.getRoutes()[0].published), true)
  await page.evaluate(() => r.setStyle('editor', { left: '20px' }))
  assert.equal((await page.locator('.roaming-capture').boundingBox()).x, 20)
  await click('播放路线')
  await click('暂停播放')
  await click('继续播放')
  await click('停止播放')
  await page.locator('.roaming-capture').waitFor()
  await page.evaluate(async () => {
    r.close()
    await r.reload()
    await r.play('default')
    r.destroy()
  })
  assert.deepEqual(await page.evaluate(() => log), ['pause', 'resume', 'stop', 'complete'])
  assert.equal(await page.locator('.roaming-entry,.roaming-capture,.roaming-playback').count(), 0)
  assert.equal(
    await page.evaluate(async () => {
      const next = create()
      await next.ready
      const published = next.getRoutes()[0].published
      next.destroy()
      return published
    }),
    true,
  )
  assert.equal(await page.locator('.roaming-entry').count(), 0)
  assert.deepEqual(errors, [])
  console.log(production ? 'Production UI passed' : 'Development UI passed')
} finally {
  await browser.close()
  await server?.close()
  rmSync(outDir, { recursive: true, force: true })
}
