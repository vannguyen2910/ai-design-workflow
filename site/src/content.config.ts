import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

// Reads the program's own markdown (repo root is one level up); nothing is copied.
// course/ is only a folder in the repo: it is not part of any page URL.
const id = ({ entry: path }: { entry: string }) => {
	const entry = path.replace(/^course\//, '');
	return entry === 'introduction.md'
		? 'index'
		: entry === 'preparation.md'
		? 'preparation'
		: entry === 'landing/landing-page.md'
		? 'landing'
			: entry === 'project/brief.md'
			? 'project/brief'
			: entry === 'project/context.md'
			? 'project/context'
		: entry
				.replace(/^lessons\/\d+-([^/]+)\/materials\/\1-(lesson|practice|reference|overview|slides|video)\.mdx?$/, 'lessons/$1/$2')
				.replace(/^classes\/([^/]+)\/playback\/\d+-(.+)\.md$/, 'classes/$1/playback/$2/notes')
				.replace(/^classes\/([^/]+)\/qa\/\d+-(.+)\.md$/, 'classes/$1/playback/$2/qa')
				.replace(/^classes\/([^/]+)\/generated\/(.+)\.mdx?$/, 'classes/$1/$2')
				.replace(/^(classes\/[^/]+)\/index$/, '$1');
};

export const collections = {
	// overrides of Starlight's interface text, in src/content/i18n/
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
	docs: defineCollection({
		loader: glob({
			base: '..',
			pattern: ['course/introduction.md', 'course/preparation.md', 'course/landing/landing-page.md', 'course/project/brief.md', 'course/project/context.md', 'lessons/*/materials/*-lesson.md', 'lessons/*/materials/*-practice.md', 'lessons/*/materials/*-overview.mdx', 'lessons/*/materials/*-slides.mdx', 'lessons/*/materials/*-video.mdx', 'lessons/*/materials/*-reference.md', 'course/classes/*/playback/*.md', 'course/classes/*/qa/*.md', 'course/classes/*/generated/**/*.mdx', 'course/classes/*/generated/*.md'],
			generateId: id,
		}),
		// lessons use `draft: true` to mean work in progress; the site still publishes them
		schema: (ctx) => z.preprocess((d) => ({ ...(d as object), draft: false }), docsSchema({ extend: z.object({ video: z.string().optional(), slides: z.string().optional() }) })(ctx)),
	}),
};
