import { validateLength } from '../../src/server/utils/validation.js';

describe('validateLength', () => {
  test('acepta rango', () => {
    const r = validateLength('Limpieza', { min: 3, max: 20, fieldName: 'Nombre' });
    expect(r.valid).toBe(true);
  });

  test('rechaza corto', () => {
    const r = validateLength('ab', { min: 3, fieldName: 'Nombre' });
    expect(r.valid).toBe(false);
    expect(r.error).toBe('Nombre debe tener al menos 3 caracteres.');
  });

  test('rechaza largo', () => {
    const r = validateLength('ProductoMuyLargo', { max: 5, fieldName: 'Código' });
    expect(r.valid).toBe(false);
    expect(r.error).toBe('Código debe tener como máximo 5 caracteres.');
  });
});
