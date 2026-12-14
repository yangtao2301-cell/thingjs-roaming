import { readdirSync, readFileSync, statSync } from 'node:fs'
import { resolve, relative, join } from 'node:path'

const root = resolve(process.argv[2] || '.')
if (!statSync(root).isDirectory()) throw Error('请指定项目目录')
const ignore = new Set([
  '.agents',
  'node_modules',
  'dist',
  'build',
  'coverage',
  '.git',
  '.next',
  '.nuxt',
  '.output',
  '.cache',
  '.vite',
])
const rules = {
  package: /thingjs-roaming\b/i,
  instance: /\bRoaming\b|new\s+\w*Roaming\w*\s*\(/,
  scene: /\bTHING\b|thingjs|\.camera\b|\.level\b|stopFlying|flyTo/i,
  storage: /coreIns|getTwinsObjectData|sceneCode|businessKey|MAN_YOU_PEI_ZHI|PEIZHISHUJU|\bstorage\s*:/,
  state:
    /\b(capture|restore|popups|transitionMs|stayMs|lockCamera|onStepChange|onEditorChange|AbortSignal)\b/,
  lifecycle:
    /\.ready\b|\.destroy\s*\(|onBeforeUnmount|onUnmounted|beforeDestroy|componentWillUnmount|useEffect|randomUUID/,
}
const report = { root, scanned: 0, ignoredDirectories: [...ignore], skipped: [], candidates: [] }
function scan(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    const file = relative(root, path)
    try {
      if (entry.isSymbolicLink()) {
        report.skipped.push([file, 'link'])
        continue
      }
      if (entry.isDirectory()) {
        if (!ignore.has(entry.name)) scan(path)
        continue
      }
      if (
        !entry.isFile() ||
        !/^(package\.json|.*\.(?:[cm]?[jt]sx?|vue|svelte|astro|html?|s?css|less))$/i.test(entry.name)
      )
        continue
      if (statSync(path).size > 2_000_000) {
        report.skipped.push([file, '>2MB'])
        continue
      }
      const source = readFileSync(path, 'utf8')
      report.scanned++
      const hits = {}
      source.split(/\r?\n/).forEach((line, i) => {
        for (const [key, re] of Object.entries(rules)) {
          if (!re.test(line)) continue
          const group = (hits[key] ??= { count: 0, firstLines: [] })
          if (++group.count <= 8) group.firstLines.push(i + 1)
        }
      })
      if (Object.keys(hits).length) report.candidates.push({ file, hits })
    } catch (e) {
      report.skipped.push([file, e.code || 'read error'])
    }
  }
}
scan(root)
report.candidates.sort((a, b) => Number(!!b.hits.package) - Number(!!a.hits.package))
console.log(JSON.stringify(report))
