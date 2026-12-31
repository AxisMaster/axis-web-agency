/* Axis Web Agency — contact form (validation + real submission endpoint) */
(function () {
  'use strict';

  var cfg = window.AXIS_CONFIG || {};
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var statusEl = form.querySelector('[data-form-status]');
  var waFallback = form.querySelector('[data-wa-fallback]');
  var submitBtn = form.querySelector('[data-submit]');
  var submitLabel = form.querySelector('[data-submit-label]');
  var defaultLabel = submitLabel ? submitLabel.textContent : 'Send enquiry';
  var endpoint = cfg.contactEndpoint || '/api/contact';
  var busy = false;

  // Service from data -> select option value
  var SERVICE_MAP = {
    websites: 'websites',
    applications: 'applications',
    automation: 'automation',
    automations: 'automation',
  };

  // Pre-select the service when arriving from a service CTA (?service=websites).
  try {
    var params = new URLSearchParams(window.location.search);
    var wanted = SERVICE_MAP[params.get('service') || ''];
    var select = form.querySelector('#service');
    if (wanted && select) {
      select.value = wanted;
      if (select.value !== wanted) select.value = 'not-sure';
    }
  } catch (err) {
    /* no-op */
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
    if (message) {
      input.setAttribute('aria-describedby', errorEl.id);
    } else if (errorEl && errorEl.id) {
      input.removeAttribute('aria-describedby');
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

  // WhatsApp fallback: if the form cannot be delivered, the visitor can send
  // the same details to us on WhatsApp in one tap (pre-filled message).
  var SERVICE_LABELS = {
    websites: 'Website development',
    applications: 'Application development',
    automation: 'Business automation',
    'not-sure': 'Not sure yet',
  };
  function waFallbackUrl() {
    function val(key) {
      var el = form.elements[key];
      return el ? String(el.value || '').trim() : '';
    }
    var service = val('service');
    var company = val('company');
    var budget = val('budget');
    var lines = [
      'Hi Axis, I tried the enquiry form on your website but it did not send.',
      '',
      'Name: ' + val('name'),
      'Email: ' + val('email'),
    ];
    if (company) lines.push('Business: ' + company);
    if (service) lines.push('Service: ' + (SERVICE_LABELS[service] || service));
    if (budget) lines.push('Budget: ' + budget);
    lines.push('', 'Project: ' + val('message'));
    return window.AXIS.waUrl(lines.join('\n'));
  }
  function refreshWaFallback() {
    if (waFallback) waFallback.href = waFallbackUrl();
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
    statusEl.innerHTML =
      '<strong>' + title + '</strong>' +
      body +
      (kind === 'error'
        ? ' You can also <a href="' + window.AXIS.waUrl() + '" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a> or email <a href="mailto:' +
          String(cfg.email || '').replace(/"/g, '&quot;') + '">' + String(cfg.email || '').replace(/</g, '&lt;') + '</a>.'
        : '');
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
    var service = form.elements.service;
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
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) fail(email, 'That email address does not look right. Check for typos.');
    else setError(email, '');

    if (!service.value) fail(service, 'Please choose the service you are interested in.');
    else setError(service, '');

    if (message.value.trim().length < 10) fail(message, 'Tell us a little more about the project (at least 10 characters).');
    else setError(message, '');

    return { ok: errors.length === 0, firstInvalid: firstInvalid };
  }

  // Clear an individual error as soon as the visitor fixes it.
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
      service: form.elements.service.value,
      budget: form.elements.budget ? form.elements.budget.value : '',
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
            'Thanks, ' + window.AXIS.esc(first) + ' — your enquiry is in.',
            'We will reply by email at the address you gave, usually within one working day. If it is urgent, WhatsApp is the fastest way to reach us.'
          );
          if (statusEl) statusEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } else if (result.payload && result.payload.errors) {
          Object.keys(result.payload.errors).forEach(function (key) {
            if (form.elements[key]) setError(form.elements[key], result.payload.errors[key]);
          });
          var firstKey = Object.keys(result.payload.errors)[0];
          if (firstKey && form.elements[firstKey]) form.elements[firstKey].focus();
          showStatus('error', 'Please check the highlighted fields', '');
        } else {
          var msg = (result.payload && result.payload.error) || 'Something went wrong while sending your enquiry. Please try again.';
          showStatus('error', 'Your enquiry was not sent', window.AXIS.esc(msg) + '.');
        }
      })
      .catch(function () {
        showStatus(
          'error',
          'Your enquiry was not sent',
          'The connection dropped before we could save your message. Check your internet connection and try again.'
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
