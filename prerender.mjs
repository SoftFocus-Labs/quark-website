import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const dist = resolve('dist')
const template = readFileSync(resolve(dist, 'index.html'), 'utf-8')
const { render } = await import(pathToFileURL(resolve(dist, 'server/entry-server.js')).href)
const appHtml = render()
const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

writeFileSync(resolve(dist, 'index.html'), html)
rmSync(resolve(dist, 'server'), { recursive: true, force: true })
console.log('Prerendered dist/index.html')
