import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

test('Next.js pre-renders portfolio content and exports interactive client assets', () => {
  const html = readFileSync('out/index.html','utf8')
  assert.match(html, /Albert Manoj/)
  assert.match(html, /Bangalore, India/)
  // Verify visible HTML rather than only the embedded React Server Component payload.
  assert.match(html, /<h1[^>]*>Complex data\./)
  assert.match(html, /<h3[^>]*>Configuration-driven network monitoring/)
  assert.match(html, /<button[^>]*>React<\/button>/)
  assert.match(html, /Live JSON payload/)
  assert.match(html, /Search skills/)
  assert.ok(existsSync('out/.nojekyll'))
  for (const src of [...html.matchAll(/(?:src|href)="(\/_next\/[^"#?]+)"/g)].map(m=>m[1])) {
    assert.ok(existsSync('out'+src), 'Missing client asset '+src)
  }
  assert.ok(existsSync('out/graphics/project-1.svg'))
  assert.ok(existsSync('out/404.html'))
})
