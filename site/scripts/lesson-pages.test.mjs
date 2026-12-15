// node --test "site/scripts/*.test.mjs"
import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isGenerated, qaBody, renderLessonQa, renderLessonVideo, renderOverview, renderPlayback, renderSlidesPage } from './lesson-pages.mjs';

const lesson = (extra = {}) => ({ num: 3, slug: 'a', lesson: { title: 'Title', summary: 'Tóm tắt' }, practiceText: null, ...extra });
const playback = (meta = {}) => ({ num: 3, slug: 'a', meta: { description: 'Mô tả', ...meta } });
const literal = 'Research & <Ideas> "q" {x} \\ y';

test('overview passes practice tasks to the week card as literal strings', () => {
	const out = renderOverview(lesson({ practiceText: '## Việc cần làm\n### 1. A {x} <b> & "q" (Homework)\n' }));
	assert.match(out, /<WeekCard /);
	assert.match(out, /num=\{3\}/);
	const tasks = JSON.parse(out.match(/tasks=\{(\[.*\])\}/)[1]);
	assert.deepEqual(tasks, [{ title: 'A {x} <b> & "q"', kind: 'homework' }]);
});

test('a lesson without a recording has no video on its overview and no Video tab', () => {
	const out = renderOverview(lesson({ videos: [] }));
	assert.match(out, /tasks=\{\[\]\}/);
	assert.doesNotMatch(out, /Video/);
	assert.equal(renderLessonVideo(lesson({ videos: [] })), null);
});

test('a week shows its recordings above the week card, each named by its lesson; the batch is named only when there are two', () => {
	const v = (batch, lesson, id) => ({ batch, label: batch.replace('batch-', 'Batch '), lesson, url: `https://youtu.be/${id}`, embed: `https://www.youtube-nocookie.com/embed/${id}` });
	const one = renderOverview(lesson({ videos: [v('batch-1', 5, 'aaaaaaaaaaa'), v('batch-1', 6, 'ccccccccccc')] }));
	assert.ok(one.indexOf('embed/aaaaaaaaaaa') < one.indexOf('<WeekCard '));
	assert.match(one, />Lesson 5<\/p>[\s\S]*embed\/aaaaaaaaaaa[\s\S]*>Lesson 6<\/p>[\s\S]*embed\/ccccccccccc/);
	assert.doesNotMatch(one, /Batch 1/);
	const two = renderLessonVideo(lesson({ videos: [v('batch-2', 5, 'bbbbbbbbbbb'), v('batch-1', 5, 'aaaaaaaaaaa')] }));
	assert.ok(two.indexOf('Lesson 5 · Batch 2') < two.indexOf('Lesson 5 · Batch 1'));
	assert.equal((two.match(/<iframe /g) || []).length, 2);
});

test('the overview is titled by its lesson number and passes it to the card', () => {
	const out = renderOverview(lesson({ num: 3 }));
	assert.match(out, /^title: "Lesson 3: Title"$/m);
	assert.match(out, /<WeekCard lesson=\{"a"\} num=\{3\}/);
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
	assert.doesNotMatch(pages.video, /week-video__batch/, 'one recording needs no lesson heading');
});

test('a playback with two recordings shows both, headed by its lesson and the next', () => {
	const pages = renderPlayback(playback({ video: 'https://youtu.be/aaaaaaaaaaa', 'video-session-2': 'https://youtu.be/bbbbbbbbbbb' }));
	assert.match(pages.video, />Lesson 3<\/p>[\s\S]*embed\/aaaaaaaaaaa[\s\S]*>Lesson 4<\/p>[\s\S]*embed\/bbbbbbbbbbb/);
});

test('playback pages without a video or slides say so, and never use unsafe links', () => {
	const pages = renderPlayback(playback({ video: 'javascript:alert(1)', slides: '' }));
	assert.match(pages.video, /Chưa có video/);
	assert.match(pages.slides, /Chưa có slides/);
	assert.doesNotMatch(Object.values(pages).join(''), /javascript:/);
	assert.match(renderPlayback(playback({ video: 'https://drive.google.com/x' })).video, /<a href="https:\/\/drive\.google\.com\/x"[^>]*>Xem video buổi học ↗<\/a>/);
});

test('generated pages are recognised', () => {
	assert.ok(isGenerated('a-overview.mdx'));
	assert.ok(isGenerated('a-slides.mdx'));
	assert.ok(!isGenerated('a-lesson.md'));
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

test('playback Slides tab shows the deck copy in the page when the site has one', () => {
	const meta = { slides: 'https://claude.ai/artifact/x' };
	const withCopy = renderPlayback({ ...playback(meta), deckCopy: true });
	assert.match(withCopy.slides, /<iframe class="hub-slides" src="\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/decks\/a\/index\.html"/);
	assert.match(withCopy.slides, /Slides của buổi này/);
	assert.doesNotMatch(renderPlayback(playback(meta)).slides, /<iframe/);
});

test('playback Slides tab shows the deck copy in the page when the site has one', () => {
	const meta = { slides: 'https://claude.ai/artifact/x' };
	const withCopy = renderPlayback({ ...playback(meta), deckCopy: true });
	assert.match(withCopy.slides, /<iframe class="hub-slides" src="\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/decks\/a\/index\.html"/);
	assert.match(withCopy.slides, /Slides của buổi này/);
	assert.doesNotMatch(renderPlayback(playback(meta)).slides, /<iframe/);
});

// a Q&A file as the mentor writes it: frontmatter, a title, topics as ##, each question folded
const qaFile = (name, topic) => {
	const file = join(mkdtempSync(join(tmpdir(), 'qa-')), name);
	writeFileSync(file, `---\ntitle: "Q&A"\n---\n\n# Q&A\n\n## ${topic}\n\n<details>\n<summary>Câu hỏi {x}?</summary>\n\nTrả lời.\n\n</details>\n`);
	return file;
};

test('Q&A bodies drop the frontmatter and title; under a heading of their own, their topics go one level down', () => {
	const file = qaFile('01-a.md', 'Công cụ');
	assert.equal(qaBody(file).split('\n')[0], '## Công cụ');
	assert.equal(qaBody(file, 1).split('\n')[0], '### Công cụ');
	assert.doesNotMatch(qaBody(file), /title:|^# /m);
});

test('a lesson Q&A tab is plain markdown and names the batch only when two batches have Q&A', () => {
	assert.equal(renderLessonQa(lesson({ qa: [] })), null);
	const one = renderLessonQa(lesson({ qa: [{ path: qaFile('03-a.md', 'Công cụ'), label: 'Batch 1' }] }));
	assert.match(one, /^title: "Q&A"$/m);
	assert.match(one, /<!-- Generated/);
	assert.doesNotMatch(one, /\{\/\*/, 'an MDX comment would show as text in a .md page');
	assert.match(one, /^## Công cụ$/m);
	assert.doesNotMatch(one, /Batch 1/);
	const two = renderLessonQa(lesson({ qa: [{ path: qaFile('03-a.md', 'Công cụ'), label: 'Batch 2' }, { path: qaFile('03-a.md', 'Skill'), label: 'Batch 1' }] }));
	assert.match(two, /^## Batch 2\n\n### Công cụ[\s\S]*^## Batch 1\n\n### Skill/m);
	assert.ok(isGenerated('a-qa.md'));
});

test('a playback Q&A tab holds the Q&A of its week, each lesson under its own heading when there are two', () => {
	assert.ok(!('qa' in renderPlayback(playback())));
	const one = renderPlayback({ ...playback(), qa: [{ num: 3, path: qaFile('03-a.md', 'Công cụ') }] }, () => 'Title');
	assert.match(one.qa, /^## Công cụ$/m);
	assert.doesNotMatch(one.qa, /Lesson 3/);
	const both = renderPlayback({ ...playback(), qa: [{ num: 3, path: qaFile('03-a.md', 'Công cụ') }, { num: 4, path: qaFile('04-b.md', 'Skill') }] }, (n) => `Bài ${n}`);
	assert.match(both.qa, /^## Lesson 3 · Bài 3\n\n### Công cụ[\s\S]*^## Lesson 4 · Bài 4\n\n### Skill/m);
});
