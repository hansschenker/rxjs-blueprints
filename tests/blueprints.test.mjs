import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('../', import.meta.url))
const names = ["00-source-sink-duality.svg","01-description.svg","02-private-execution.svg","03-shared-execution.svg","04-private-stop-execution.svg","05-shared-stop-execution.svg"]
const read = path => readFileSync(resolve(root, path), 'utf8')

test('all six canonical SVGs exist', () => {
  assert.deepEqual(readdirSync(resolve(root, 'blueprints')).filter(n => n.endsWith('.svg')).sort(), [...names].sort())
  for (const file of names) {
    const svg = read('blueprints/' + file).trim()
    assert.match(svg, /^<svg\b/)
    assert.match(svg, /<\/svg>$/)
  }
})

test('the gallery references every blueprint', () => {
  const gallery = read('docs/index.md')
  for (const file of names) assert.ok(gallery.includes('file="' + file + '"'), file)
})

test('the site has the required project base', () => {
  assert.match(read('docs/.vitepress/config.mts'), /base:\s*['"]\/rxjs-blueprints\/['"]/)
})

test('explicit private cancellation does not contain downstream signal labels', () => {
  const svg = read('blueprints/04-private-stop-execution.svg')
  assert.ok(svg.includes('us — unsubscribe'))
  assert.ok(!svg.includes('n/e/c'))
})
