// node --test site/scripts
import assert from 'node:assert/strict';
import test from 'node:test';
import { listLessons, PLAYBACK_PAGES, PLAYBACK_ROUTE, lessonPages, parseMentees, parseWeekTasks, weekGroups, youtubeEmbed } from './lessons.mjs';

test('youtubeEmbed', () => {
	const want = 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ';
	for (const u of ['https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10s', 'https://youtu.be/dQw4w9WgXcQ?si=x', 'https://www.youtube.com/live/dQw4w9WgXcQ'])
		assert.equal(youtubeEmbed(u), want);
	assert.equal(youtubeEmbed('https://drive.google.com/file/d/abc/view'), null);
	assert.equal(youtubeEmbed(''), null);
});

test('parseMentees keeps only http(s) links, lists bare names without a link, and gives each mentee its own slug', () => {
	assert.deepEqual(parseMentees('- [Nguyễn Đức](https://a.github.io/x/)\n- [Bad](javascript:alert(1))\ntext\n* [Nguyen Duc](http://b.dev)\n- Quang LE '), [
		{ name: 'Nguyễn Đức', url: 'https://a.github.io/x/', slug: 'nguyen-duc' },
		{ name: 'Nguyen Duc', url: 'http://b.dev', slug: 'nguyen-duc-2' },
		{ name: 'Quang LE', url: null, slug: 'quang-le' },
	]);
});

test('parseWeekTasks reads only the task headings under "Việc cần làm"', () => {
	const text = '## Việc cần làm\n\n### 1. Synthesis (Homework)\n\n| x | In class |\n\n### 2. Persona, journey map (In class)\n### 3. Untagged\n## Troubleshooting\n### 9. Out (Homework)';
	const warn = console.warn;
	const warned = [];
	console.warn = (m) => warned.push(m);
	try {
		assert.deepEqual(parseWeekTasks(text), [
			{ title: 'Synthesis', kind: 'homework' },
			{ title: 'Persona, journey map', kind: 'inclass' },
			{ title: 'Untagged', kind: null },
		]);
	} finally {
		console.warn = warn;
	}
	assert.equal(warned.length, 1);
	assert.match(warned[0], /Untagged/);
});

test('parseWeekTasks: no practice text, CRLF line endings', () => {
	assert.deepEqual(parseWeekTasks(''), []);
	assert.deepEqual(parseWeekTasks(null), []);
	assert.deepEqual(parseWeekTasks('## Việc cần làm\r\n### 1. A (homework)\r\n'), [{ title: 'A', kind: 'homework' }]);
});

test('weekGroups: theory, homework, in class; empty groups are left out', () => {
	const tasks = [{ title: 'A', kind: 'homework' }, { title: 'B', kind: 'inclass' }, { title: 'C', kind: null }];
	assert.deepEqual(weekGroups('design-process-with-ai', tasks), [
		{ kind: 'theory', title: 'Lesson 1', when: '', tasks: ['Học lý thuyết'] },
		{ kind: 'homework', title: 'Homework', when: 'Deadline: 20:00 Thứ 7 hằng tuần', tasks: ['A'] },
		{ kind: 'inclass', title: 'Lesson 2', when: '', tasks: ['Học lý thuyết', 'B'] },
		{ kind: 'other', title: 'Practice', when: '', tasks: ['C'] },
	]);
	assert.deepEqual(weekGroups('discover-the-problem', [], 2), [
		{ kind: 'theory', title: 'Lesson 3', when: '', tasks: ['Học lý thuyết'] },
	]);
	assert.equal(weekGroups('x', [{ title: 'B', kind: 'inclass' }], 6)[1].title, 'Lesson 12');
});

test('lessonPages: slides sit next to theory; pages without a source are hidden', () => {
	assert.deepEqual(
		lessonPages({ lesson: { slides: 'https://s.dev' }, practice: {}, reference: true, videos: [{}] }).map(([page]) => page),
		['overview', 'lesson', 'slides', 'video', 'practice', 'reference'],
	);
	assert.deepEqual(lessonPages({ lesson: {}, practice: null, reference: false, videos: [] }).map(([page]) => page), ['overview', 'lesson']);
});

test('playback routes: overview, video, slides and notes of one class', () => {
	assert.deepEqual('classes/batch-1/playback/a-b'.match(PLAYBACK_ROUTE).slice(1), ['batch-1', 'a-b', undefined]);
	assert.deepEqual('classes/batch-1/playback/a-b/notes'.match(PLAYBACK_ROUTE).slice(1), ['batch-1', 'a-b', 'notes']);
	assert.deepEqual('classes/batch-1/playback/a-b/qa'.match(PLAYBACK_ROUTE).slice(1), ['batch-1', 'a-b', 'qa']);
	assert.equal('classes/batch-1/mentees/x'.match(PLAYBACK_ROUTE), null);
	assert.deepEqual(PLAYBACK_PAGES.map(([, label]) => label), ['Tổng quan', 'Video', 'Slides', 'Ghi chú sau buổi học', 'Q&A']);
});

test('lesson 0 is the program intro, with theory and slides only', () => {
	const [intro, first] = listLessons();
	assert.deepEqual([intro.num, intro.slug, first.num], [0, 'program-intro', 1]);
	assert.deepEqual(lessonPages(intro).map(([page]) => page), ['lesson', 'slides']);
});

test('after-session homework tasks get their own group after the in-class one', () => {
	const tasks = parseWeekTasks('## Việc cần làm\n### 8. A (Homework, sau buổi)\n');
	assert.deepEqual(tasks, [{ title: 'A', kind: 'after' }]);
	assert.deepEqual(weekGroups('design-process-with-ai', tasks).slice(-2), [
		{ kind: 'inclass', title: 'Lesson 2', when: '', tasks: ['Học lý thuyết'] },
		{ kind: 'after', title: 'Homework sau Lesson 2', when: '', tasks: ['A'] },
	]);
});
