'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menuButton && navigation) {
  document.body.classList.add('menu-enhanced');
  menuButton.hidden = false;
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
}

const filters = document.querySelector('.filters');
const courseCards = [...document.querySelectorAll('[data-language]')];
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const selected = button.dataset.filter;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    courseCards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.language !== selected; });
    document.querySelector('#filter-status').textContent = `${courseCards.filter(card => !card.hidden).length} courses shown.`;
  });
}

if ('IntersectionObserver' in window) {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.documentElement.classList.add('motion-ready');
    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
  }
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation?.querySelectorAll('a').forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-10% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
}

const copyButton = document.querySelector('#copy-email');
if (copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText('greenhceily@gmail.com');
      status.textContent = 'Email address copied.';
      copyButton.textContent = 'Copied!';
      window.setTimeout(() => { copyButton.textContent = 'Copy email'; }, 2500);
    } catch {
      status.textContent = 'Could not copy. Use the email link to get in touch.';
    }
  });
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());


// Match only the overviews in each grid row. Open details never enter the measurement.
const courseGrids = [...document.querySelectorAll('.course-grid')];
function alignCourseOverviews() {
  for (const grid of courseGrids) {
    const cards = [...grid.querySelectorAll('.course-card')];
    cards.forEach(card => card.style.removeProperty('--course-overview-height'));
    const rows = new Map();
    for (const card of cards) {
      if (card.hidden) continue;
      const overview = card.querySelector('.course-card-main');
      if (!overview) continue;
      const top = card.offsetTop;
      if (!rows.has(top)) rows.set(top, []);
      rows.get(top).push({ card, height: overview.offsetHeight });
    }
    for (const row of rows.values()) {
      const height = Math.max(...row.map(item => item.height));
      row.forEach(({ card }) => card.style.setProperty('--course-overview-height', `${height}px`));
    }
  }
}
let courseLayoutFrame;
function scheduleCourseAlignment() {
  cancelAnimationFrame(courseLayoutFrame);
  courseLayoutFrame = requestAnimationFrame(alignCourseOverviews);
}
if (courseGrids.length) {
  scheduleCourseAlignment();
  document.fonts?.ready.then(scheduleCourseAlignment);
  filters?.addEventListener('click', scheduleCourseAlignment);
  if ('ResizeObserver' in window) {
    const widths = new WeakMap();
    const observer = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        // Opening a disclosure changes height, not width. Leave its neighbors untouched.
        if (widths.get(target) === contentRect.width) continue;
        widths.set(target, contentRect.width);
        scheduleCourseAlignment();
      }
    });
    courseGrids.forEach(grid => observer.observe(grid));
  } else {
    window.addEventListener('resize', scheduleCourseAlignment);
  }
}
