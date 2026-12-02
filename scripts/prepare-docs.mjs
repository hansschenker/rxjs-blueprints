import { mkdir, readdir, copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = resolve(root, 'blueprints')
const target = resolve(root, 'docs/public/blueprints')
await mkdir(target, { recursive: true })
for (const file of await readdir(source)) {
  if (file.endsWith('.svg')) await copyFile(resolve(source, file), resolve(target, file))
}
