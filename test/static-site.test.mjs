import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import test from 'node:test'

const output = new URL('../dist/', import.meta.url)

test('pre-renders the homepage and its links without JavaScript', async () => {
  const html = await readFile(new URL('index.html', output), 'utf8')
  assert.match(html, /<html[^>]*lang="en"/)
  assert.match(html, /<title>Ben Hutton<\/title>/)
  assert.match(html, /<h1[^>]*>Ben Hutton<\/h1>/)
  for (const href of [
    'https://twitter.com/relequestual',
    'https://json-schema.org',
    'https://jsonschema.dev',
    'https://www.buymeacoffee.com/relequestual',
    'https://github.com/relequestual',
    'https://www.linkedin.com/in/benhuttonuk/',
    'https://speakerdeck.com/relequestual',
    'https://opencollective.com/json-schema',
  ]) {
    assert.ok(html.includes(`href="${href}"`), `missing link to ${href}`)
  }

  const bundledAssets = [...html.matchAll(/(?:href|src)="(\/_nuxt\/[^"]+)"/g)]
    .map(([, url]) => url)
  assert.ok(bundledAssets.some(url => url.endsWith('.css')), 'missing generated stylesheet')
  for (const asset of bundledAssets) {
    assert.ok((await stat(new URL(join('.', asset.slice(1)), output))).size > 0, asset)
  }
})

test('copies pre-sized photos and favicons into the Cloudflare output', async () => {
  for (const file of [
    'images/headshot-150.webp',
    'images/headshot-300.webp',
    'images/night-sky-960.webp',
    'images/night-sky-1920.webp',
    'favicon.ico',
    'favicon-16x16.png',
    'favicon-32x32.png',
    'apple-touch-icon.png',
  ]) {
    assert.ok((await stat(new URL(file, output))).size > 0, file)
  }
})
