// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { lessonPages, listBatches, listLessons } from './scripts/lessons.mjs';
import remarkLinks from './scripts/remark-links.mjs';
import remarkMermaid from './scripts/remark-mermaid.mjs';

// one entry per lesson (its first page), used for page order; src/components/Sidebar.astro draws the sidebar
const lessons = listLessons().map((l) => ({ label: `Lesson ${l.num}`, slug: `lessons/${l.slug}/${lessonPages(l)[0][0]}` }));
// one link per batch, newest first; playback and mentees are sections of the batch page
const classes = listBatches().map((b) => ({ label: b.label, slug: `classes/${b.slug}` }));

export default defineConfig({
	site: 'https://vannguyen2910.github.io',
	base: '/ai-design-workflow',
	// the Project context page used to live at /project/topic-primer/
	redirects: {
		'/project/topic-primer': '/ai-design-workflow/project/context',
		// Lesson 1.2 was merged into Lesson 1
		...Object.fromEntries(['overview', 'lesson', 'practice', 'reference'].map((p) => [`/lessons/your-first-agent/${p}`, `/ai-design-workflow/lessons/design-process-with-ai/${p}`])),
	},
	markdown: { remarkPlugins: [remarkLinks, remarkMermaid] },
	integrations: [
		starlight({
			title: 'AI Design Workflow',
			customCss: ['./src/styles/tokens/brand.css', './src/styles/tokens/roles.css', './src/styles/tokens/starlight.css', './src/styles/shell.css', './src/styles/custom.css'],
				components: {
					PageTitle: './src/components/PageTitle.astro',
					Sidebar: './src/components/Sidebar.astro',
					Header: './src/components/Header.astro',
					ThemeProvider: './src/components/ThemeProvider.astro',
					ThemeSelect: './src/components/ThemeSelect.astro',
				},
				routeMiddleware: './src/routeData.ts',
			sidebar: [
				{ label: 'Hướng dẫn chuẩn bị', slug: 'preparation' },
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
