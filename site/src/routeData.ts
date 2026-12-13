// @ts-nocheck
// Pages of one lesson, or of one class playback: name the browser tab and search result after the page and the lesson.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { LESSON_ROUTE, PLAYBACK_PAGES, PLAYBACK_ROUTE, listBatches, listLessons, weekLabel } from '../scripts/lessons.mjs';

const CARD = { lesson: 'Lý thuyết', practice: 'Thực hành', reference: 'Tài liệu tham khảo', slides: 'Slides', video: 'Video' };

function pageTitle(id) {
	const m = id.match(LESSON_ROUTE);
	if (m) {
		const lesson = listLessons().find((l) => l.slug === m[1]);
		if (!lesson) return;
		return m[2] === 'overview' ? `${weekLabel(lesson.num)}: ${lesson.lesson.title}` : `${CARD[m[2]]} · ${weekLabel(lesson.num)}`;
	}
	const p = id.match(PLAYBACK_ROUTE);
	if (p) {
		const lesson = listLessons().find((l) => l.slug === p[2]);
		const batch = listBatches().find((b) => b.slug === p[1]);
		const label = PLAYBACK_PAGES.find(([page]) => page === (p[3] || ''))[1];
		return lesson && batch && `${label} · ${weekLabel(lesson.num)} · ${batch.label}`;
	}
}

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const title = pageTitle(route.id);
	if (!title) return;
	route.entry.data.title = title;
	// the head is built before this runs, so update the tab title and share title there too
	for (const h of route.head) {
		if (h.tag === 'title') h.content = `${title} | ${route.siteTitle}`;
		else if (h.tag === 'meta' && h.attrs?.property === 'og:title') h.attrs.content = title;
	}
});
