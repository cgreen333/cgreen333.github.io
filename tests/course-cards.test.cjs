'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.equal((html.match(/class="course-card-main"/g) || []).length, 3);
assert(html.includes('theme.css?v=independent-cards-3'));
assert(html.includes('script.js?v=independent-cards-3'));
function card(height, top = 0) {
  const properties = new Map();
  return {
    hidden: false, offsetTop: top, naturalHeight: height, detailHeight: 0,
    style: { removeProperty: key => properties.delete(key), setProperty: (key, value) => properties.set(key, value) },
    querySelector(selector) {
      assert.equal(selector, '.course-card-main');
      return { get offsetHeight() { return Math.max(height, parseInt(properties.get('--course-overview-height')) || 0); } };
    },
    get offsetHeight() { return Math.max(height, parseInt(properties.get('--course-overview-height')) || 0) + this.detailHeight; },
    get matchedHeight() { return properties.get('--course-overview-height'); }
  };
}
const cards = [card(280), card(240), card(260)];
const grid = { querySelectorAll: () => cards };
let frame = 0, pending, observer, runs = 0;
const context = {
  document: { querySelectorAll: () => [grid] }, filters: null,
  requestAnimationFrame: callback => { pending = () => { runs++; callback(); }; return ++frame; },
  cancelAnimationFrame: () => { pending = undefined; },
  window: { ResizeObserver: true },
  ResizeObserver: class { constructor(callback) { observer = callback; } observe() {} }
};
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
vm.runInNewContext(script.slice(script.indexOf('// Match only the overviews')), context);
pending();
assert(cards.every(card => card.matchedHeight === '280px'));
observer([{ target: grid, contentRect: { width: 1160 } }]); pending();
const before = runs;
const neighboringHeights = cards.slice(0, 2).map(card => card.offsetHeight);
cards[2].detailHeight = 400;
observer([{ target: grid, contentRect: { width: 1160 } }]);
assert.equal(runs, before, 'Opening details must not schedule neighbor layout changes');
assert.deepEqual(cards.slice(0, 2).map(card => card.offsetHeight), neighboringHeights);
context.alignCourseOverviews();
assert(cards.every(card => card.matchedHeight === '280px'), 'Even an explicit reflow must exclude expanded content');
// A full-width card belongs to its own row after the responsive column change.
cards[2].offsetTop = 500;
observer([{ target: grid, contentRect: { width: 800 } }]); pending();
assert.equal(cards[2].matchedHeight, '260px');
// Filtered cards must not influence visible rows.
cards[0].hidden = true;
context.alignCourseOverviews();
assert.equal(cards[1].matchedHeight, '240px');
assert.equal(cards[0].matchedHeight, undefined);
console.log('PASS: overview alignment excludes disclosures, expansion leaves neighbors unchanged, responsive rows and filtering recalculate independently');
