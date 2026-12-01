import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

// Reads the program's own markdown (repo root is one level up); nothing is copied.
const id = ({ entry }: { entry: string }) =>
	entry === 'introduction.md'
		? 'index'
		// lesson 0, the intro talk, shares lesson 1's folder
		: /^lessons\/01-[^/]+\/materials\/program-intro-(lesson|slides)\.mdx?$/.test(entry)
		? `lessons/program-intro/${entry.match(/-(lesson|slides)\.mdx?$/)![1]}`
		: entry === 'preparation.md'
		? 'preparation'
		: entry === 'landing/landing-page.md'
		? 'landing'
			: entry === 'project/brief.md'
			? 'project/brief'
			: entry === 'project/context.md'
			? 'project/context'
		: entry
				.replace(/^lessons\/\d+-([^/]+)\/materials\/\1-(lesson|practice|reference|overview|slides)\.mdx?$/, 'lessons/$1/$2')
				.replace(/^classes\/([^/]+)\/playback\/\d+-(.+)\.md$/, 'classes/$1/playback/$2/notes')
				.replace(/^classes\/([^/]+)\/generated\/(.+)\.mdx$/, 'classes/$1/$2')
				.replace(/^(classes\/[^/]+)\/index$/, '$1');

export const collections = {
	// overrides of Starlight's interface text, in src/content/i18n/
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
	docs: defineCollection({
		loader: glob({
			base: '..',
			pattern: ['introduction.md', 'preparation.md', 'landing/landing-page.md', 'project/brief.md', 'project/context.md', 'lessons/*/materials/*-lesson.md', 'lessons/*/materials/*-practice.md', 'lessons/*/materials/*-overview.mdx', 'lessons/*/materials/*-slides.mdx', 'lessons/*/materials/*-reference.md', 'classes/*/playback/*.md', 'classes/*/generated/**/*.mdx'],
			generateId: id,
		}),
		// lessons use `draft: true` to mean work in progress; the site still publishes them
		schema: (ctx) => z.preprocess((d) => ({ ...(d as object), draft: false }), docsSchema({ extend: z.object({ video: z.string().optional(), slides: z.string().optional() }) })(ctx)),
	}),
};
