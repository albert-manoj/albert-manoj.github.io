import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { JSDOM } from 'jsdom'
const file = readdirSync('dist/assets').find(x=>x.endsWith('.js'))
const script = readFileSync('dist/assets/'+file,'utf8')
const html = readFileSync('dist/index.html','utf8')
const tick = () => new Promise(resolve=>setTimeout(resolve, 30))
test('production React bundle renders and handles filters, forms, timeline and skill search', async () => {
  const dom = new JSDOM(html,{url:'https://albert-manoj.github.io/',runScripts:'outside-only',pretendToBeVisual:true})
  const { window: w } = dom
  w.matchMedia = () => ({matches:false})
  w.HTMLElement.prototype.scrollIntoView = () => {}
  w.eval(script)
  await tick()
  const d = w.document
  const $ = sel => d.querySelector(sel)
  const buttons = () => [...d.querySelectorAll('button')]
  const button = text => buttons().find(btn=>btn.textContent.trim()===text)
  async function click(text){const b=button(text); assert.ok(b,'Missing control: '+text); b.click();await tick()}
  async function input(selector,value) {const el=$(selector); Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set.call(el,value);el.dispatchEvent(new w.Event('input',{bubbles:true}));await tick()}
  assert.match(d.body.textContent,/Bangalore, India/)
  assert.equal(d.querySelectorAll('.project').length,4)
  await click('React')
  assert.equal(d.querySelectorAll('.project').length,1)
  assert.match($('.project').textContent,/React enterprise workflows/)
  await click('Explore case details +')
  assert.match($('.case-detail').textContent,/Authenticated enterprise workflows/)
  await click('All')
  assert.equal(d.querySelectorAll('.project').length,4)
  await click('Monitor')
  assert.ok($('#demo-device'))
  assert.ok($('#demo-threshold'))
  await click('Validate')
  assert.match($('.demo-foot').textContent,/correct/)
  await input('#demo-device','Sensor-82')
  await input('#demo-threshold','110')
  await click('Validate')
  assert.match($('.demo-foot').textContent,/correct/)
  await input('#demo-threshold','80')
  assert.match($('.schema').textContent,/"threshold": 80/)
  await click('Validate')
  assert.match($('.demo-foot').textContent,/Validation passed/)
  await click('Reset')
  assert.equal($('#demo-threshold').value,'')
  await input('#skill-search','React')
  assert.equal(d.querySelectorAll('.skill-group .tag').length,1)
  assert.equal($('.skill-group .tag').textContent,'React')
  await input('#skill-search','nonexistent')
  assert.ok($('.empty-state'))
  await click('Clear')
  assert.ok(d.querySelectorAll('.skill-group .tag').length>10)
  $('.timeline-button').click();await tick()
  assert.equal($('.timeline-button').getAttribute('aria-expanded'),'true')
  await click('Explore the related project →')
  assert.ok($('#project-inspection .case-detail'))
  dom.window.close()
})
