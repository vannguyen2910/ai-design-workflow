// node --test "site/scripts/*.test.mjs"
import assert from 'node:assert/strict';
import { join } from 'node:path';
import test from 'node:test';
import { ROOT } from './lessons.mjs';
import remarkLinks from './remark-links.mjs';

const MATERIALS = 'lessons/01-design-process-with-ai/materials';

function rewrite(url) {
	const link = { type: 'link', url };
	remarkLinks()({ children: [link] }, { path: join(ROOT, MATERIALS, 'design-process-with-ai-practice.md') });
	return link.url;
}

test('only <slug>-lesson.md is the lesson page; the program intro has its own page', () => {
	assert.equal(rewrite('design-process-with-ai-lesson.md'), '../lesson/');
	assert.equal(rewrite('../../00-program-intro/materials/program-intro-lesson.md#x'), '../../program-intro/lesson/#x');
});
