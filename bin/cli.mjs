#!/usr/bin/env node
import { createHash } from 'node:crypto'
import { lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

const skills = {
  'thingjs-roaming-integration': ['SKILL.md'],
  'thingjs-roaming-audit': [
    'SKILL.md',
    'agents/openai.yaml',
    'references/checks.md',
    'references/index.d.ts',
    'scripts/scan.mjs',
  ],
}
const usage = `用法: thingjs-roaming <init|status|update> [--global] [--force]
  init      安装接入与审查技能到当前目录的 .agents/skills
  status    检查是否与当前依赖一致
  update    同步当前依赖中的技能
  --global  改为安装到用户主目录
  --force   仅用于 update，覆盖本地修改`

function readLocal(path) {
  const stat = lstatSync(path, { throwIfNoEntry: false })
  if (!stat) return null
  if (!stat.isFile()) throw new Error('目标不是普通文件: ' + path)
  return readFileSync(path, 'utf8')
}

function digest(content) {
  return createHash('sha256').update(content.replace(/\r\n/g, '\n')).digest('hex')
}

function main([command, ...flags]) {
  if (!command || command === '--help' || command === '-h') return console.log(usage)
  const force = flags.includes('--force')
  if (
    !['init', 'status', 'update'].includes(command) ||
    flags.some((flag) => !['--global', '--force'].includes(flag)) ||
    (force && command !== 'update')
  )
    throw new Error(usage)

  const global = flags.includes('--global')
  const root = global ? homedir() : process.cwd()
  const update = 'thingjs-roaming update' + (global ? ' --global' : '')
  const writes = []
  const conflicts = []
  for (const [name, files] of Object.entries(skills)) {
    const folder = '.agents/skills/' + name
    const dir = join(root, folder)
    const stamp = join(dir, '.thingjs-roaming.sha256')
    const raw = readLocal(stamp)?.trim()
    let previous = {}
    if (raw && /^[a-f0-9]{64}$/.test(raw)) previous['SKILL.md'] = raw
    else if (raw) {
      try {
        previous = JSON.parse(raw) ?? {}
      } catch {
        /* 无有效记录时保护本地内容 */
      }
    }
    const hashes = {}
    for (const file of files) {
      const target = join(dir, file)
      const source = readFileSync(new URL('../' + folder + '/' + file, import.meta.url), 'utf8')
      const local = readLocal(target)
      const current = local === null ? null : digest(local)
      hashes[file] = digest(source)
      if (current === hashes[file]) continue
      const modified = local !== null && current !== previous[file]
      console.log(target, local === null ? '缺失' : modified ? '本地修改或无记录' : '可更新')
      if (local !== null && !force && (modified || command === 'init')) conflicts.push(target)
      writes.push(() => {
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, source, { flag: local === null ? 'wx' : 'w' })
      })
    }
    const manifest = JSON.stringify(hashes, null, 2)
    if (raw?.replace(/\r\n/g, '\n') !== manifest) {
      console.log(name, '校验记录需同步')
      writes.push(() => writeFileSync(stamp, manifest + '\n'))
    }
  }
  if (!writes.length) return console.log('接入与审查技能均与当前组件一致。')
  if (command === 'status') throw new Error('请运行 ' + update)
  if (conflicts.length)
    throw new Error('未写入任何文件。请检查上述差异后运行 ' + update + '，确认覆盖本地修改时加 --force')
  for (const apply of writes) apply()
  console.log('已同步 $thingjs-roaming-integration 和 $thingjs-roaming-audit。')
}

try {
  main(process.argv.slice(2))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
