// node --test "site/scripts/*.test.mjs"
// Guards the three token layers: brand values -> roles -> Starlight. Components may only use role tokens.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { ROOT } from './lessons.mjs';

const read = (p) => readFileSync(join(ROOT, 'site', p), 'utf8');
const brand = read('public/brand/tokens.css');

test('brand values', () => {
	for (const [name, hex] of [['--indigo', '#4A3FEF'], ['--chartreuse', '#DDF247'], ['--pink', '#FF5CB8'], ['--ink', '#14123A']])
		assert.match(brand, new RegExp(`${name}:\\s*${hex}\\b`, 'i'));
});

test('roles only reference brand tokens', () => {
	const roles = read('src/styles/tokens/roles.css');
	const used = [...roles.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
	assert.ok(used.length > 0);
	for (const name of used) assert.match(brand, new RegExp(`(^|[\\s;{])${name}\\s*:`, 'm'), `${name} is not a brand token`);
});

test('no raw colours or font names outside tokens', () => {
	const files = readdirSync(join(ROOT, 'site/src/components'))
		.filter((f) => f.endsWith('.astro'))
		.map((f) => `src/components/${f}`)
		.concat('src/styles/custom.css', 'src/styles/shell.css', 'src/styles/tokens/starlight.css');
	for (const f of files) {
		const text = read(f);
		for (const re of [/#[0-9a-fA-F]{3,8}\b/, /rgba?\(/, /hsla?\(/, /Manrope|Public Sans/])
			assert.doesNotMatch(text, re, `${f} must use role tokens`);
	}
});
