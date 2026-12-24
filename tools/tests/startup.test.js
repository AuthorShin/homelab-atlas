import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = name => readFileSync(new URL(`../../app/public/${name}`, import.meta.url), 'utf8');
const BLANK_FAVICON = 'data:image/svg+xml,%3Csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20width=\'1\'%20height=\'1\'/%3E';

test('HTML shells start blank instead of painting example title, status, brand, or default favicon', () => {
  for (const name of ['index.html', 'dashboard.html']) {
    const source = html(name);
    assert.match(source, /<title><\/title>/u, name);
    assert.match(source, /<span data-brand-name><\/span>/u, name);
    assert.ok(source.includes(BLANK_FAVICON), name);
    assert.doesNotMatch(source, /href="\/favicon\.svg"/u, name);
    assert.doesNotMatch(source, /<span id="dashboard-title"[^>]*>Home Lab<\/span>/u, name);
    assert.doesNotMatch(source, /<span id="save-status"[^>]*>[^<]+<\/span>/u, name);
    assert.doesNotMatch(source, /<span id="dashboard-status"[^>]*>[^<]+<\/span>/u, name);
    assert.doesNotMatch(source, /id="dashboard-notice"/u, name);
    assert.match(source, /<div id="boot-loader" class="boot-loader"[^>]*><span class="boot-spinner"/u, name);
    assert.match(source, /@keyframes boot-spin/u, name);
    assert.doesNotMatch(source, /boot-loader[^>]*>[^<]*Loading/u, name);
  }
  for (const name of ['styles.css', 'dashboard.css']) {
    const css = readFileSync(new URL(`../../app/public/${name}`, import.meta.url), 'utf8');
    assert.match(css, /\.brand-mark:not\(\.branded\)\s*\{\s*visibility:\s*hidden/u, name);
  }
});
