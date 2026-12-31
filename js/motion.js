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

  // hover: one pixel frame glides to whichever card the mouse is on; the card itself never moves
  if (matchMedia('(hover: hover)').matches) {
    var CARD = '.one-timeline > li, .one-proj, .cls-quest, .work-card, .cert, .chan, .experience-entry, .trophy-slot, .inv a, .one-more, .home-win, .skill-orb, .tree-node';
    var frame = document.createElement('div'), on = null;
    frame.className = 'hv-frame';
    frame.setAttribute('aria-hidden', 'true');
    document.body.appendChild(frame);
    var place = function () {
      if (!on) return;
      var r = on.getBoundingClientRect();
      frame.style.width = r.width + 16 + 'px'; frame.style.height = r.height + 16 + 'px';
      frame.style.translate = (r.left + scrollX - 8) + 'px ' + (r.top + scrollY - 8) + 'px';
    };
    var leave = function () { on = null; frame.style.opacity = 0; };
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(document.body); // a card that opens keeps its frame
    document.addEventListener('pointerover', function (e) {
      var card = e.target.closest(CARD);
      if (card === on) return;
      if (!card) return leave();
      var fresh = getComputedStyle(frame).opacity === '0'; // appears in place, then glides
      on = card;
      if (fresh) frame.style.transition = 'opacity .25s ease';
      place();
      if (fresh) { void frame.offsetWidth; frame.style.transition = ''; }
      frame.style.opacity = 1;
    });
    document.documentElement.addEventListener('pointerleave', leave);
  }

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
