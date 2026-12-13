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
				// a lesson taught in two sessions can carry a second deck: `slides-session-2` in the lesson file, copy in decks/<slug>-session-2
				deckCopy2: existsSync(join(ROOT, 'site/public/decks', `${slug}-session-2`, 'index.html')),
				// class recordings of this lesson, from every batch's playback file
				videos: lessonVideos(slug),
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

// When homework is due, every week: shown on the week card, the Practice tab and the sidebar
export const HOMEWORK_DUE = '20:00 Thứ 7 hằng tuần';

// Week N is taught as two numbered lessons: Lesson 2N-1 (session 1, theory) and Lesson 2N (session 2, practice).
// The lesson folders stay one per week; only the labels count sessions.
export const sessionLesson = (week, session) => 2 * week - 2 + session;
// what the pages of a week folder are called; folder 0 is the program intro, not a week
export const weekLabel = (num) => (num ? `Week ${num}` : 'Lesson 0');

// The groups of the week card. Session 1 is theory and session 2 is practice; in Week 1 session 2 also covers agent theory.
export function weekGroups(slug, tasks, week = 1) {
	const of = (kind) => tasks.filter((t) => t.kind === kind).map((t) => t.title);
	return [
		{ kind: 'theory', title: `Lesson ${sessionLesson(week, 1)}`, when: '', tasks: ['Học lý thuyết'] },
		{ kind: 'homework', title: 'Homework', when: `Deadline: ${HOMEWORK_DUE}`, tasks: of('homework') },
		{ kind: 'inclass', title: `Lesson ${sessionLesson(week, 2)}`, when: '', tasks: [...(slug === 'design-process-with-ai' ? ['Học lý thuyết'] : []), ...of('inclass')] },
		{ kind: 'after', title: `Homework sau Lesson ${sessionLesson(week, 2)}`, when: '', tasks: of('after') },
		{ kind: 'other', title: 'Practice', when: '', tasks: of(null) },
	].filter((g) => g.tasks.length);
}

// route ids of the pages of one lesson
export const LESSON_ROUTE = /^lessons\/([^/]+)\/(overview|lesson|slides|video|practice|reference)$/;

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

// The recordings of one week's playback file: `video` is session 1, `video-session-2` session 2.
// Each carries its lesson number (Lesson 2N-1 or 2N) and the YouTube embed and thumbnail when there is one.
export function playbackVideos(p) {
	return [
		[1, p.meta.video],
		[2, p.meta['video-session-2']],
	]
		.filter(([, url]) => /^https?:\/\//.test(url || ''))
		.map(([session, url]) => {
			const id = youtubeId(url);
			return { session, lesson: sessionLesson(p.num, session), url, embed: youtubeEmbed(url), thumb: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null };
		});
}

// Every recording of a week, newest batch first, then by session. href is the playback page, from the site root.
export function lessonVideos(slug, batches = listBatches()) {
	return batches.flatMap((b) =>
		b.playbacks
			.filter((p) => p.slug === slug)
			.flatMap((p) => playbackVideos(p).map((v) => ({ ...v, batch: b.slug, label: b.label, href: `classes/${b.slug}/playback/${slug}/` }))),
	);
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

// course/classes/<batch>/ holds mentees.md and playback/NN-<lesson-slug>.md (one per taught lesson)
export function listBatches() {
	const CLASSES = join(ROOT, 'course/classes');
	if (!existsSync(CLASSES)) return [];
	return readdirSync(CLASSES, { withFileTypes: true })
		.filter((d) => d.isDirectory())
		.map((d) => {
			const dir = join(CLASSES, d.name);
			const menteesFile = join(dir, 'mentees.md');
			const playbackDir = join(dir, 'playback');
			return {
				slug: d.name,
				label: d.name.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()), // batch-1 -> Batch 1
				dir,
				mentees: existsSync(menteesFile) ? parseMentees(readFileSync(menteesFile, 'utf8').replace(/<!--[\s\S]*?-->/g, '')) : [],
				playbacks: (existsSync(playbackDir) ? readdirSync(playbackDir) : [])
					.filter((f) => /^\d+-.+\.md$/.test(f))
					.sort()
					.map((f) => ({ num: Number(f.match(/^\d+/)[0]), slug: f.replace(/^\d+-|\.md$/g, ''), meta: frontmatter(join(playbackDir, f)), qa: existsSync(join(dir, 'qa', f)), deckCopy: existsSync(join(ROOT, 'site/public/decks', f.replace(/^\d+-|\.md$/g, ''), 'index.html')) })),
			};
		})
		.sort((a, b) => b.slug.localeCompare(a.slug, undefined, { numeric: true })); // newest batch first
}
