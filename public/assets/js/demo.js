/* Harbourline Immigration Practice — Demo progressive enhancements (local only) */
(function () {
  'use strict';

  var html = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  /* Fonts gate with fail-safe timeout so entrance animations never stall */
  function markFontsReady() {
    html.classList.add('fonts-ready');
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(markFontsReady).catch(markFontsReady);
  } else {
    markFontsReady();
  }
  window.setTimeout(markFontsReady, 1200);

  /* Release transforms after entrance animations finish so hover stays crisp */
  document.querySelectorAll('.enter').forEach(function (el) {
    el.addEventListener('animationend', function () {
      el.classList.add('is-done');
    }, { once: true });
  });
  window.setTimeout(function () {
    document.querySelectorAll('.enter').forEach(function (el) {
      el.classList.add('is-done');
    });
  }, 1600);

  /* Header state on scroll */
  var header = document.querySelector('.firm-header');
  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  updateHeader();

  /* Accessible mobile drawer with Escape close & focus trap */
  var toggle = document.querySelector('[data-demo-menu-toggle]');
  var mobileNav = document.querySelector('[data-demo-mobile-nav]');
  function closeMobileNav(restoreFocus) {
    if (!toggle || !mobileNav || mobileNav.hidden) return;
    mobileNav.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (restoreFocus) toggle.focus();
  }
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMobileNav(false);
      } else {
        mobileNav.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
        var first = mobileNav.querySelector('a');
        if (first) first.focus();
      }
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeMobileNav(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileNav.hidden) closeMobileNav(true);
      if (e.key === 'Tab' && !mobileNav.hidden) {
        var links = Array.prototype.slice.call(mobileNav.querySelectorAll('a[href]'));
        if (!links.length) return;
        var first = links[0];
        var last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          toggle.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          toggle.focus();
        }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 920) closeMobileNav(false);
    });
  }

  /* Signature scroll interaction: quiet word-by-word illumination on dark band */
  var statement = document.querySelector('[data-statement]');
  var statementWords = [];
  if (statement && !reduceMotion) {
    var tokens = statement.textContent.trim().split(/\s+/);
    statement.innerHTML = tokens
      .map(function (w) { return '<span class="w">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; })
      .join(' ');
    statementWords = Array.prototype.slice.call(statement.querySelectorAll('.w'));
  }

  function updateStatement() {
    if (!statement || !statementWords.length || reduceMotion) return;
    var rect = statement.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var start = vh * 0.88;
    var span = rect.height + vh * 0.36;
    var progress = clamp((start - rect.top) / span, 0, 1);
    var n = statementWords.length;
    var soft = 4;
    for (var i = 0; i < n; i++) {
      var t = clamp((progress * (n + soft) - i) / soft, 0, 1);
      statementWords[i].style.opacity = (0.34 + 0.66 * t).toFixed(3);
    }
  }

  /* Scroll-driven progress hairline on 3-step process rail */
  var rail = document.querySelector('[data-process-rail]');
  function updateRail() {
    if (!rail) return;
    if (reduceMotion) {
      rail.style.setProperty('--progress', '1');
      return;
    }
    var rect = rail.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var progress = clamp((vh * 0.85 - rect.top) / (rect.height + vh * 0.25), 0.15, 1);
    rail.style.setProperty('--progress', progress.toFixed(3));
  }

  /* Single rAF-throttled scroll listener */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateHeader();
      updateStatement();
      updateRail();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateStatement();
  updateRail();

  /* Reveal-once observer for below-the-fold blocks */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (reveals.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* Pathway accordion links pre-select the matching radio pill in the form */
  document.querySelectorAll('[data-select-pathway]').forEach(function (link) {
    link.addEventListener('click', function () {
      var value = link.getAttribute('data-select-pathway');
      var radio = document.querySelector('input[name="pathway"][value="' + value + '"]');
      if (radio) radio.checked = true;
    });
  });

  /* Local-only demo consultation form (zero data transmitted or stored) */
  var form = document.querySelector('[data-demo-form]');
  var status = document.querySelector('[data-demo-status]');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name ? form.elements.name.value.trim() : '';
      var email = form.elements.email ? form.elements.email.value.trim() : '';
      var message = form.elements.message ? form.elements.message.value.trim() : '';

      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.length < 8) {
        status.hidden = false;
        status.className = 'demo-status is-error';
        status.setAttribute('role', 'alert');
        status.textContent =
          'Enter your name, a valid email address, and a short non-sensitive note (at least 8 characters).';
        return;
      }

      var chosen = form.querySelector('input[name="pathway"]:checked');
      var chosenLabel = chosen ? chosen.parentNode.textContent.trim() : 'Not sure yet';
      status.hidden = false;
      status.className = 'demo-status';
      status.setAttribute('role', 'status');
      status.textContent =
        'Demo confirmation preview for "' + chosenLabel + '". Nothing was sent or stored because Harbourline Immigration Practice is a fictional example.';
      form.reset();
      var defaultRadio = form.querySelector('input[name="pathway"][value="family"]');
      if (defaultRadio) defaultRadio.checked = true;
      status.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();
