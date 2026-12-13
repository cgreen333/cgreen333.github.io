const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const root = path.join(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'lab-data.js'), 'utf8'), context);
const catalog = context.window.LAB_CATALOG;
assert.equal(catalog.length, 16);
assert.equal(catalog.filter(d => d.course === 'CSCE 145').length, 11);
assert.equal(catalog.filter(d => d.course === 'CSCE 240').length, 5);
let java = 0, cpp = 0;
for (const demo of catalog) {
  for (const file of Object.values(demo.files)) {
    assert.equal(fs.readFileSync(path.join(root, file.path), 'utf8'), file.code, file.path);
    if (demo.course === 'CSCE 145') java++; else cpp++;
  }
}
assert.equal(java, 34);
assert.equal(cpp, 16);
const preserved = new Set(['files/statement.pdf', 'files/Affinity_DOC.pdf', 'files/Sketches_DOC.pdf']);
const docs = fs.readdirSync(root).filter(p => p.endsWith('.html'));
const ids = new Map(docs.map(p => [p, [...fs.readFileSync(path.join(root, p), 'utf8').matchAll(/\bid="([^"]+)"/g)].map(m => m[1])]));
for (const [doc, found] of ids) assert.equal(new Set(found).size, found.length, `Duplicate IDs: ${doc}`);
for (const doc of docs) {
  const text = fs.readFileSync(path.join(root, doc), 'utf8');
  assert(/<html lang="en">/.test(text), `Language metadata: ${doc}`);
  for (const match of text.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), `https://portfolio.test/${doc}`);
    if (url.origin !== 'https://portfolio.test') continue;
    const target = decodeURIComponent(url.pathname.slice(1));
    assert(fs.existsSync(path.join(root, target)) || preserved.has(target), `${doc}: ${match[1]}`);
    if (url.hash) assert(ids.get(target)?.includes(decodeURIComponent(url.hash.slice(1))), `${doc}: ${match[1]}`);
    if (target === 'lab.html' && url.searchParams.has('demo')) assert(catalog.some(d => d.id === url.searchParams.get('demo')));
  }
}
console.log('PASS: 16 labs; 34 Java and 16 C++ catalog sources match original downloads; local URLs, lab IDs, and page anchors resolve');
