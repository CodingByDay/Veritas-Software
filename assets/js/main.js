(function () {
  'use strict';
  var root = document.documentElement;

  // Mobile navigation
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.getElementById('site-nav');
  if (toggle && panel) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
  }

  // Theme toggle
  var themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    themeButton.hidden = false;
    themeButton.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') || 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    });
  }

  // Contact form
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var service = new URLSearchParams(location.search).get('service');
  var select = form.elements.service;
  Array.prototype.forEach.call(select.options, function (o) {
    if (service && o.getAttribute('data-key') === service) select.value = o.value;
  });

  var fields = Array.prototype.slice.call(form.querySelectorAll('[required]'));
  var button = form.querySelector('[type="submit"]');
  var errorBox = form.querySelector('[data-status="error"]');
  var live = form.querySelector('[data-status="live"]');
  var success = form.parentNode.querySelector('[data-status="success"]');
  var busy = false;

  function message(el) {
    if (el.type === 'checkbox') return el.checked ? '' : form.dataset.errConsent;
    var value = el.value.trim();
    if (!value) return form.dataset.errRequired;
    if (el.type === 'email' && (!el.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(value))) return form.dataset.errEmail;
    return '';
  }
  function check(el) {
    var text = message(el);
    document.getElementById(el.id + '-err').textContent = text;
    if (text) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return !text;
  }

  form.noValidate = true;
  fields.forEach(function (el) {
    el.addEventListener('blur', function () { if (el.getAttribute('aria-invalid')) check(el); });
    el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', function () {
      if (el.getAttribute('aria-invalid')) check(el);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    errorBox.hidden = true;
    var invalid = fields.filter(function (el) { return !check(el); });
    if (invalid.length) {
      live.textContent = form.dataset.errSummary;
      invalid[0].focus();
      return;
    }
    busy = true;
    form.elements.subject.value = 'Novi upit: ' + select.value + ' (' + form.elements.name.value.trim() + ')';
    var label = button.textContent;
    button.disabled = true;
    button.textContent = live.textContent = form.dataset.sending;

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);

    fetch(form.getAttribute('action'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
      signal: controller.signal
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    }).catch(function () {
      errorBox.hidden = false;
      live.textContent = '';
    }).then(function () {
      clearTimeout(timer);
      busy = false;
      button.disabled = false;
      button.textContent = label;
    });
  });
})();
