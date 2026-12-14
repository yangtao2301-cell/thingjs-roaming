import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const cwd = mkdtempSync(join(tmpdir(), 'roaming-consumer-'))
const run = (...args) => execFileSync(process.execPath, args, { cwd, encoding: 'utf8' })
const read = (path) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n')
try {
  const npm = process.env.npm_execpath
  const [{ filename }] = JSON.parse(
    execFileSync(process.execPath, [npm, 'pack', '--json', '--pack-destination', cwd], { encoding: 'utf8' }),
  )
  writeFileSync(
    join(cwd, 'package.json'),
    JSON.stringify({ private: true, type: 'module', scripts: { roaming: 'thingjs-roaming' } }),
  )
  run(npm, 'install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', './' + filename)
  run(npm, 'run', 'roaming', '--', 'init')
  run(npm, 'run', 'roaming', '--', 'status')
  const pkg = join(cwd, 'node_modules/thingjs-roaming')
  const audit = '.agents/skills/thingjs-roaming-audit'
  for (const skill of ['integration', 'audit']) {
    const dir = '.agents/skills/thingjs-roaming-' + skill
    for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile() || entry.name.startsWith('.')) continue
      const path = join(entry.parentPath, entry.name)
      assert.equal(read(join(cwd, path)), read(path), path)
    }
  }
  assert.equal(read(join(pkg, 'src/index.d.ts')), read(join(cwd, audit, 'references/index.d.ts')))
  writeFileSync(
    join(cwd, 'scene.ts'),
    [
      "import { Roaming } from 'thingjs-roaming'",
      "import 'thingjs-roaming/style.css'",
      'export async function mount(app: unknown) {',
      '  // @ts-expect-error Missing business callbacks',
      '  new Roaming({ app })',
      '  const instance = new Roaming({ app, capture: {',
      '    theme: { capture: () => ({ id: 1 }), restore() {} },',
      '    popups: { capture: () => [], close() {}, types: {} },',
      '  } })',
      '  await instance.ready',
      '  return () => instance.destroy()',
      '}',
    ].join('\n'),
  )
  run(
    join(process.cwd(), 'node_modules/typescript/bin/tsc'),
    '--strict',
    '--noEmit',
    '--module',
    'NodeNext',
    'scene.ts',
  )
  run(
    '--input-type=module',
    '-e',
    "import { Roaming } from 'thingjs-roaming'; import { accessSync } from 'node:fs'; accessSync(new URL(import.meta.resolve('thingjs-roaming/style.css'))); if(typeof Roaming !== 'function') throw Error('Roaming')",
  )
  const report = JSON.parse(run(join(audit, 'scripts/scan.mjs'), '.'))
  const scene = report.candidates.find((item) => item.file === 'scene.ts')
  assert.ok(scene?.hits.instance && scene.hits.lifecycle)
  assert.ok(!report.candidates.some((item) => item.file.startsWith('.agents')))
  console.log('离线安装、导出、类型、双技能与业务扫描通过')
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
