import { expect, test } from 'vitest';
import { route } from './registry';

test.each([
  ['Scan my lunch', 'scanner'],
  ['Cheap protein on Amazon', 'finder'],
  ['Check my squat form', 'form'],
  ['How do I add reps?', 'rep'],
  ['What should I eat today?', 'strategist'],
  ['Why do I need rest days?', 'assistant']
])('%s -> %s', (q, id) => expect(route(q)).toBe(id));
