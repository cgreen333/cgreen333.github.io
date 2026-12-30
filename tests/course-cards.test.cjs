'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const buttons = ['all', 'java', 'cpp', 'python'].map(filter => ({ dataset: { filter }, attrs: {}, setAttribute(k,v) { this.attrs[k]=v; } }));
function control() { return { hidden: true, value: '', listeners: {}, addEventListener(k,f) { this.listeners[k]=f; }, fire(k,event) { this.listeners[k](event); }, focus() { this.focused=true; } }; }
const cards = [...html.matchAll(/<article class="demo-card" data-language="(.*?)">([\s\S]*?)<\/article>/g)].map(([,language,body]) => ({ dataset: { language }, textContent: body.replace(/<[^>]*>/g,''), hidden: false, link: { focus() { this.focused=true; } }, querySelector() { return this.link; } }));
assert.equal(cards.length,17);
const filters=control(),search=control(),more=control(),empty=control(),status=control(),clear=control(),controls=control();
filters.querySelectorAll=()=>buttons;
const nodes={'.gallery-controls':controls,'.filters':filters,'#project-search':search,'#show-more-labs':more,'.gallery-empty':empty,'#filter-status':status,'#clear-lab-search':clear};
const gallery={querySelector:q=>nodes[q],querySelectorAll:()=>cards};
const script=fs.readFileSync(path.join(root,'script.js'),'utf8');
vm.runInNewContext(script.slice(script.indexOf('// Keep discovery')), {document:{querySelector:()=>gallery}});
const visible=()=>cards.filter(c=>!c.hidden);
function filter(name) { const button=buttons.find(b=>b.dataset.filter===name);filters.fire('click',{target:{closest:()=>button}}); }
function query(value) { search.value=value; search.fire('input'); }
assert.equal(controls.hidden,false);assert.equal(visible().length,6);assert.equal(more.hidden,false);
more.fire('click');assert.equal(visible().length,17);assert.equal(more.hidden,true);assert(cards[6].link.focused);
filter('java');assert.equal(visible().length,11);assert(visible().every(c=>c.dataset.language==='java'));
query('BFS');assert.equal(visible().length,1);assert(visible()[0].textContent.includes('Graph traversal'));
filter('cpp');assert.equal(visible().length,0);assert.equal(empty.hidden,false);assert.equal(status.textContent,'0 entries found.');
clear.fire('click');assert.equal(visible().length,6);assert(search.focused);assert.equal(buttons[0].attrs['aria-pressed'],'true');
query('  QUEUE  ');assert(visible().length>=2);assert(visible().every(c=>/queue/i.test(c.textContent)));
query('');filter('python');assert.equal(visible().length,1);assert(visible()[0].textContent.includes('Calculus'));
filter('cpp');assert.equal(visible().length,5);assert.equal(more.hidden,true);
assert(html.includes('href="csce145.html"'));assert(html.includes('href="csce240.html"'));assert(html.includes('href="python-calculus.html"'));
console.log('PASS: 17 gallery entries; progressive reveal and focus; combined language/search; empty state; clear/reset; collection links');
