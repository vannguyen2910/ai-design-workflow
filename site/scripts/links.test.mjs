// node --test "site/scripts/*.test.mjs"   (after `npm run build` in site/; skipped when there is no build)
// Every internal link to a page must resolve under the /ai-design-workflow base.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';
import { lessonPages, listLessons, ROOT } from './lessons.mjs';

const DIST = join(ROOT, 'site/dist');
const BASE = '/ai-design-workflow/';
const skip = existsSync(DIST) ? false : 'no build in site/dist';

const exists = (path) => {
	const file = join(DIST, path);
	return existsSync(file) && (statSync(file).isFile() || existsSync(join(file, 'index.html')));
};

test('lesson routes exist, old and new', { skip }, () => {
	for (const l of listLessons())
		for (const [page] of lessonPages(l))
			assert.ok(exists(`lessons/${l.slug}/${page}/`), `lessons/${l.slug}/${page}/ is missing`);
	assert.ok(exists('project/topic-primer/'), 'the topic-primer redirect is missing');
});

test('no broken internal page links', { skip }, () => {
	// landing pages and brand explorations are hand-written files copied from public/, not part of the learning site
	const pages = readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('.html') && !/^(landing-|brand|decks)/.test(f));
	const broken = new Set();
	for (const page of pages) {
		const from = new URL(relative(DIST, join(DIST, page)).replace(/index\.html$/, ''), `https://site.test${BASE}`);
		for (const [, href] of readFileSync(join(DIST, page), 'utf8').matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
			const url = new URL(href.replace(/&amp;/g, '&'), from);
			// shortcut: links to files (lesson assets, starter files) are not checked, the site does not publish them yet;
			// drop the `.endsWith('/')` filter once it does
			if (url.host !== 'site.test' || !url.pathname.endsWith('/')) continue;
			if (!url.pathname.startsWith(BASE) || !exists(decodeURIComponent(url.pathname.slice(BASE.length)))) broken.add(`${page} -> ${href}`);
		}
	}
	assert.deepEqual([...broken], []);
});

// every page of a lesson shows the lesson's name as its heading, so search needs the page's own name
test('search results name the lesson page, not only the lesson', { skip }, () => {
	const html = readFileSync(join(DIST, 'lessons/research-you-can-trust/practice/index.html'), 'utf8');
	assert.match(html, /data-pagefind-meta="title:Thực hành · Lesson 5"/);
});

test('the week card starts with learning the theory in class', { skip }, () => {
	const html = readFileSync(join(DIST, 'lessons/research-you-can-trust/overview/index.html'), 'utf8');
	assert.match(html, /<h3 class="theory[ "][\s\S]*?Trên lớp[\s\S]*?Học lý thuyết[\s\S]*?<h3 class="homework[ "]/);
	assert.doesNotMatch(html, /Trước buổi học/);
});

test('the preparation page is published and in the sidebar', { skip }, () => {
	const html = readFileSync(join(DIST, 'preparation/index.html'), 'utf8');
	for (const name of ['Figma', 'GitHub', 'Claude', 'Codex']) assert.match(html, new RegExp(name));
	assert.match(readFileSync(join(DIST, 'index.html'), 'utf8'), /href="\/ai-design-workflow\/preparation\/"/);
});

test('the intro page shows the program intro deck in the page, without speaker notes, with a button to open it', { skip }, () => {
	const page = readFileSync(join(DIST, 'index.html'), 'utf8');
	assert.match(page, /<iframe class="hub-slides" src="\/ai-design-workflow\/decks\/program-intro\/index\.html"/);
	assert.match(page, /<a href="\/ai-design-workflow\/decks\/program-intro\/index\.html"[^>]*target="_blank"/);
	assert.doesNotMatch(readFileSync(join(DIST, 'decks/program-intro/index.html'), 'utf8'), /<aside/);
});

test('lesson 1 theory shows the lesson; the program intro is lesson 0 with theory and slides', { skip }, () => {
	const lessonPage = readFileSync(join(DIST, 'lessons/design-process-with-ai/lesson/index.html'), 'utf8');
	assert.match(lessonPage, /<h2 id="1-working-with-ai-core-concepts"/);
	assert.doesNotMatch(lessonPage, /<h2 id="2-career-directions"/);
	// the sidebar starts at Tuần 1: the program intro is reached from the home link
	assert.doesNotMatch(lessonPage, /href="\/ai-design-workflow\/lessons\/program-intro\/lesson\/"/);
	assert.match(lessonPage, />\s*Tuần 1: AI Foundation\s*</);
	const theory = readFileSync(join(DIST, 'lessons/program-intro/lesson/index.html'), 'utf8');
	assert.match(theory, /<h2 id="appendix-b-career-directions"/);
	assert.equal((theory.match(/<nav class="tabs[^"]*"[\s\S]*?<\/nav>/)[0].match(/<a /g) || []).length, 2);
	assert.match(readFileSync(join(DIST, 'lessons/program-intro/slides/index.html'), 'utf8'), /<iframe class="hub-slides" src="..\/..\/..\/decks\/program-intro\/index.html"/);
	assert.ok(!exists('lessons/program-intro/overview/'));
});

test('a lesson with a recording has a Video tab and shows the video on its overview; a playback has overview, video, slides, notes and Q&A tabs', { skip }, () => {
	assert.ok(exists('lessons/design-process-with-ai/video/'));
	assert.ok(!exists('lessons/discover-the-problem/video/'), 'a lesson without a recording has no Video tab');
	const overview = readFileSync(join(DIST, 'lessons/design-process-with-ai/overview/index.html'), 'utf8');
	assert.match(overview, /<iframe class="hub-video" src="https:\/\/www\.youtube-nocookie\.com\/embed\//);
	const playback = 'classes/batch-1/playback/design-process-with-ai';
	for (const page of ['', 'video/', 'slides/', 'notes/', 'qa/']) {
		const html = readFileSync(join(DIST, playback, page, 'index.html'), 'utf8');
		const tabs = html.match(/<nav class="tabs[^"]*"[\s\S]*?<\/nav>/)[0];
		assert.equal((tabs.match(/<a /g) || []).length, 5, page);
		assert.match(tabs, new RegExp(`href="/ai-design-workflow/${playback}/${page}" aria-current="page"`), page);
	}
});

test('every page links to the batch recordings, which list each playback', { skip }, () => {
	const videos = readFileSync(join(DIST, 'classes/batch-1/videos/index.html'), 'utf8');
	assert.match(videos, /href="\.\.\/playback\/design-process-with-ai\/video\/"/);
	// Week 1's playback file has two recordings, one card each
	assert.match(videos, /Week 1 · Lesson 1[\s\S]*Week 1 · Lesson 2/);
	// the batch page's Playback shows the same two cards, so Lesson 2 is not hidden inside Lesson 1's
	const batch = readFileSync(join(DIST, 'classes/batch-1/index.html'), 'utf8');
	assert.match(batch, /Week 1 · Lesson 1[\s\S]*Week 1 · Lesson 2[\s\S]*Overview/);
	for (const page of ['index.html', 'preparation/index.html', 'lessons/discover-the-problem/overview/index.html'])
		assert.match(readFileSync(join(DIST, page), 'utf8'), /href="\/ai-design-workflow\/classes\/batch-1\/videos\/"/, page);
});

test('a lesson with Q&A has a Q&A tab after Video; a lesson without has none', { skip }, () => {
	const html = readFileSync(join(DIST, 'lessons/design-process-with-ai/qa/index.html'), 'utf8');
	const tabs = html.match(/<nav class="tabs[^"]*"[\s\S]*?<\/nav>/)[0];
	assert.match(tabs, /video\/"[^>]*>Video<\/a>[\s\S]*qa\/" aria-current="page"[^>]*>Q&amp;A<\/a>/);
	assert.match(html, /<h2[^>]*>Công cụ<\/h2>/);
	assert.match(html, /<details>\s*<summary>/);
	assert.ok(exists('lessons/ai-agent/qa/'), 'Lesson 2 has its own Q&A file');
	assert.ok(!exists('lessons/discover-the-problem/qa/'), 'a lesson without a Q&A file has no Q&A tab');
	// the week's playback holds both lessons' Q&A, each under its lesson
	const week = readFileSync(join(DIST, 'classes/batch-1/playback/design-process-with-ai/qa/index.html'), 'utf8');
	assert.match(week, /<h2[^>]*>Lesson 1 · [\s\S]*<h2[^>]*>Lesson 2 · /);
});

test('every page links to the batch Q&A, which holds each session\'s questions under its lesson; the batch page links to it too', { skip }, () => {
	const qa = readFileSync(join(DIST, 'classes/batch-1/qa/index.html'), 'utf8');
	assert.match(qa, /<h2[^>]*>Lesson 1 · /);
	assert.match(qa, /<h3[^>]*>Công cụ<\/h3>/);
	assert.match(qa, /<details>\s*<summary>/);
	for (const page of ['index.html', 'preparation/index.html', 'lessons/discover-the-problem/overview/index.html'])
		assert.match(readFileSync(join(DIST, page), 'utf8'), /href="\/ai-design-workflow\/classes\/batch-1\/qa\/"/, page);
	assert.match(readFileSync(join(DIST, 'classes/batch-1/index.html'), 'utf8'), /href="qa\/"/);
	// the sidebar marks Q&A as the current page only on the batch Q&A, not on a playback's Q&A tab
	assert.match(qa, /href="\/ai-design-workflow\/classes\/batch-1\/qa\/"\s+aria-current="page"/);
	const tab = readFileSync(join(DIST, 'classes/batch-1/playback/design-process-with-ai/qa/index.html'), 'utf8');
	assert.doesNotMatch(tab, /href="\/ai-design-workflow\/classes\/batch-1\/qa\/"\s+aria-current="page"/);
});

test('the batch page shows the class facts', { skip }, () => {
	const html = readFileSync(join(DIST, 'classes/batch-1/index.html'), 'utf8').replace(/<[^>]+>/g, '');
	for (const fact of ['10/12/2026', 'Thứ Năm, 19:30 đến 21:00', 'Chủ nhật, 14:00 đến 15:30', 'Winnie Nguyễn và Daphne', 'Số học viên: 5']) assert.ok(html.includes(fact), fact);
	assert.equal(html.match(/Số học viên/g).length, 1);
});

test('every lesson Slides tab shows its deck in the page, and the deck files carry no speaker notes', { skip }, () => {
	for (const l of listLessons().filter((l) => l.lesson.slides)) {
		const page = readFileSync(join(DIST, `lessons/${l.slug}/slides/index.html`), 'utf8');
		assert.match(page, new RegExp(`<iframe class="hub-slides" src="../../../decks/${l.slug}/index.html"`), l.slug);
		const deck = readFileSync(join(DIST, `decks/${l.slug}/index.html`), 'utf8');
		assert.doesNotMatch(deck, /<aside|\/_blob\/|src="project\//, l.slug);
		for (const [, file] of deck.matchAll(/<img [^>]*?src="([^"]+)"/g)) assert.ok(file.startsWith('data:') || exists(`decks/${l.slug}/${file}`), `${l.slug}: ${file}`);
	}
});

test('the home page has one title, "AI Design Workflow"', { skip }, () => {
	const titles = [...readFileSync(join(DIST, 'index.html'), 'utf8').matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
	assert.deepEqual(titles, ['AI Design Workflow']);
});
