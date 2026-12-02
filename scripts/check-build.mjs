import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const dist = resolve(root, 'docs/.vitepress/dist')
const pages = [{"slug":"source-sink-duality","file":"00-source-sink-duality.svg"},{"slug":"description","file":"01-description.svg"},{"slug":"private-execution","file":"02-private-execution.svg"},{"slug":"shared-execution","file":"03-shared-execution.svg"},{"slug":"private-stop-execution","file":"04-private-stop-execution.svg"},{"slug":"shared-stop-execution","file":"05-shared-stop-execution.svg"}]
const home = readFileSync(resolve(dist, 'index.html'), 'utf8')
for (const page of pages) {
  const path = 'blueprints/' + page.file
  assert.ok(existsSync(resolve(dist, path)), 'Missing SVG: ' + path)
  assert.equal(
    readFileSync(resolve(dist, path), 'utf8'),
    readFileSync(resolve(root, path), 'utf8'),
    'SVG changed during build: ' + path
  )
  assert.ok(home.includes('/rxjs-blueprints/' + path), 'Incorrect gallery asset base: ' + path)
  const detail = readFileSync(resolve(dist, 'blueprints', page.slug + '.html'), 'utf8')
  assert.ok(detail.includes('/rxjs-blueprints/' + path), 'Incorrect detail asset base: ' + path)
}
for (const page of ['vocabulary.html', 'contributors.html']) assert.ok(existsSync(resolve(dist, page)), page)
console.log('Verified six original SVGs, all teaching pages and project-relative asset URLs.')
