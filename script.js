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


// Keep discovery in one place; filters and search always work together.
const gallery = document.querySelector('.lab-gallery');
if (gallery) {
  const cards = [...gallery.querySelectorAll('.demo-card')];
  const controls = gallery.querySelector('.gallery-controls');
  const filters = gallery.querySelector('.filters');
  const search = gallery.querySelector('#project-search');
  const more = gallery.querySelector('#show-more-labs');
  const empty = gallery.querySelector('.gallery-empty');
  const status = gallery.querySelector('#filter-status');
  let language = 'all', expanded = false;
  function renderGallery() {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = cards.filter(card => (language === 'all' || card.dataset.language === language) && card.textContent.toLocaleLowerCase().includes(query));
    const visible = expanded || language !== 'all' || query ? matches : matches.slice(0, 6);
    cards.forEach(card => { card.hidden = !visible.includes(card); });
    more.hidden = matches.length <= visible.length;
    empty.hidden = matches.length > 0;
    status.textContent = matches.length ? 'Showing ' + visible.length + ' of ' + matches.length + ' ' + (matches.length === 1 ? 'entry' : 'entries') + '.' : '0 entries found.';
  }
  controls.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    language = button.dataset.filter;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    renderGallery();
  });
  search.addEventListener('input', renderGallery);
  more.addEventListener('click', () => {
    expanded = true;
    const firstNew = cards.find(card => card.hidden);
    renderGallery();
    firstNew?.querySelector('a')?.focus({ preventScroll: true });
  });
  gallery.querySelector('#clear-lab-search').addEventListener('click', () => {
    search.value = ''; language = 'all'; expanded = false;
    filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === 'all')));
    renderGallery(); search.focus();
  });
  renderGallery();
}
