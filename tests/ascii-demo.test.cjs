'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'ascii-demo.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert(html.indexOf('id="ascii-project"') < html.indexOf('class="coursework-heading"'));
assert.equal((html.match(/class="course-card-main"/g) || []).length, 3);
const nodes = {};
for (const id of ['ascii-sample','ascii-art','ascii-status','ascii-play']) {
  nodes[id] = { value: 'cat', textContent: '', addEventListener(event, callback) { this[event] = callback; } };
}
let pending, reduced = false;
vm.runInNewContext(source, {
  document: { getElementById: () => ({ querySelector: id => nodes[id.slice(1)] }) },
  window: { matchMedia: () => ({ matches: reduced }) },
  setTimeout(fn, delay) { assert.equal(delay, 80); pending = fn; return 1; },
  clearTimeout() { pending = undefined; }
});
const art = nodes['ascii-art'], select = nodes['ascii-sample'];
const replay = nodes['ascii-play']; const show = {click(){reduced=true; select.change(); reduced=false;}};
for (const sample of ['cat','rocket','mountains','dog','tree','boat','computer','flower','castle','car']) {
  select.value = sample; show.click();
  const expected = art.textContent.split('\n');
  assert(expected.length <= 18 && expected.every(row => row.length <= 60 && /^[ -~]*$/.test(row)));
  replay.click();
  for (let row = expected.length - 1; row >= 0; row--) {
    assert.deepEqual(art.textContent.split('\n'), expected.map((line, i) => i >= row ? line : ''));
    if (row) { const next = pending; pending = undefined; next(); }
  }
  assert.equal(nodes['ascii-status'].textContent, 'Complete');
}
replay.click(); replay.click(); show.click(); assert.equal(pending, undefined);
replay.click(); select.value = 'cat'; select.change(); show.click(); assert.equal(pending, undefined);
reduced = true; replay.click(); assert.equal(pending, undefined);
assert.equal(nodes['ascii-status'].textContent, 'Complete');
assert(!/\b(fetch|XMLHttpRequest|WebSocket)\b/.test(source));
console.log('PASS: samples, bottom-up frames, replay, cancellation, reduced motion, no network calls');
