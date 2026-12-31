/* Shared motion helpers (styles live in css/motion.css): blocks gliding in on scroll, floating pixels,
   and the cursor trail. Page changes are plain CSS (@view-transition). */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // blocks that pop in; elements already handled by older reveal code (.reveal / .one-reveal) are skipped
  var POP = ['.page-banner', '.section-title', '.one-proj', '.one-timeline > li', '.tree-br', '.trophy-slot', '.one-more',
             '.cls-quest', '.cls-badges li', '.chan', '.term', '.work-card', '.project-browser', '.cert', '.honor-item',
             '.experience-entry', '.skill-search', '.skill-toolbar', '.skill-garden', '.skill-dialogue',
             '.one-tabs', '.one-school', '.tree-top', '.tree-core', '.trophy-case-top', '.cls-sheet-top', '.cls-h'].join(',');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      var i = 0;
      entries.forEach(function (e) {
        var el = e.target;
        if (e.isIntersecting) {
          el.style.setProperty('--m-d', Math.min(i++, 5) * 0.03 + 's'); // stagger blocks that arrive together
          el.classList.add('m-in');
          io.unobserve(el); // once is enough: scrolling back stays calm
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 40px 0px' });
    [].forEach.call(document.querySelectorAll(POP), function (el) {
      if (el.closest('.reveal, .cls-gate, dialog')) return;
      el.classList.add('m-pop');
      io.observe(el);
    });
  }

  // ambient pixel motes drifting up behind everything
  var motes = document.createElement('div');
  motes.className = 'm-motes';
  motes.setAttribute('aria-hidden', 'true');
  for (var m = 0; m < 14; m++) {
    var dot = document.createElement('i');
    dot.style.left = Math.random() * 100 + '%';
    dot.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    dot.style.animationDuration = 14 + Math.random() * 14 + 's';
    dot.style.animationDelay = -Math.random() * 28 + 's';
    motes.appendChild(dot);
  }
  document.body.appendChild(motes);

  // every few seconds a random visible icon or sticker does a little wiggle
  var WIGGLE = '[data-item], .work-icon, .trophy-object, .one-sticker, .cls-sprite, .tag';
  setInterval(function () {
    if (document.hidden) return;
    var seen = [].filter.call(document.querySelectorAll(WIGGLE), function (el) {
      var r = el.getBoundingClientRect();
      return r.width && r.bottom > 0 && r.top < innerHeight && !el.closest('dialog:not([open]), [hidden]');
    });
    var el = seen[Math.floor(Math.random() * seen.length)];
    if (!el) return;
    el.classList.remove('m-wiggle'); void el.offsetWidth; el.classList.add('m-wiggle');
    el.addEventListener('animationend', function () { el.classList.remove('m-wiggle'); }, { once: true });
  }, 2200);

  // cursor trail: small pixels pop off the pointer as it moves (mouse only, throttled)
  if (matchMedia('(pointer: fine)').matches) {
    var COLORS = ['var(--accent)', 'var(--cyan)', 'var(--amber)', 'var(--purple)'], last = 0;
    document.addEventListener('pointermove', function (e) {
      var now = e.timeStamp;
      if (now - last < 40 || e.target.closest('p, h1, h2, h3, h4, li, a, button, input, textarea, article, dialog')) return; // never over things to read
      last = now;
      var s = document.createElement('i');
      s.className = 'm-spark';
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      s.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
      s.style.setProperty('--sx', (Math.random() * 24 - 12) + 'px');
      s.style.setProperty('--sy', (Math.random() * 20 + 6) + 'px');
      document.body.appendChild(s);
      s.addEventListener('animationend', function () { s.remove(); });
    }, { passive: true });
  }
})();
