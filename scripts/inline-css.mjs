// Post-build: inline the compiled CSS into index.html and remove the stylesheet
// link so the page has zero render-blocking requests.
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const htmlPath = join(dist, 'index.html')
const assetsDir = join(dist, 'assets')

let html = readFileSync(htmlPath, 'utf8')
let inlined = 0

html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]*\.css)"[^>]*\/?>/g, (match, href) => {
  const file = href.split('/').pop()
  const css = readFileSync(join(assetsDir, file), 'utf8')
  rmSync(join(assetsDir, file))
  inlined++
  return `<style>${css}</style>`
})

writeFileSync(htmlPath, html)
console.log(`[inline-css] inlined ${inlined} stylesheet(s) into index.html`)
