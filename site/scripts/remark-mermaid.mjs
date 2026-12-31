// Turns ```mermaid blocks into <pre class="mermaid"> before the code highlighter sees them.
// src/components/PageTitle.astro draws them in the browser.
import { esc } from './lesson-pages.mjs';

export default function remarkMermaid() {
	const walk = (node) => {
		if (node.type === 'code' && node.lang === 'mermaid') {
			Object.assign(node, { type: 'html', value: `<pre class="mermaid not-content">${esc(node.value)}</pre>` });
		}
		node.children?.forEach(walk);
	};
	return walk;
}
