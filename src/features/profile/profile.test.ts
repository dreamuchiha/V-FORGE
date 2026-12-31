import { expect, test } from 'vitest';
import { DEFAULTS, check, proteinReference } from './profile';

test('reference needs an adult age and a weight', () => {
  expect(proteinReference({ ...DEFAULTS, age: '19', weight: '60' })).toBe(50);
  expect(proteinReference({ ...DEFAULTS, age: '17', weight: '60' })).toBeNull();
  expect(proteinReference(DEFAULTS)).toBeNull();
});
test('rejects impossible weight', () => expect(check({ ...DEFAULTS, weight: '5' })).toMatch('Weight'));
