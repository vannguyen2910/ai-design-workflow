// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { listBatches, listLessons } from './scripts/lessons.mjs';
import remarkLinks from './scripts/remark-links.mjs';

// one sidebar entry per lesson folder: lessons/NN-slug/ -> "Lesson N" -> its overview page
const lessons = listLessons().map((l) => ({ label: `Lesson ${l.num}`, slug: `lessons/${l.slug}/overview` }));
// one link per batch, newest first; playback and mentees are sections of the batch page, not sidebar entries
const classes = listBatches().map((b) => ({ label: b.label, slug: `classes/${b.slug}` }));

export default defineConfig({
	site: 'https://vannguyen2910.github.io',
	base: '/ai-design-workflow',
	// the Project context page used to live at /project/topic-primer/
	redirects: { '/project/topic-primer': '/ai-design-workflow/project/context' },
	markdown: { remarkPlugins: [remarkLinks] },
	integrations: [
		starlight({
			title: 'AI Design Workflow',
			customCss: ['./src/styles/custom.css'],
				components: { PageTitle: './src/components/PageTitle.astro' },
				routeMiddleware: './src/routeData.ts',
			sidebar: [
				{ label: 'Giới thiệu chương trình', slug: 'index' },
				{ label: 'Lessons', items: lessons },
				{
					label: 'Project',
					items: [
						{ label: '1. Project brief', slug: 'project/brief' },
						{ label: '2. Project context', slug: 'project/context' },
					],
				},
				{ label: 'Classes', items: classes },
			],
		}),
	],
});
