// node --test "site/scripts/*.test.mjs"
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildViewer } from './import-deck.mjs';

const deck = {
	title: 'Deck <1>',
	order: ['b', 'a', 'h'],
	faces: { i: { family: 'Inter', href: 'https://fonts.googleapis.com/css2?family=Inter&display=swap' }, s: { family: 'Syne', src: 'project/ds/x/fonts/Syne.ttf' } },
};
const slides = {
	a: '<section id="a"><p>Second</p><img src="/_blob/abc123" alt=""><aside>PRIVATE NOTE</aside></section>',
	b: '<section id="b" style="display:flex"><p>First</p>\n<aside>\nPRIVATE TOO\n</aside></section>',
	h: '<section id="h" data-section="x" hidden><p>Skipped</p></section>',
};
const images = { abc123: 'abc123.jpg' };

test('viewer keeps deck order, drops speaker notes and hidden slides, localises images and fonts', () => {
	const out = buildViewer({ deck, slides, images });
	assert.ok(out.indexOf('First') < out.indexOf('Second'));
	assert.doesNotMatch(out, /PRIVATE|<aside|Skipped/);
	assert.match(out, /<img src="abc123\.jpg"/);
	assert.match(out, /@font-face \{ font-family: 'Syne'; src: url\('Syne\.ttf'\)/);
	assert.match(out, /fonts\.googleapis\.com\/css2\?family=Inter&amp;display=swap/);
	assert.match(out, /<title>Deck &lt;1&gt;<\/title>/);
});

test('viewer refuses anything that could run code, and images it does not have', () => {
	for (const bad of ['<script>x</script>', '<img src="x" onerror="y">', '<a href="javascript:y">z</a>', '<iframe src="x"></iframe>', '<img src="/_blob/missing">'])
		assert.throws(() => buildViewer({ deck: { ...deck, order: ['a'] }, slides: { a: `<section id="a">${bad}</section>` }, images }), undefined, bad);
	assert.throws(() => buildViewer({ deck, slides: {}, images }), /missing/);
	assert.throws(() => buildViewer({ deck: { ...deck, order: ['a'] }, slides: { a: '<section id="a"><aside>unclosed note</section>' }, images }), /notes/);
});

test('list items inherit the size set on their list', () => {
	const css = buildViewer({ deck, slides, images }).match(/<style>[\s\S]*<\/style>/)[0];
	assert.doesNotMatch(css, /(^|[\s,])li[\s,][^{}]*\{[^}]*font-size/m);
});

test('viewer localises images stored in the deck project, and draws the icons it knows', () => {
	const one = (html, extra = {}) => buildViewer({ deck: { ...deck, order: ['a'] }, slides: { a: `<section id="a">${html}</section>` }, images: { 'project/ds/x/assets/pic.png': 'pic.png', ...extra } });
	assert.match(one('<img src="project/ds/x/assets/pic.png" alt="">'), /<img src="pic\.png"/);
	assert.throws(() => one('<img src="project/ds/x/assets/other.png" alt="">'), /missing/);
	const out = one('<x-icon name="Book" style="color:red;width:56px;height:56px"></x-icon>');
	assert.match(out, /<svg viewBox="0 0 24 24"[^>]*style="color:red;width:56px;height:56px"[^>]*><path d="/);
	assert.doesNotMatch(out, /<x-icon/);
	assert.throws(() => one('<x-icon name="Rocket" style=""></x-icon>'), /not allow/);
});
