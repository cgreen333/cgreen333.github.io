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
assert.equal(cpp, 19);
const crypto=require('crypto');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'coursework/csce240/source-manifest.json'),'utf8'));
assert.equal(manifest.original_submissions.length,16);
assert.equal(manifest.instructor_files.length,70);
assert.equal(manifest.support_files.length,3);
for(const f of [...manifest.original_submissions,...manifest.instructor_files,...manifest.support_files]){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f.path))).digest('hex'),f.sha256,f.path);}
const quality=JSON.parse(fs.readFileSync(path.join(root,'cpp-quality.json'),'utf8'));
assert.equal(quality.lint.length,19);assert(quality.lint.every(f=>f.errors===0));
for(const f of quality.lint){const file=path.join(root,'coursework/csce240',f.assignment,'reviewed',f.file);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),f.sha256);}
assert.equal(quality.functional.length,27);assert(quality.functional.every(f=>f.passed));
assert.equal(quality.sanitizers.length,8);assert(quality.sanitizers.every(f=>f.passed));
assert.equal(quality.array_ownership.length,6);assert(quality.array_ownership.every(f=>f.passed&&f.outstanding_arrays===0));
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
    if (url.hash && target.endsWith('.html')) assert(ids.get(target)?.includes(decodeURIComponent(url.hash.slice(1))), `${doc}: ${match[1]}`);
    else if(url.hash) assert(target.endsWith('.pdf') && url.hash==='#view=FitH', `${doc}: ${match[1]}`);
    if (target === 'lab.html' && url.searchParams.has('demo')) assert(catalog.some(d => d.id === url.searchParams.get('demo')));
  }
}
console.log('PASS: 16 labs; 34 Java and 19 C++ catalog sources match downloads; 16 original submissions and 70 instructor files preserved; reviewed hashes match verification report; local URLs, lab IDs, and page anchors resolve');
