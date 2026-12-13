// Turns a downloaded slide deck into a self-contained viewer page that the site can show in an iframe.
//   node site/scripts/import-deck.mjs <download folder or exported .html> <name>
// An exported .html is Export > HTML in the deck, with "Include speaker notes" off.
// <download folder> holds project/ (deck.json, slides/, fonts) and the deck's image assets (<id>.<ext>).
// Output: site/public/decks/<name>/. It is PUBLIC, so speaker notes and hidden slides are left out.
// Run it again whenever the deck changes.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lessons.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// the slide format's own <x-icon>, for the names our decks use
const ICONS = {
	Book: 'M4 5a2 2 0 012-2h14v16H6a2 2 0 00-2 2zM4 21V5M8 7h8M8 11h6',
	Globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
	GraduationCap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6',
};
const icon = (tag, name, style) =>
	ICONS[name] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="${style}" aria-hidden="true"><path d="${ICONS[name]}"></path></svg>` : tag;

function slideHtml(id, html, images) {
	if (!html) throw new Error(`slide "${id}" is missing`);
	if (/^<section[^>]*\shidden(\s|=|>)/.test(html.trim())) return '';
	const clean = html
		.replace(/<aside[\s>][\s\S]*?<\/aside>/g, '')
		.replace(/<x-icon name="(\w+)" style="([^"]*)"><\/x-icon>/g, icon);
	if (/<aside/i.test(clean)) throw new Error(`slide "${id}": speaker notes could not be removed`);
	if (/<script|<iframe|<object|<x-|\son\w+\s*=|javascript:/i.test(clean)) throw new Error(`slide "${id}" has an element this viewer does not allow`);
	// an image is either an uploaded asset (/_blob/<id>) or a file inside the deck project
	return clean.replace(/\/_blob\/([\w-]+)|(?<=src=")(project\/[^"]+)/g, (_, blob, file) => {
		const key = blob || file;
		if (!images[key]) throw new Error(`slide "${id}": image ${key} is missing from the download`);
		return images[key];
	});
}

export function buildViewer({ deck, slides, images }) {
	const pages = deck.order.map((id) => slideHtml(id, slides[id], images)).filter(Boolean);
	const faces = Object.values(deck.faces || {});
	const links = faces.filter((f) => f.href).map((f) => `<link rel="stylesheet" href="${esc(f.href)}">`);
	const fonts = faces.filter((f) => f.src).map((f) => `@font-face { font-family: '${f.family}'; src: url('${basename(f.src)}'); }`);
	return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(deck.title)}</title>
${links.join('\n')}
<style>
${fonts.join('\n')}
* { box-sizing: border-box; }
html, body { height: 100%; margin: 0; overflow: hidden; background: #F3F3F6; }
#stage { position: absolute; left: 50%; top: 50%; width: 1920px; height: 1080px; transform-origin: 0 0; background: #fff; cursor: pointer; font-family: Inter, Arial, sans-serif; }
.slide[hidden] { display: none; }
section { position: relative; width: 1920px; height: 1080px; overflow: hidden; }
h1, h2, h3, p { margin: 0; }
h1 { font-size: 96px; font-weight: 600; }
h2 { font-size: 64px; font-weight: 600; }
h3 { font-size: 44px; font-weight: 600; }
p, ul, ol, table { font-size: 32px; }
ul, ol { margin: 0; padding-left: 1.4em; }
img { display: block; }
nav { position: fixed; right: 8px; bottom: 8px; display: flex; align-items: center; gap: 4px; padding: 3px; border-radius: 9px; background: #14123Ad9; color: #fff; font: 600 13px/1 system-ui, sans-serif; }
button { width: 44px; height: 36px; border: 0; border-radius: 7px; background: transparent; color: inherit; font-size: 18px; cursor: pointer; }
button:disabled { opacity: .35; cursor: default; }
button:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
</style>
</head>
<body>
<main id="stage">
${pages.map((p, i) => `<div class="slide"${i ? ' hidden' : ''}>\n${p}\n</div>`).join('\n')}
</main>
<nav aria-label="Slides">
<button type="button" id="prev" aria-label="Slide trước">‹</button>
<span id="count" aria-live="polite"></span>
<button type="button" id="next" aria-label="Slide sau">›</button>
</nav>
<script>
const stage = document.getElementById('stage');
const slides = [...stage.children];
let at = 0;
function show(i) {
	slides[at].hidden = true;
	at = Math.max(0, Math.min(slides.length - 1, i));
	slides[at].hidden = false;
	document.getElementById('count').textContent = (at + 1) + ' / ' + slides.length;
	document.getElementById('prev').disabled = at === 0;
	document.getElementById('next').disabled = at === slides.length - 1;
}
function fit() {
	const s = Math.min(innerWidth / 1920, innerHeight / 1080);
	stage.style.transform = 'scale(' + s + ') translate(-50%, -50%)';
}
document.getElementById('prev').onclick = () => show(at - 1);
document.getElementById('next').onclick = () => show(at + 1);
stage.onclick = (e) => { if (!e.target.closest('a')) show(at + 1); };
addEventListener('keydown', (e) => {
	if (e.target.closest('button') && (e.key === ' ' || e.key === 'Enter')) return;
	if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); show(at + 1); }
	if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); show(at - 1); }
});
addEventListener('resize', fit);
fit();
show(0);
</script>
</body>
</html>
`;
}

// The deck's own HTML export is already a self-contained viewer; only keep it out of search engines.
export function fromExport(html) {
	if (/<aside/i.test(html)) throw new Error('the export has speaker notes: turn "Include speaker notes" off');
	if (!html.includes('<meta charset="utf-8">')) throw new Error('not a deck HTML export');
	return html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	const [from, name] = process.argv.slice(2);
	if (!from || !/^[a-z0-9-]+$/.test(name || '')) {
		console.error('usage: node site/scripts/import-deck.mjs <download folder or .html> <name: a-z, 0-9, ->');
		process.exit(1);
	}
	if (from.endsWith('.html')) {
		const html = fromExport(readFileSync(from, 'utf8'));
		const to = join(ROOT, 'site/public/decks', name);
		rmSync(to, { recursive: true, force: true });
		mkdirSync(to, { recursive: true });
		writeFileSync(join(to, 'index.html'), html);
		console.log(`${to}/index.html`);
		process.exit(0);
	}
	const read = (p) => readFileSync(join(from, p), 'utf8');
	const deck = JSON.parse(read('project/deck.json'));
	const slides = Object.fromEntries(readdirSync(join(from, 'project/slides')).map((f) => [f.replace(/\.html$/, ''), read(`project/slides/${f}`)]));
	const images = Object.fromEntries(readdirSync(from).filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f)).map((f) => [f.replace(/\.\w+$/, ''), f]));
	for (const html of Object.values(slides))
		for (const [, file] of html.matchAll(/src="(project\/[^"]+)"/g)) if (!file.includes('..') && existsSync(join(from, file))) images[file] = basename(file);
	const html = buildViewer({ deck, slides, images }); // build first: a bad deck leaves the old copy in place

	const out = join(ROOT, 'site/public/decks', name);
	rmSync(out, { recursive: true, force: true });
	mkdirSync(out, { recursive: true });
	writeFileSync(join(out, 'index.html'), html);
	for (const [key, f] of Object.entries(images)) if (html.includes(f)) copyFileSync(join(from, key.startsWith('project/') ? key : f), join(out, f));
	for (const f of Object.values(deck.faces || {})) if (f.src) copyFileSync(join(from, f.src), join(out, basename(f.src)));
	console.log(`deck "${name}": ${(html.match(/class="slide"/g) || []).length} slides -> site/public/decks/${name}/`);
}
