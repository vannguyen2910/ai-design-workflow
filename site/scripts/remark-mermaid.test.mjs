// node --test "site/scripts/*.test.mjs"
import assert from 'node:assert/strict';
import test from 'node:test';
import remarkMermaid from './remark-mermaid.mjs';

test('mermaid blocks become escaped <pre>, other code stays', () => {
	const diagram = { type: 'code', lang: 'mermaid', value: 'A-->B{"<x>"}' };
	const js = { type: 'code', lang: 'js', value: '1' };
	remarkMermaid()({ type: 'root', children: [{ type: 'blockquote', children: [diagram] }, js] });
	assert.equal(diagram.value, '<pre class="mermaid not-content">A--&gt;B&#123;"&lt;x&gt;"&#125;</pre>');
	assert.equal(js.type, 'code');
});
