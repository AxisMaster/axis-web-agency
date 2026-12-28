/* Axis Web Agency — Services page (rendered from AXIS_SERVICES for easy editing) */
(function () {
  'use strict';

  var A = window.AXIS;
  if (!A) return;
  var services = window.AXIS_SERVICES || [];
  var indexEl = document.querySelector('[data-services-index]');
  var rootEl = document.querySelector('[data-services]');
  if (!rootEl) return;
  var es = A.esc;
  var up = ' <span class="arrow-chip"><svg data-icon="arrow" width="12" height="12"></svg></span>';

  function list(items, cls) {
    return (
      '<ul class="' + (cls || 'tick-list') + '">' +
      items.map(function (item) { return '<li>' + es(item) + '</li>'; }).join('') +
      '</ul>'
    );
  }

  if (indexEl) {
    indexEl.innerHTML = services
      .map(function (s) {
        return (
          '<a class="pill-btn" href="#' + es(s.id) + '">' +
          '<span class="pill-btn__axis" aria-hidden="true">' + es(s.axis) + '</span>' + es(s.navLabel) +
          '</a>'
        );
      })
      .join('');
  }

  rootEl.innerHTML = services
    .map(function (s, i) {
      var waText = "Hi Axis, I'd like to talk about " + s.navLabel.toLowerCase() + ' for my business.';
      return (
        '<section class="service-section" id="' + es(s.id) + '" aria-labelledby="' + es(s.id) + '-title" data-reveal style="--d:' + i * 60 + 'ms">' +
        '<div class="container service-layout">' +
        '<aside class="service-aside">' +
        '<div class="service-aside__axis">' +
        '<span class="service-aside__letter" aria-hidden="true">' + es(s.axis) + '</span>' +
        '<p class="service-aside__meaning"><strong id="' + es(s.id) + '-title">' + es(s.name) + '</strong>Axis ' + es(s.axis) + ' — ' + es(s.axisMeaning) + '</p>' +
        '</div>' +
        '<p class="service-aside__lead">' + es(s.short) + '</p>' +
        '<ul class="svc-chips" aria-label="Highlights">' +
        s.tags.map(function (t) { return '<li>' + es(t) + '</li>'; }).join('') +
        '</ul>' +
        '<a class="btn btn--accent" href="/contact?service=' + encodeURIComponent(s.id) + '">' + es(s.cta) + up + '</a>' +
        '<a class="btn btn--ghost" href="#" data-wa data-wa-text="' + es(waText) + '">Ask on WhatsApp' + up + '</a>' +
        '</aside>' +

        '<div class="service-body">' +
        '<div class="svc-block">' +
        '<h3 class="svc-block__title">What it is</h3>' +
        s.what.map(function (p) { return '<p>' + es(p) + '</p>'; }).join('') +
        '</div>' +

        '<div class="svc-cols">' +
        '<div class="svc-block"><h3 class="svc-block__title">Who needs it</h3>' + list(s.who) + '</div>' +
        '<div class="svc-block"><h3 class="svc-block__title">Problems it solves</h3>' + list(s.problems, 'tick-list tick-list--muted') + '</div>' +
        '</div>' +

        '<div class="svc-block">' +
        '<h3 class="svc-block__title">Available solutions</h3>' +
        '<ul class="svc-chips">' + s.solutions.map(function (t) { return '<li>' + es(t) + '</li>'; }).join('') + '</ul>' +
        '</div>' +

        '<div class="svc-block">' +
        '<h3 class="svc-block__title">' + es(s.receiveLabel) + '</h3>' +
        '<p class="svc-block__note">' + es(s.receiveNote) + '</p>' +
        list(s.receive) +
        '</div>' +

        '<div class="svc-cols">' +
        '<div class="svc-block">' +
        '<h3 class="svc-block__title">Optional add-ons</h3>' +
        '<p class="svc-block__note">Only what your project actually needs — nothing is added by default.</p>' +
        list(s.optional, 'tick-list tick-list--muted') +
        '</div>' +
        '<div class="svc-block">' +
        '<h3 class="svc-block__title">Recurring costs to plan for</h3>' +
        '<p class="svc-block__note">' + es(s.recurringNote) + '</p>' +
        '</div>' +
        '</div>' +

        '<div class="svc-block">' +
        '<a class="btn btn--light" href="/contact?service=' + encodeURIComponent(s.id) + '">' + es(s.cta) + up + '</a>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    })
    .join('');

  A.hydrateIcons(rootEl);
  A.hydrateIcons(indexEl || document.createElement('div'));
  A.$$('[data-wa]', rootEl).forEach(function (el) {
    el.setAttribute('href', A.waUrl(el.getAttribute('data-wa-text') || ''));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });
  A.observeReveals(A.$$('[data-reveal]', rootEl));
})();
