import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('接入技能支持项目和用户安装，升级时保留本地修改', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'roaming-cli-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  const home = join(cwd, 'home')
  const file = '.agents/skills/thingjs-roaming-integration/SKILL.md'
  const source = join(cwd, 'pkg', file)
  const target = join(cwd, file)
  cpSync(new URL('../bin/cli.mjs', import.meta.url), join(cwd, 'pkg/bin/cli.mjs'))
  cpSync(new URL('../.agents/skills', import.meta.url), join(cwd, 'pkg/.agents/skills'), { recursive: true })
  function run(status, ...args) {
    const result = spawnSync(process.execPath, ['pkg/bin/cli.mjs', ...args], {
      cwd,
      env: { ...process.env, HOME: home, USERPROFILE: home },
      encoding: 'utf8',
    })
    assert.equal(result.status, status, result.stdout + result.stderr)
  }
  run(1, 'status')
  run(0, 'init', '--global')
  assert.deepEqual(readFileSync(join(home, file)), readFileSync(source))
  run(1, 'status')
  run(0, 'init')
  const audit = '.agents/skills/thingjs-roaming-audit/scripts/scan.mjs'
  const script = join(cwd, audit)
  const original = readFileSync(join(cwd, 'pkg', audit))
  assert.deepEqual(readFileSync(script), original)
  assert.deepEqual(readFileSync(join(home, audit)), original)
  writeFileSync(script, 'custom scan')
  const old = readFileSync(target)
  writeFileSync(source, 'next')
  run(1, 'status')
  run(1, 'update')
  assert.deepEqual(readFileSync(target), old)
  assert.equal(readFileSync(script, 'utf8'), 'custom scan')
  run(0, 'update', '--force')
  assert.deepEqual(readFileSync(script), original)
  rmSync(script)
  run(1, 'status')
  run(0, 'init')
  run(0, 'status')
  // 模拟旧 CLI 仅记录 SKILL.md 的哈希，尚未分发审查技能。
  const stamp = join(cwd, '.agents/skills/thingjs-roaming-integration/.thingjs-roaming.sha256')
  const hash = JSON.parse(readFileSync(stamp, 'utf8'))['SKILL.md']
  writeFileSync(stamp, hash + '\n')
  rmSync(join(cwd, '.agents/skills/thingjs-roaming-audit'), { recursive: true })
  writeFileSync(source, 'v2')
  run(1, 'status')
  run(1, 'init')
  run(0, 'update')
  run(0, 'status')
  assert.deepEqual(readFileSync(script), original)
  assert.equal(readFileSync(target, 'utf8'), 'v2')
  writeFileSync(target, 'custom')
  run(1, 'update')
  assert.equal(readFileSync(target, 'utf8'), 'custom')
  run(0, 'update', '--force')
  run(0, 'status')
})
