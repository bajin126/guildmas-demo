import test from 'node:test';
import assert from 'node:assert/strict';
import { totalCandies } from '../src/candy-bag.js';

test('adds every bag of candy', () => {
  assert.equal(totalCandies([3, 5, 2]), 10);
});

test('returns zero for an empty list', () => {
  assert.equal(totalCandies([]), 0);
});

test('counts a single bag', () => {
  assert.equal(totalCandies([7]), 7);
});
