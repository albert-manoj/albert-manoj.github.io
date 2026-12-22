/** Validate a value using the rules supplied by its field configuration. */
export function validateField(field, raw) {
  const rules = field.rules ?? {}
  const value = String(raw ?? '').trim()
  if (!value) return rules.required ? 'Required field.' : ''
  if (field.type === 'number') {
    const number = Number(value)
    if (!Number.isFinite(number)) return 'Enter a valid number.'
    if (rules.integer && !Number.isInteger(number)) return 'Enter a whole number.'
    if (rules.min !== undefined && number < rules.min) return `Value must be at least ${rules.min}.`
    if (rules.max !== undefined && number > rules.max) return `Value must be at most ${rules.max}.`
  } else {
    if (rules.minLength !== undefined && value.length < rules.minLength) return `Enter at least ${rules.minLength} characters.`
    if (rules.maxLength !== undefined && value.length > rules.maxLength) return `Enter no more than ${rules.maxLength} characters.`
    if (rules.pattern && !new RegExp(rules.pattern).test(value)) return rules.patternMessage ?? 'Invalid format.'
  }
  return ''
}
