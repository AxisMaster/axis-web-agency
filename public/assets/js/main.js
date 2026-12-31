/* Axis Web Agency — shared progressive enhancements (icons, config hydration, mobile menu, reveals) */
(function () {
  'use strict';

  var html = document.documentElement;
  var cfg = window.AXIS_CONFIG || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------------------------------------------------------------
     Icons (inline SVG, stroke/fill inherit currentColor)
     --------------------------------------------------------------------- */
  var ICONS = {
    arrow:
      '<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    'arrow-down':
      '<path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    'arrow-left':
      '<path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    'arrow-right':
      '<path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    close:
      '<path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    external:
      '<path d="M6 3.5h6.5V10M12.5 3.5 4 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    mail:
      '<rect x="2" y="4" width="12" height="8" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="m2.8 5 5.2 4 5.2-4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    check:
      '<path d="m3 8.4 3.2 3.1L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    whatsapp:
      '<path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.78-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.03 1.02-1.03 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.42-.08-.12-.28-.2-.57-.34M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.43 9.89-9.88 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4Z"/>',
  };

  var ICON_VIEWBOX = { whatsapp: '0 0 24 24' };

  function iconSvg(name, size) {
    var s = size || 16;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="' + (ICON_VIEWBOX[name] || '0 0 16 16') + '" aria-hidden="true" focusable="false">' +
      (ICONS[name] || '') +
      '</svg>'
    );
  }

  function waUrl(text) {
    var digits = String(cfg.whatsappNumber || '917408775410').replace(/\D/g, '');
    var msg = text || cfg.whatsappMessage || '';
    return 'https://wa.me/' + digits + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }

  var revealIO = null;

  function hydrateIcons(root) {
    $$('svg[data-icon]', root).forEach(function (svg) {
      var name = svg.getAttribute('data-icon');
      if (ICONS[name]) {
        svg.setAttribute('viewBox', ICON_VIEWBOX[name] || '0 0 16 16');
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        svg.innerHTML = ICONS[name];
      }
    });
  }

  function observeReveals(elements) {
    if (!elements || !elements.length) return;
    if (reduceMotion || !('IntersectionObserver' in window) || !revealIO) {
      elements.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    elements.forEach(function (el) { revealIO.observe(el); });
  }

  window.AXIS = {
    icons: ICONS,
    icon: iconSvg,
    waUrl: waUrl,
    esc: esc,
    $: $,
    $$: $$,
    clamp: clamp,
    hydrateIcons: hydrateIcons,
    observeReveals: observeReveals,
  };

  /* ---------------------------------------------------------------------
     Fonts gate
     --------------------------------------------------------------------- */
  function fontsReady() {
    html.classList.add('fonts-ready');
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fontsReady).catch(fontsReady);
  } else {
    fontsReady();
  }
  window.setTimeout(fontsReady, 1300);

  hydrateIcons(document);

  /* ---------------------------------------------------------------------
     Config-driven hydration (static HTML already holds exact live values)
     --------------------------------------------------------------------- */
  $$('[data-wa]').forEach(function (el) {
    el.setAttribute('href', waUrl(el.getAttribute('data-wa-text') || ''));
    if (el.tagName === 'A') {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  });
  $$('[data-config-whatsapp-display]').forEach(function (el) {
    if (cfg.whatsappDisplay) el.textContent = cfg.whatsappDisplay;
  });
  $$('[data-config-email]').forEach(function (el) {
    if (cfg.email) el.textContent = cfg.email;
  });
  $$('[data-config-email-link]').forEach(function (el) {
    if (cfg.email) el.setAttribute('href', 'mailto:' + cfg.email);
  });
  $$('[data-socials]').forEach(function (list) {
    if (!Array.isArray(cfg.socials) || !cfg.socials.length) return;
    list.innerHTML = cfg.socials
      .map(function (s) {
        var attrs = s.placeholder
          ? ' data-placeholder-link aria-disabled="true"'
          : ' target="_blank" rel="noopener noreferrer"';
        return '<li><a href="' + esc(s.url || '#') + '"' + attrs + '>' + esc(s.label) + '</a></li>';
      })
      .join('');
  });
  $$('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
  $$('[data-placeholder-link]').forEach(function (el) {
    el.setAttribute('aria-disabled', 'true');
    el.addEventListener('click', function (e) {
      e.preventDefault();
    });
  });

  /* ---------------------------------------------------------------------
     Header state on scroll
     --------------------------------------------------------------------- */
  var header = $('.site-header');
  if (header) {
    var onHeaderScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onHeaderScroll();
    window.addEventListener('scroll', onHeaderScroll, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Mobile menu (keyboard focus trap + Escape close)
     --------------------------------------------------------------------- */
  var menu = $('#mobile-menu');
  var menuToggle = $('#nav-toggle');
  var menuClose = $('#menu-close');
  var lastFocus = null;

  function openMenu() {
    if (!menu) return;
    lastFocus = document.activeElement;
    menu.hidden = false;
    window.requestAnimationFrame(function () {
      menu.classList.add('is-open');
    });
    document.body.classList.add('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    var first = $('a, button', menu);
    if (first) first.focus();
  }
  function closeMenu(restoreFocus) {
    if (!menu || menu.hidden) return;
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    window.setTimeout(function () {
      menu.hidden = true;
    }, 360);
    if (restoreFocus !== false) {
      var target = menuToggle || lastFocus;
      if (target && target.focus) target.focus();
    }
  }
  if (menu && menuToggle) {
    menuToggle.addEventListener('click', openMenu);
    if (menuClose) menuClose.addEventListener('click', function () { closeMenu(true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) closeMenu(true);
      if (e.key === 'Tab' && !menu.hidden) {
        var focusables = $$('a[href], button:not([disabled])', menu).filter(function (el) {
          return el.offsetParent !== null;
        });
        if (!focusables.length) return;
        var firstEl = focusables[0];
        var lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && !menu.hidden) closeMenu(false);
    });
  }

  /* ---------------------------------------------------------------------
     Optional viewport reveals (only activates on elements marked data-reveal)
     --------------------------------------------------------------------- */
  var revealEls = $$('[data-reveal]');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      revealIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealIO.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      revealEls.forEach(function (el) { revealIO.observe(el); });
    }
  }
})();
