/* Axis Web Agency — portfolio cards, filters and case-study template */
(function () {
  'use strict';

  var A = window.AXIS;
  if (!A) return;
  var projects = window.AXIS_PROJECTS || [];
  var es = A.esc;

  var CATEGORY_SERVICE = { websites: 'websites', applications: 'applications', automations: 'automation' };
  var CATEGORY_LABEL = { websites: 'Websites', applications: 'Applications', automations: 'Automations' };

  function coverMarkup(project, variant, eager) {
    if (project.cover) {
      var alt = project.coverAlt || (project.placeholder
        ? 'Placeholder image for ' + project.title
        : 'Screenshot from ' + project.title);
      var intrinsicSize = project.coverWidth && project.coverHeight
        ? ' width="' + es(project.coverWidth) + '" height="' + es(project.coverHeight) + '"'
        : '';
      return (
        '<img class="cover" src="' + es(project.cover) + '" alt="' + es(alt) + '"' +
        intrinsicSize +
        (eager ? '' : ' loading="lazy"') + ' decoding="async">'
      );
    }
    return A.coverSVG(project, variant || 0);
  }

  function cardMarkup(project, index) {
    var delay = (index % 3) * 90;
    return (
      '<article class="project-card" data-reveal style="--d:' + delay + 'ms">' +
      '<a class="project-card__link" href="/work/' + encodeURIComponent(project.slug) + '" aria-label="View case study: ' + es(project.title) + '">' +
      '<div class="project-card__cover">' +
      (project.placeholder ? '<span class="chip chip--placeholder">Placeholder</span>' : '') +
      '<span class="project-card__cat">' + es(project.categoryLabel) + '</span>' +
      coverMarkup(project, 0, index < 3) +
      '</div>' +
      '<div class="project-card__body">' +
      '<h3 class="project-card__title">' + es(project.title) + '</h3>' +
      '<p class="project-card__summary">' + es(project.summary) + '</p>' +
      '<div class="project-card__foot">' +
      '<ul class="project-card__tech" aria-label="Technologies">' +
      project.tech.slice(0, 3).map(function (t) { return '<li>' + es(t) + '</li>'; }).join('') +
      '</ul>' +
      '<span class="project-card__more">View case study <span class="arrow-chip"><svg data-icon="arrow" width="12" height="12"></svg></span></span>' +
      '</div>' +
      '</div>' +
      '</a>' +
      '</article>'
    );
  }

  function renderCards(container, list, stagger) {
    container.innerHTML = list.map(function (p, i) { return cardMarkup(p, stagger ? i : 0); }).join('');
    A.hydrateIcons(container);
    A.observeReveals(A.$$('[data-reveal]', container));
  }

  /* ---------------------------------------------------------------------
     Home — featured projects (up to four; set featured: false to hide one)
     --------------------------------------------------------------------- */
  var featuredEl = document.querySelector('[data-featured-projects]');
  if (featuredEl) {
    var featured = projects.filter(function (p) { return p.featured !== false; }).slice(0, 4);
    renderCards(featuredEl, featured, true);
  }

  /* ---------------------------------------------------------------------
     Portfolio page — filterable grid
     --------------------------------------------------------------------- */
  var gridEl = document.querySelector('[data-portfolio-grid]');
  if (gridEl) {
    var filterButtons = A.$$('[data-filter]');
    var countEl = document.querySelector('[data-portfolio-count]');
    var currentFilter = 'all';

    // Allow /portfolio?category=websites deep links.
    function filterFromURL() {
      var requested = new URLSearchParams(window.location.search).get('category');
      return requested && CATEGORY_LABEL[requested] ? requested : 'all';
    }

    function syncFilterURL(filter) {
      var url = new URL(window.location.href);
      if (filter === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', filter);
      var next = url.pathname + url.search + url.hash;
      var current = window.location.pathname + window.location.search + window.location.hash;
      if (next !== current) window.history.pushState({ category: filter }, '', next);
    }

    currentFilter = filterFromURL();

    function applyFilter(filter) {
      currentFilter = filter;
      var list = filter === 'all' ? projects : projects.filter(function (p) { return p.category === filter; });
      filterButtons.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === filter ? 'true' : 'false');
      });
      if (list.length) {
        renderCards(gridEl, list, true);
      } else {
        gridEl.innerHTML =
          '<div class="empty-state"><strong>Nothing here yet</strong>' +
          'New ' + (CATEGORY_LABEL[filter] || '').toLowerCase() + ' projects will be added as they are completed. ' +
          'In the meantime, tell us what you are planning.</div>';
      }
      if (countEl) {
        countEl.textContent =
          'Showing ' + list.length + ' of ' + projects.length + ' ' + (projects.length === 1 ? 'project' : 'projects');
      }
      // Keep new cards from staying stuck if the observer is unavailable.
      A.observeReveals(A.$$('[data-reveal]', gridEl));
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        syncFilterURL(filter);
        applyFilter(filter);
      });
    });

    window.addEventListener('popstate', function () {
      applyFilter(filterFromURL());
    });

    // Show counts on the filter buttons.
    filterButtons.forEach(function (btn) {
      var f = btn.getAttribute('data-filter');
      var count = f === 'all' ? projects.length : projects.filter(function (p) { return p.category === f; }).length;
      var badge = btn.querySelector('.pill-btn__count');
      if (badge) badge.textContent = String(count);
    });

    applyFilter(currentFilter);
  }

  /* ---------------------------------------------------------------------
     Case-study page (/work/<slug>)
     --------------------------------------------------------------------- */
  var caseRoot = document.querySelector('[data-case-study]');
  if (caseRoot) {
    var slug = '';
    try {
      slug = decodeURIComponent(window.location.pathname.replace(/\/+$/, '').split('/').pop() || '');
    } catch (err) {
      slug = '';
    }
    var idx = projects.findIndex(function (p) { return p.slug === slug; });
    var project = idx >= 0 ? projects[idx] : null;

    if (!project) {
      document.title = 'Case study not found — Axis Web Agency';
      caseRoot.innerHTML =
        '<section class="case-error container">' +
        '<h1>Case study not found</h1>' +
        '<p>That project link does not match anything in our portfolio yet. It may have been renamed or removed.</p>' +
        '<a class="btn btn--primary" href="/portfolio">Back to all work <span class="arrow-chip"><svg data-icon="arrow" width="12" height="12"></svg></span></a>' +
        '</section>';
      A.hydrateIcons(caseRoot);
    } else {
      document.title = project.title + ' — Axis Web Agency';
      // Point canonical + og:url at this specific case study.
      var caseUrl = window.location.origin + '/work/' + encodeURIComponent(project.slug);
      var canon = document.querySelector('link[data-dynamic-canonical]');
      if (canon) canon.setAttribute('href', caseUrl);
      var ogUrl = document.querySelector('meta[data-dynamic-og-url]');
      if (ogUrl) ogUrl.setAttribute('content', caseUrl);
      var next = projects[(idx + 1) % projects.length];
      var serviceId = CATEGORY_SERVICE[project.category] || '';
      var contactHref = '/contact?service=' + encodeURIComponent(serviceId);
      var up = ' <span class="arrow-chip"><svg data-icon="arrow" width="12" height="12"></svg></span>';

      var screens = (project.screenshots && project.screenshots.length
        ? project.screenshots
        : [{ label: project.title + ' — visual', variant: 1 }]
      )
        .map(function (shot, i) {
          return (
            '<figure class="case-screen">' +
            '<div class="case-screen__frame">' + coverMarkup(project, shot.variant || i + 1, false) + '</div>' +
            '<figcaption>' + es(shot.label) + '</figcaption>' +
            '</figure>'
          );
        })
        .join('');

      caseRoot.innerHTML =
        '<header class="case-hero"><div class="container">' +
        '<a class="breadcrumb" href="/portfolio"><svg data-icon="arrow-left" width="13" height="13"></svg> All work</a>' +
        '<div class="case-meta">' +
        '<span class="chip chip--outline">' + es(project.categoryLabel) + '</span>' +
        (project.placeholder ? '<span class="chip chip--placeholder">Placeholder case study</span>' : '') +
        '</div>' +
        '<h1 class="display case-hero__title">' + es(project.title) + '</h1>' +
        '<p class="case-hero__summary">' + es(project.description) + '</p>' +
        '<div class="case-hero__foot">' +
        '<ul class="case-hero__tech" aria-label="Technologies">' +
        project.tech.map(function (t) { return '<li>' + es(t) + '</li>'; }).join('') +
        '</ul>' +
        (project.liveUrl
          ? '<a class="btn btn--primary" href="' + es(project.liveUrl) + '" target="_blank" rel="noopener noreferrer">Visit live project' + up + '</a>'
          : '') +
        '</div>' +
        '</div></header>' +

        '<div class="container"><div class="case-cover">' +
        (project.placeholder ? '<span class="chip chip--placeholder">Placeholder visual</span>' : '') +
        coverMarkup(project, 0, true) +
        '</div></div>' +

        '<div class="container case-grid">' +
        '<aside class="case-facts">' +
        '<dl>' +
        '<dt>Service</dt><dd>' + es(project.categoryLabel) + '</dd>' +
        '<dt>Built for</dt><dd>' + es(project.client || (project.placeholder ? 'Sample project' : '—')) + '</dd>' +
        '<dt>Status</dt><dd>' + es(project.status || (project.placeholder ? 'Sample case study (placeholder)' : 'Live project')) + '</dd>' +
        '</dl>' +
        (project.liveUrl
          ? ''
          : '<span class="case-facts__disabled">No live link for this sample. Set <code>liveUrl</code> in the project entry when the real site is available.</span>') +
        '<a class="btn btn--accent" href="' + contactHref + '">Start a similar project <span class="arrow-chip"><svg data-icon="arrow" width="12" height="12"></svg></span></a>' +
        '</aside>' +

        '<div class="case-body">' +
        (project.placeholder
          ? '<div class="placeholder-note"><span><strong>This is a placeholder case study.</strong> It shows how real projects will be presented. Replace the title, text, screenshots and link in <code>assets/js/data.js</code>, then set <code>placeholder: false</code>.</span></div>'
          : '') +
        '<section class="case-block"><h2>Overview</h2><p>' + es(project.overview) + '</p></section>' +
        '<section class="case-block"><h2>Problem and requirements</h2><ul class="tick-list">' +
        project.problem.map(function (p) { return '<li>' + es(p) + '</li>'; }).join('') +
        '</ul></section>' +
        '<section class="case-block"><h2>What Axis built</h2><p>' + es(project.solution) + '</p></section>' +
        '<section class="case-block"><h2>Key features</h2><ul class="case-features">' +
        project.features.map(function (f) { return '<li>' + es(f) + '</li>'; }).join('') +
        '</ul></section>' +
        '<section class="case-block"><h2>Technologies and approach</h2><ul class="svc-chips">' +
        project.tech.map(function (t) { return '<li>' + es(t) + '</li>'; }).join('') +
        '</ul></section>' +
        '<section class="case-block"><h2>Screens</h2><div class="case-screens">' + screens + '</div></section>' +
        '</div>' +
        '</div>' +

        '<div class="container"><div class="case-next">' +
        '<div><p class="case-next__label">Next project</p>' +
        '<a class="case-next__title" href="/work/' + encodeURIComponent(next.slug) + '">' + es(next.title) + '</a></div>' +
        '<a class="btn btn--ghost" href="/work/' + encodeURIComponent(next.slug) + '">View next case study' + up + '</a>' +
        '</div></div>';

      A.hydrateIcons(caseRoot);
    }
  }
})();
