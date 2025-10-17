export function validateLength(value, { min = 0, max = Infinity, trim = true, fieldName = 'Campo' } = {}) {
  const v = (typeof value === 'string' ? value : String(value ?? ''));
  const s = trim ? v.trim() : v;
  if (s.length < min) return { valid: false, error: `${fieldName} debe tener al menos ${min} caracteres.` };
  if (s.length > max) return { valid: false, error: `${fieldName} debe tener como máximo ${max} caracteres.` };
  return { valid: true };
}
