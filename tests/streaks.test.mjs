/* Contribution streaks shown in the GitHub section. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { streaks } from '../app/lib/streaks.ts';

test('counts the longest and the current run', () => {
  assert.deepEqual(streaks([1, 1, 1, 0, 2, 2]), { current: 2, longest: 3 });
});
test('an empty today does not break the current run, two empty days do', () => {
  assert.equal(streaks([0, 3, 1, 0]).current, 2);
  assert.equal(streaks([3, 1, 0, 0]).current, 0);
  assert.deepEqual(streaks([]), { current: 0, longest: 0 });
});
