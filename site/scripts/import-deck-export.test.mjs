import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fromExport } from './import-deck.mjs';

test('an exported deck is kept out of search engines and refused if it carries speaker notes', () => {
	assert.match(fromExport('<head><meta charset="utf-8"></head>'), /content="noindex"/);
	assert.throws(() => fromExport('<meta charset="utf-8"><aside>x</aside>'), /speaker notes/);
});
