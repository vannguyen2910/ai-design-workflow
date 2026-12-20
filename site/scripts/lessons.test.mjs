// node --test site/scripts
import assert from 'node:assert/strict';
import test from 'node:test';
import { afterDue, LESSON_ROUTE, lessonDeadlines, listLessons, PLAYBACK_PAGES, PLAYBACK_ROUTE, lessonPages, parseMentees, parseWeekTasks, weekGroups, weekOf, WEEK_TITLES, youtubeEmbed } from './lessons.mjs';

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

test('weekOf: two lessons per week', () => {
	assert.deepEqual([1, 2, 3, 4, 11, 12].map(weekOf), [1, 1, 2, 2, 6, 6]);
	assert.equal(WEEK_TITLES.length, 6);
});

const titles = (groups) => groups.map((g) => [g.title, g.tasks]);

test('weekGroups: a split odd lesson is theory then homework', () => {
	assert.deepEqual(titles(weekGroups(3, [{ title: 'A', kind: 'homework' }])), [['Trên lớp', ['Học lý thuyết']], ['Homework', ['A']]]);
});

test('weekGroups: an even lesson opens with the homework review', () => {
	const g = weekGroups(4, [{ title: 'B', kind: 'inclass' }, { title: 'C', kind: 'after' }]);
	assert.deepEqual(titles(g), [['Trên lớp', ['Review homework', 'Học lý thuyết', 'B']], ['Homework', ['C']]]);
	assert.equal(g[1].when, 'Deadline: 20:00 Thứ 3, 22/12');
});

test('afterDue: Sunday homework is due Wednesday, except Batch 1 weeks 2 and 3; week 6 has none yet', () => {
	assert.equal(afterDue(2), '20:00 Thứ 4');
	assert.equal(afterDue(4), '20:00 Thứ 3, 22/12');
	assert.equal(afterDue(6), '20:00 Thứ 3, 29/12');
	assert.equal(afterDue(8), '20:00 Thứ 4');
	assert.equal(afterDue(12), '');
	assert.equal(weekGroups(12, [{ title: 'C', kind: 'after' }])[0].when, '');
});

test('lessonDeadlines: one line per kind of homework', () => {
	assert.deepEqual(lessonDeadlines(1, [{ title: 'A', kind: 'homework' }]), [{ label: 'homework', due: '20:00 Thứ 7' }]);
	assert.deepEqual(lessonDeadlines(2, [{ title: 'B', kind: 'inclass' }, { title: 'C', kind: 'after' }]), [{ label: 'homework', due: '20:00 Thứ 4' }]);
	assert.deepEqual(lessonDeadlines(9, [{ title: 'A', kind: 'homework' }, { title: 'C', kind: 'after' }]), [
		{ label: 'homework', due: '20:00 Thứ 7' },
		{ label: 'homework sau buổi 2', due: '20:00 Thứ 4' },
	]);
	assert.deepEqual(lessonDeadlines(12, [{ title: 'C', kind: 'after' }]), []);
});

test('weekGroups: an odd lesson not yet split still shows both sessions', () => {
	const g = weekGroups(5, [{ title: 'A', kind: 'homework' }, { title: 'B', kind: 'inclass' }]);
	assert.deepEqual(titles(g), [['Buổi 1', ['Học lý thuyết']], ['Homework', ['A']], ['Buổi 2', ['B']]]);
});

test('lessonPages: slides sit next to theory; pages without a source are hidden', () => {
	assert.deepEqual(
		lessonPages({ lesson: { slides: 'https://s.dev' }, practice: {}, reference: true, videos: [{}], qa: [{}] }).map(([page]) => page),
		['overview', 'lesson', 'slides', 'video', 'qa', 'practice', 'reference'],
	);
	assert.deepEqual('lessons/a-b/qa'.match(LESSON_ROUTE).slice(1), ['a-b', 'qa']);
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

test('after-session homework tasks are read as their own kind', () => {
	assert.deepEqual(parseWeekTasks('## Việc cần làm\n### 8. A (Homework, sau buổi)\n'), [{ title: 'A', kind: 'after' }]);
});
