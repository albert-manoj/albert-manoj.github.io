import { test } from 'node:test'
import assert from 'node:assert/strict'
import { configurations } from '../components/data.js'
import { validateField } from '../components/validation.js'

const [asset,note] = configurations.inspection
const [device,threshold] = configurations.monitor

test('inspection: required, lengths and characters', () => {
  assert.equal(validateField(asset,' '),'Required field.')
  assert.match(validateField(asset,'A'),/at least 3/)
  assert.match(validateField(asset,'#panel'),/letters/)
  assert.match(validateField(asset,'A'.repeat(25)),/no more than 24/)
  assert.equal(validateField(asset,'Panel A-12'),'')
  assert.match(validateField(note,'Short'),/at least 10/)
  assert.match(validateField(note,'A'.repeat(121)),/no more than 120/)
  assert.equal(validateField(note,'No visible damage'),'')
})
test('monitor: ID format, numeric range and integer values', () => {
  assert.match(validateField(device,'123456'),/Sensor-82/)
  assert.equal(validateField(device,'Sensor-82'),'')
  assert.match(validateField(threshold,'-1'),/at least 0/)
  assert.match(validateField(threshold,'101'),/at most 100/)
  assert.match(validateField(threshold,'75.5'),/whole number/)
  assert.match(validateField(threshold,'word'),/valid number/)
  for (const n of ['0','75','100']) assert.equal(validateField(threshold,n),'')
})
test('optional fields can be blank', () => {
  assert.equal(validateField({ type: 'text', rules: { minLength: 3 } },''),'')
})
