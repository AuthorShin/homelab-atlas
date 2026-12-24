import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = name => readFileSync(new URL(`../../app/public/${name}`, import.meta.url), 'utf8');

test('HTML shells start blank instead of painting example title, status, or default favicon', () => {
  for (const name of ['index.html', 'dashboard.html']) {
    const source = html(name);
    assert.doesNotMatch(source, /href="\/favicon\.svg"/u, name);
    assert.doesNotMatch(source, /<span id="dashboard-title"[^>]*>Home Lab<\/span>/u, name);
    assert.doesNotMatch(source, /<span id="save-status"[^>]*>[^<]+<\/span>/u, name);
    assert.doesNotMatch(source, /<span id="dashboard-status"[^>]*>[^<]+<\/span>/u, name);
  }
});
