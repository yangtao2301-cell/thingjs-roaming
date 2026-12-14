import { execFileSync } from 'node:child_process'
import { lstatSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const repository = 'https://github.com/yangtao2301-cell/thingjs-roaming.git'
const branch = 'main'
const source = mkdtempSync(join(tmpdir(), 'thingjs-roaming-'))

function git(...args) {
  return execFileSync('git', args, {
    cwd: source,
    encoding: 'utf8',
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    stdio: ['ignore', 'pipe', 'inherit'],
  }).trim()
}

try {
  git('clone', '--quiet', '--depth', '1', '--branch', branch, repository, '.')
  const commit = git('rev-parse', 'HEAD')
  const pkg = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8'))
  if (pkg.name !== 'thingjs-roaming' || pkg.exports?.['.'] !== './src/index.ts') {
    throw new Error('来源不是预期的漫游源码版本，请检查仓库和分支。')
  }
  for (const path of [
    'src/index.ts',
    'src/types.ts',
    'src/overflow.css',
    'tests/host/package.json',
    'docs/漫游组件接入指南.md',
    '.agents/skills/thingjs-roaming-integration/SKILL.md',
    '.agents/skills/thingjs-roaming-audit/SKILL.md',
    '.agents/skills/thingjs-roaming-audit/references/checks.md',
    '.agents/skills/thingjs-roaming-audit/scripts/scan.mjs',
  ]) {
    if (!lstatSync(join(source, path), { throwIfNoEntry: false })?.isFile()) {
      throw new Error('源码交付缺少文件或文件类型异常，检查 ' + path)
    }
  }
  console.log(JSON.stringify({ repository, branch, commit, source }))
} catch (error) {
  rmSync(source, { recursive: true, force: true })
  console.error(error.message)
  process.exitCode = 1
}
