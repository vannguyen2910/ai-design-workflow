// node --test "site/scripts/*.test.mjs"
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { isGenerated, renderOverview, renderPlayback, renderSlidesPage } from './lesson-pages.mjs';

const lesson = (extra = {}) => ({ num: 3, slug: 'a', lesson: { title: 'Title', summary: 'Tóm tắt' }, practiceText: null, ...extra });
const playback = (meta = {}) => ({ num: 3, slug: 'a', meta: { description: 'Mô tả', ...meta } });
const literal = 'Research & <Ideas> "q" {x} \\ y';

test('overview passes practice tasks to the week card as literal strings', () => {
	const out = renderOverview(lesson({ practiceText: '## Việc cần làm\n### 1. A {x} <b> & "q" (Homework)\n' }));
	assert.match(out, /<WeekCard /);
	const tasks = JSON.parse(out.match(/tasks=\{(\[.*\])\}/)[1]);
	assert.deepEqual(tasks, [{ title: 'A {x} <b> & "q"', kind: 'homework' }]);
});

test('lesson overview has no class video; videos belong to a batch', () => {
	const out = renderOverview(lesson());
	assert.match(out, /tasks=\{\[\]\}/);
	assert.doesNotMatch(out, /Video/);
});

test('page lead keeps &, < and quotes literal (it is shown as text under the title)', () => {
	const l = lesson({ lesson: { title: 'T', summary: literal, slides: 'https://s.dev' } });
	for (const out of [renderOverview(l), renderSlidesPage(l)]) assert.equal(JSON.parse(out.match(/^description: (.*)$/m)[1]), literal);
	for (const out of Object.values(renderPlayback(playback({ description: literal })))) assert.equal(JSON.parse(out.match(/^description: (.*)$/m)[1]), literal);
});

test('playback pages: video, slides and a link to the notes', () => {
	const pages = renderPlayback(playback({ video: 'https://youtu.be/dQw4w9WgXcQ', slides: 'https://s.dev/?a="b"' }));
	assert.deepEqual(Object.keys(pages), ['overview', 'video', 'slides']);
	for (const page of [pages.overview, pages.video]) assert.match(page, /youtube-nocookie\.com\/embed\/dQw4w9WgXcQ/);
	for (const page of [pages.overview, pages.slides]) assert.match(page, /href="https:\/\/s\.dev\/\?a=&quot;b&quot;"/);
	assert.match(pages.overview, /<a href="notes\/">Ghi chú sau buổi học<\/a>/);
});

test('playback pages without a video or slides say so, and never use unsafe links', () => {
	const pages = renderPlayback(playback({ video: 'javascript:alert(1)', slides: '' }));
	assert.match(pages.video, /Chưa có video/);
	assert.match(pages.slides, /Chưa có slides/);
	assert.doesNotMatch(Object.values(pages).join(''), /javascript:/);
	assert.match(renderPlayback(playback({ video: 'https://drive.google.com/x' })).video, /<a href="https:\/\/drive\.google\.com\/x"[^>]*>Xem video buổi học ↗<\/a>/);
});

test('generated pages are recognised, so sync never copies them to Drive', () => {
	assert.ok(isGenerated('a-overview.mdx'));
	assert.ok(isGenerated('a-slides.mdx'));
	assert.ok(!isGenerated('a-lesson.md'));
	assert.match(readFileSync(new URL('./sync.mjs', import.meta.url), 'utf8'), /isGenerated\(name\)/);
});

test('publish stages the brand tokens and decks the site is built from', () => {
	const publish = readFileSync(new URL('./publish.mjs', import.meta.url), 'utf8');
	assert.match(publish, /'site\/public\/brand'/);
	assert.match(publish, /'site\/public\/decks'/);
});

test('slides page links the deck; no deck or a non-web link means no page', () => {
	const out = renderSlidesPage(lesson({ lesson: { title: 'T', slides: 'https://claude.ai/artifact/x' } }));
	assert.match(out, /href="https:\/\/claude\.ai\/artifact\/x"/);
	assert.equal(renderSlidesPage(lesson()), null);
	assert.equal(renderSlidesPage(lesson({ lesson: { title: 'T', slides: 'javascript:alert(1)' } })), null);
	assert.ok(isGenerated('a-slides.mdx'));
});

test('a lesson with a copy of its deck shows it in the page and still opens the live deck', () => {
	const l = lesson({ num: 0, slug: 'program-intro', deckCopy: true, lesson: { title: 'T', slides: 'https://claude.ai/artifact/x' } });
	const out = renderSlidesPage(l);
	assert.match(out, /<iframe class="hub-slides" src="..\/..\/..\/decks\/program-intro\/index.html" title="Slide deck, Lesson 0"/);
	assert.match(out, /href="https:\/\/claude\.ai\/artifact\/x"/);
	assert.doesNotMatch(renderSlidesPage({ ...l, deckCopy: false }), /<iframe/);
});
