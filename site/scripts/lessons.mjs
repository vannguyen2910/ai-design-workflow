// Finds every lesson folder under lessons/ (NN-slug/materials/*). Shared by the Astro sidebar and the overview generator.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// The repo root holds both lessons/ and site/. Walk up from the working directory, because Astro bundles this
// file into site/dist/, where a path relative to the file would be wrong.
function findRoot() {
	for (let d = process.cwd(), i = 0; i < 4; i++, d = join(d, '..')) {
		if (existsSync(join(d, 'lessons')) && existsSync(join(d, 'site'))) return d;
	}
	return join(dirname(fileURLToPath(import.meta.url)), '..', '..');
}
export const ROOT = findRoot();
const LESSONS = join(ROOT, 'lessons');

// frontmatter: flat `key: value` pairs, quotes stripped
export function frontmatter(file) {
	const text = readFileSync(file, 'utf8');
	const m = text.match(/^---\n([\s\S]*?)\n---/);
	const meta = {};
	for (const line of m ? m[1].split('\n') : []) {
		const kv = line.match(/^(\w[\w-]*):\s*(.*)$/);
		if (kv) meta[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
	}
	return meta;
}

export function listLessons() {
	const lessons = readdirSync(LESSONS, { withFileTypes: true })
		.filter((d) => d.isDirectory() && /^\d+-/.test(d.name))
		.map((d) => {
			const num = Number(d.name.match(/^\d+/)[0]);
			const slug = d.name.replace(/^\d+-/, '');
			const materials = join(LESSONS, d.name, 'materials');
			const read = (id, kind) => {
				const file = join(materials, `${id}-${kind}.md`);
				return existsSync(file) ? file : null;
			};
			const lessonFile = read(slug, 'lesson');
			const practiceFile = read(slug, 'practice');
			const lesson = lessonFile && frontmatter(lessonFile);
			return lessonFile && {
				// two classes can share a week: `number: "1.2"` in the lesson file wins over the folder number
				num: Number(lesson.number ?? num),
				slug,
				materials,
				lesson,
				practice: practiceFile ? frontmatter(practiceFile) : null,
				practiceText: practiceFile ? readFileSync(practiceFile, 'utf8') : null,
				reference: !!read(slug, 'reference'),
				// a copy of the deck made with import-deck.mjs, shown inside the Slides tab
				deckCopy: existsSync(join(ROOT, 'site/public/decks', slug, 'index.html')),
				// class recordings of this lesson, from every batch's playback file
				videos: lessonVideos(num),
				// the Q&A of this lesson, one per batch that has a qa/ file for it
				qa: lessonQa(num),
			};
		})
		.filter(Boolean);
	return lessons.sort((a, b) => a.num - b.num);
}

// The "### 1. Title (Homework|In class|Homework, sau buổi)" headings under "## Việc cần làm" in a practice file.
export function parseWeekTasks(text) {
	const section = (text || '').replace(/\r\n/g, '\n').split(/^## Việc cần làm[ \t]*$/m)[1]?.split(/^## /m)[0] || '';
	return [...section.matchAll(/^###[ \t]+\d+\.[ \t]+(.+?)[ \t]*$/gm)].map(([, heading]) => {
		const tag = heading.match(/^(.*?)\s*\((homework|in class|homework, sau buổi)\)$/i);
		if (!tag) console.warn(`week tasks: "${heading}" has no (Homework), (In class) or (Homework, sau buổi) tag`);
		return tag ? { title: tag[1], kind: { homework: 'homework', 'homework, sau buổi': 'after' }[tag[2].toLowerCase()] ?? 'inclass' } : { title: heading, kind: null };
	});
}

// When homework is due: shown on the week card, the Practice tab and the sidebar.
// Homework given on Thursday (odd lesson) is due Saturday; homework given on Sunday (even lesson, tag "Homework, sau buổi") the Wednesday after.
export const HOMEWORK_DUE = '20:00 Thứ 7';
export const AFTER_DUE = '20:00 Thứ 4';
// Batch 1, by week: Lessons 5 and 7 move to Wednesday 19:30, so the Sunday homework before them is due another day.
// Week 6 has no deadline yet ('' shows none).
const AFTER_DUE_BY_WEEK = { 2: '20:00 Thứ 5, 24/12', 3: '20:00 Thứ 3, 29/12', 6: '' };
export const afterDue = (num) => AFTER_DUE_BY_WEEK[weekOf(num)] ?? AFTER_DUE;

// The deadlines of one lesson, one per kind of homework it has: { label, due }
export function lessonDeadlines(num, tasks) {
	const has = (kind) => tasks.some((t) => t.kind === kind);
	return [
		has('homework') && { label: 'homework', due: HOMEWORK_DUE },
		has('after') && afterDue(num) && { label: num % 2 ? 'homework sau buổi 2' : 'homework', due: afterDue(num) },
	].filter(Boolean);
}

// Six weeks of two lessons each: 1-2 are week 1, 11-12 are week 6. Lesson 0 belongs to no week.
export const WEEK_TITLES = ['AI Foundation', 'Discover the Problem', 'Turn Research into Insights You Can Trust', 'Explore Ideas', 'AI Prototyping', 'Test with Real Users'];
export const weekOf = (num) => Math.ceil(num / 2);

// The groups of the week card. An odd lesson is theory plus homework; an even one reviews that homework, then theory and practice.
// An odd folder that still holds its whole week also has in-class tasks, shown as the second session.
export function weekGroups(num, tasks) {
	const of = (kind) => tasks.filter((t) => t.kind === kind).map((t) => t.title);
	const even = num % 2 === 0;
	const inclass = of('inclass');
	return [
		{ kind: 'theory', title: inclass.length ? 'Buổi 1' : 'Trên lớp', when: '', tasks: even ? [] : ['Học lý thuyết'] },
		{ kind: 'homework', title: 'Homework', when: `Deadline: ${HOMEWORK_DUE}`, tasks: of('homework') },
		{ kind: 'inclass', title: even ? 'Trên lớp' : 'Buổi 2', when: '', tasks: even ? ['Review homework', 'Học lý thuyết', ...inclass] : inclass },
		{ kind: 'after', title: even ? 'Homework' : 'Homework sau buổi 2', when: afterDue(num) && `Deadline: ${afterDue(num)}`, tasks: of('after') },
		{ kind: 'other', title: 'Practice', when: '', tasks: of(null) },
	].filter((g) => g.tasks.length);
}

// route ids of the pages of one lesson
export const LESSON_ROUTE = /^lessons\/([^/]+)\/(overview|lesson|slides|video|qa|practice|reference)$/;

// one class of a batch: classes/<batch>/playback/<lesson>, plus its tabs as [page, label]
export const PLAYBACK_ROUTE = /^classes\/([^/]+)\/playback\/([^/]+?)(?:\/(video|slides|notes|qa))?$/;
export const PLAYBACK_PAGES = [['', 'Tổng quan'], ['video', 'Video'], ['slides', 'Slides'], ['notes', 'Ghi chú sau buổi học'], ['qa', 'Q&A']];

// the tabs of a lesson, in order, as [page, label]; a page without a source is left out
export function lessonPages(l) {
	return [
		// lesson 0 has nothing to sum up: it opens on its theory
		l.num !== 0 && ['overview', 'Tổng quan'],
		['lesson', 'Lý thuyết'],
		l.lesson.slides && ['slides', 'Slides'],
		l.videos?.length && ['video', 'Video'],
		l.qa?.length && ['qa', 'Q&A'],
		l.practice && ['practice', 'Thực hành'],
		l.reference && ['reference', 'Tài liệu'],
	].filter(Boolean);
}

// A YouTube link in any common form -> its embed URL. Anything else (Drive, Vimeo) returns null and is shown as a plain link.
export function youtubeId(url = '') {
	return url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/live\/|\/shorts\/)([\w-]{11})(?![\w-])/)?.[1] || null;
}
export function youtubeEmbed(url = '') {
	const id = youtubeId(url);
	return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}

// The recordings of one playback file: `video` is its own lesson, `video-session-2` the next one (a week recorded in one file).
// Each carries its lesson number and the YouTube embed and thumbnail when there is one.
export function playbackVideos(p) {
	return [
		[1, p.meta.video],
		[2, p.meta['video-session-2']],
	]
		.filter(([, url]) => /^https?:\/\//.test(url || ''))
		.map(([session, url]) => {
			const id = youtubeId(url);
			return { session, lesson: p.num + session - 1, url, embed: youtubeEmbed(url), thumb: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null };
		});
}

// Every recording of one lesson, newest batch first, whichever playback file holds it.
// href is the playback page, from the site root (no base, no leading slash).
export function lessonVideos(num, batches = listBatches()) {
	return batches.flatMap((b) =>
		b.playbacks.flatMap((p) =>
			playbackVideos(p)
				.filter((v) => v.lesson === num)
				.map((v) => ({ ...v, batch: b.slug, label: b.label, href: `classes/${b.slug}/playback/${p.slug}/` })),
		),
	);
}

// The Q&A of one lesson, newest batch first: { num, slug, path, batch, label }
export function lessonQa(num, batches = listBatches()) {
	return batches.flatMap((b) => b.qa.filter((q) => q.num === num).map((q) => ({ ...q, batch: b.slug, label: b.label })));
}

// mentees.md: one `- [Name](https://link)` line per mentee. Only http(s) links count, because they end up in an iframe.
export function parseMentees(text) {
	const seen = {};
	// "- [Name](https://…)" has a workspace; a bare "- Name" is listed without one until its link is added
	return [...text.matchAll(/^\s*[-*]\s*(?:\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|([^\s\[].*?))\s*$/gm)].map((m) => {
		const name = (m[1] || m[3]).trim();
		// "Nguyễn Đức" -> nguyen-duc; a repeated name gets -2, -3 so every mentee has its own page
		const base = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mentee';
		seen[base] = (seen[base] || 0) + 1;
		return { name, url: m[2] || null, slug: seen[base] > 1 ? `${base}-${seen[base]}` : base };
	});
}

// course/classes/<batch>/ holds mentees.md, playback/NN-<lesson-slug>.md and qa/NN-<lesson-slug>.md.
// A playback file holds a week: its own lesson and the next one, unless the next lesson has a playback file of its own.
// A Q&A file holds one lesson, named like its folder in lessons/. A playback's qa lists the Q&A of its lessons.
const lessonFiles = (dir) =>
	(existsSync(dir) ? readdirSync(dir) : [])
		.filter((f) => /^\d+-.+\.md$/.test(f))
		.sort()
		.map((f) => ({ num: Number(f.match(/^\d+/)[0]), slug: f.replace(/^\d+-|\.md$/g, ''), path: join(dir, f) }));

export function listBatches() {
	const CLASSES = join(ROOT, 'course/classes');
	if (!existsSync(CLASSES)) return [];
	return readdirSync(CLASSES, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => {
			const dir = join(CLASSES, d.name);
			const menteesFile = join(dir, 'mentees.md');
			const qa = lessonFiles(join(dir, 'qa'));
			const files = lessonFiles(join(dir, 'playback'));
			const playbacks = files.map((f) => {
				const lessons = [f.num, f.num + 1].filter((n) => n === f.num || !files.some((o) => o.num === n));
				return {
					num: f.num,
					slug: f.slug,
					meta: frontmatter(f.path),
					lessons,
					qa: qa.filter((q) => lessons.includes(q.num)),
					deckCopy: existsSync(join(ROOT, 'site/public/decks', f.slug, 'index.html')),
				};
			});
			return {
				slug: d.name,
				label: d.name.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()), // batch-1 -> Batch 1
				dir,
				mentees: existsSync(menteesFile) ? parseMentees(readFileSync(menteesFile, 'utf8').replace(/<!--[\s\S]*?-->/g, '')) : [],
				playbacks,
				qa,
			};
		})
		.sort((a, b) => b.slug.localeCompare(a.slug, undefined, { numeric: true })); // newest batch first
}
