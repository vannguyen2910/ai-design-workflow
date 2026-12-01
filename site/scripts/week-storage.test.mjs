// node --test "site/scripts/*.test.mjs"
import assert from 'node:assert/strict';
import test from 'node:test';
import { readTick, storageKey, writeTick } from '../src/scripts/week-storage.mjs';

const memory = () => {
	const map = new Map();
	return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: (k) => map.delete(k) };
};

test('ticks are keyed by lesson and task title, not row number', () => {
	assert.equal(storageKey('research-you-can-trust', 'Synthesis'), 'week:research-you-can-trust:Synthesis');
});

test('a tick is stored, read back, and cleared', () => {
	const s = memory();
	assert.equal(readTick(s, 'k'), false);
	writeTick(s, 'k', true);
	assert.equal(readTick(s, 'k'), true);
	writeTick(s, 'k', false);
	assert.equal(readTick(s, 'k'), false);
});

test('blocked or missing storage never throws', () => {
	const blocked = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('full'); }, removeItem: () => { throw new Error('blocked'); } };
	for (const s of [blocked, null]) {
		assert.equal(readTick(s, 'k'), false);
		writeTick(s, 'k', true);
		writeTick(s, 'k', false);
	}
});
