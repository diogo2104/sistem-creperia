import test from 'node:test';
import assert from 'node:assert/strict';
import { createDemoIdSequence } from '../src/app/lib/demoId.ts';

test('non-contiguous IDs are not reused', () => {
  const rows = [{ id: 1 }, { id: 4 }, { id: 7 }];
  const allocate = createDemoIdSequence(rows);
  rows.pop();
  assert.equal(allocate(), 8);
  assert.equal(allocate(), 9);
  assert.equal(allocate(), 10);
});
test('empty collection starts at one', () => {
  assert.equal(createDemoIdSequence([])(), 1);
});
test('fails before unsafe integer overflow', () => {
  assert.throws(createDemoIdSequence([{ id: Number.MAX_SAFE_INTEGER }]), RangeError);
});
