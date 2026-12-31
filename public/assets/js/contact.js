/* Axis Web Agency — call request / contact form (validation + submission + fallback) */
(function () {
  'use strict';

  var cfg = window.AXIS_CONFIG || {};
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var statusEl = form.querySelector('[data-form-status]');
  var waFallback = form.querySelector('[data-wa-fallback]');
  var submitBtn = form.querySelector('[data-submit]');
  var submitLabel = form.querySelector('[data-submit-label]');
  var defaultLabel = submitLabel ? submitLabel.textContent : 'Request a free 15-minute call';
  var endpoint = cfg.contactEndpoint || '/api/contact';
  var busy = false;

  var PRACTICE_LABELS = {
    'us-lawyer': 'US immigration lawyer',
    'ca-lawyer': 'Canadian immigration lawyer',
    rcic: 'Licensed immigration consultant (RCIC)',
    other: 'Other',
  };

  function esc(value) {
    return window.AXIS && window.AXIS.esc
      ? window.AXIS.esc(value)
      : String(value == null ? '' : value)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
  }

  function fieldWrap(input) {
    return input.closest('.field');
  }
  function setError(input, message) {
    var wrap = fieldWrap(input);
    if (!wrap) return;
    var errorEl = wrap.querySelector('.field__error');
    wrap.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorEl) errorEl.textContent = message || '';
    if (message && errorEl && errorEl.id) {
      input.setAttribute('aria-describedby', errorEl.id);
    } else if (errorEl && errorEl.id) {
      if (input.name === 'message') {
        input.setAttribute('aria-describedby', 'message-hint sensitive-warning');
      } else {
        input.removeAttribute('aria-describedby');
      }
    }
  }
  function clearErrors() {
    form.querySelectorAll('.field').forEach(function (wrap) {
      wrap.classList.remove('has-error');
      var errorEl = wrap.querySelector('.field__error');
      if (errorEl) errorEl.textContent = '';
      var input = wrap.querySelector('input, select, textarea');
      if (input) input.removeAttribute('aria-invalid');
    });
  }

  function waFallbackUrl() {
    function val(key) {
      var el = form.elements[key];
      return el ? String(el.value || '').trim() : '';
    }
    var company = val('company');
    var practiceType = val('practiceType');
    var websiteUrl = val('websiteUrl');
    var lines = [
      'Hi Axis, I tried requesting a 15-minute call on your website but the form did not send.',
      '',
      'Name: ' + val('name'),
      'Email: ' + val('email'),
    ];
    if (company) lines.push('Firm: ' + company);
    if (practiceType) lines.push('Practice type: ' + (PRACTICE_LABELS[practiceType] || practiceType));
    if (websiteUrl) lines.push('Current site: ' + websiteUrl);
    lines.push('', 'Note: ' + val('message'));
    return window.AXIS.waUrl(lines.join('\n'));
  }
  function refreshWaFallback() {
    if (waFallback && window.AXIS && window.AXIS.waUrl) {
      waFallback.href = waFallbackUrl();
    }
  }
  if (waFallback) {
    waFallback.setAttribute('target', '_blank');
    waFallback.setAttribute('rel', 'noopener noreferrer');
    refreshWaFallback();
  }

  function showStatus(kind, title, body) {
    if (waFallback) {
      refreshWaFallback();
      waFallback.style.display = kind === 'error' ? '' : 'none';
    }
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.className = 'form-status is-' + kind;
    statusEl.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    var fallbackLinks =
      kind === 'error'
        ? ' You can also <a href="' +
          esc(window.AXIS.waUrl()) +
          '" target="_blank" rel="noopener noreferrer">message Axis on WhatsApp</a> or email <a href="mailto:' +
          esc(cfg.email || 'axiswebagency@gmail.com') +
          '">' +
          esc(cfg.email || 'axiswebagency@gmail.com') +
          '</a>.'
        : '';
    statusEl.innerHTML = '<strong>' + title + '</strong> ' + body + fallbackLinks;
  }
  function hideStatus() {
    if (waFallback) {
      refreshWaFallback();
      waFallback.style.display = 'none';
    }
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.innerHTML = '';
      statusEl.className = 'form-status';
    }
  }

  function validate() {
    var name = form.elements.name;
    var email = form.elements.email;
    var message = form.elements.message;
    var errors = [];
    var firstInvalid = null;

    function fail(input, msg) {
      setError(input, msg);
      errors.push(input);
      if (!firstInvalid) firstInvalid = input;
    }

    if (!name.value.trim() || name.value.trim().length < 2) fail(name, 'Please enter your name.');
    else setError(name, '');

    var emailValue = email.value.trim();
    if (!emailValue) fail(email, 'Please enter your email address.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
      fail(email, 'That email address does not look right. Please check for typos.');
    } else setError(email, '');

    if (message.value.trim().length < 10) {
      fail(message, 'Please share a brief note about your website or call availability (at least 10 characters).');
    } else setError(message, '');

    return { ok: errors.length === 0, firstInvalid: firstInvalid };
  }

  form.addEventListener('input', function (e) {
    if (waFallback && waFallback.style.display !== 'none') refreshWaFallback();
    var input = e.target;
    if (input && input.closest && input.closest('.field') && fieldWrap(input).classList.contains('has-error')) {
      var value = input.value.trim();
      if (value && (input.name !== 'message' || value.length >= 10)) setError(input, '');
    }
  });
  form.addEventListener('change', function () {
    if (waFallback && waFallback.style.display !== 'none') refreshWaFallback();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    hideStatus();

    var check = validate();
    if (!check.ok) {
      if (check.firstInvalid) check.firstInvalid.focus();
      return;
    }

    var data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      company: form.elements.company ? form.elements.company.value.trim() : '',
      practiceType: form.elements.practiceType ? form.elements.practiceType.value : '',
      websiteUrl: form.elements.websiteUrl ? form.elements.websiteUrl.value.trim() : '',
      service: 'starter-site',
      message: form.elements.message.value.trim(),
      pageSource: window.location.pathname + window.location.search,
    };

    busy = true;
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    if (submitLabel) submitLabel.textContent = 'Sending…';
    var chip = submitBtn.querySelector('.arrow-chip');
    var previousChip = chip ? chip.innerHTML : '';
    if (chip) chip.innerHTML = '<span class="spinner" aria-hidden="true"></span>';

    fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(data),
    })
      .then(function (res) {
        return res
          .json()
          .catch(function () {
            return {};
          })
          .then(function (payload) {
            return { ok: res.ok, status: res.status, payload: payload };
          });
      })
      .then(function (result) {
        if (result.ok && result.payload.ok) {
          var first = data.name.split(/\s+/)[0];
          form.reset();
          clearErrors();
          showStatus(
            'success',
            'Thanks, ' + esc(first) + ' — your request is in.',
            esc(
              result.payload.message ||
                'Axis Web Agency will reply by email, usually within one business day, with times for your free 15-minute call.'
            )
          );
          if (statusEl) statusEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } else if (result.payload && result.payload.errors) {
          Object.keys(result.payload.errors).forEach(function (key) {
            if (form.elements[key]) setError(form.elements[key], result.payload.errors[key]);
          });
          var firstKey = Object.keys(result.payload.errors)[0];
          if (firstKey && form.elements[firstKey]) form.elements[firstKey].focus();
          showStatus('error', 'Please check the highlighted fields.', '');
        } else {
          var msg =
            (result.payload && result.payload.error) ||
            'Something went wrong while sending your request. Please try again.';
          showStatus('error', 'Your request was not sent.', esc(msg));
        }
      })
      .catch(function () {
        showStatus(
          'error',
          'Your request was not sent.',
          'The connection dropped before your request could be delivered. Check your connection and try again.'
        );
      })
      .then(function () {
        busy = false;
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
        if (submitLabel) submitLabel.textContent = defaultLabel;
        if (chip) chip.innerHTML = previousChip;
        if (window.AXIS && window.AXIS.hydrateIcons) window.AXIS.hydrateIcons(submitBtn);
      });
  });
})();
