/* Restro pitch site — navbar, sidebar con modos, wizard, analytics y webhooks */
(function () {
  'use strict';

  var WEBHOOKS = {
    contact: 'https://flows.soul23.cloud/webhook/restro-contact',
    investor: 'https://flows.soul23.cloud/webhook/restro-investor'
  };

  var docEl = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function currentTheme() { return docEl.getAttribute('data-theme') || 'light'; }
  function setTheme(t) {
    docEl.setAttribute('data-theme', t);
    try { localStorage.setItem('restro-theme', t); } catch (e) {}
  }
  window.toggleTheme = function () { setTheme(currentTheme() === 'dark' ? 'light' : 'dark'); };

  window.restroTrack = function (eventName, props) {
    props = props || {};
    try { if (window.dataLayer && window.dataLayer.push) window.dataLayer.push(Object.assign({ event: eventName }, props)); } catch (e) {}
    if (window.console && console.debug) console.debug('[restro]', eventName, props);
  };

  /* ── Sidebar ── */
  var sidebar, overlay, menuBtns, closeBtn, lastFocus;
  function focusables() {
    if (!sidebar) return [];
    return Array.prototype.filter.call(
      sidebar.querySelectorAll('a[href], button:not([disabled])'),
      function (el) { return el.offsetParent !== null; }
    );
  }
  function openSp() {
    if (!sidebar) return;
    lastFocus = document.activeElement;
    sidebar.classList.add('is-open');
    if (overlay) { overlay.hidden = false; requestAnimationFrame(function () { overlay.classList.add('is-visible'); }); }
    sidebar.setAttribute('aria-hidden', 'false');
    Array.prototype.forEach.call(menuBtns, function (b) { b.setAttribute('aria-expanded', 'true'); });
    document.body.classList.add('sidebar-open');
    if (closeBtn) closeBtn.focus();
  }
  function closeSp() {
    if (!sidebar || !sidebar.classList.contains('is-open')) return;
    sidebar.classList.remove('is-open');
    if (overlay) {
      overlay.classList.remove('is-visible');
      setTimeout(function () { overlay.hidden = true; }, 180);
    }
    sidebar.setAttribute('aria-hidden', 'true');
    Array.prototype.forEach.call(menuBtns, function (b) { b.setAttribute('aria-expanded', 'false'); });
    document.body.classList.remove('sidebar-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  window.toggleSidepanel = openSp;

  var MODES = {
    restaurante: { cta: 'Quiero ser Believer', href: 'preventa.html' },
    inversionista: { cta: 'Solicitar información', href: 'inversores.html#contacto' },
    partner: { cta: 'Vender Restro en mi ciudad', href: 'partners.html#registrar' }
  };
  function setMode(mode, save) {
    if (!MODES[mode] || !sidebar) return;
    Array.prototype.forEach.call(sidebar.querySelectorAll('.sidebar__mode'), function (b) {
      var on = b.getAttribute('data-mode') === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(sidebar.querySelectorAll('[data-mode-panel]'), function (p) {
      p.hidden = p.getAttribute('data-mode-panel') !== mode;
    });
    var cta = sidebar.querySelector('[data-mode-cta]');
    if (cta) { cta.textContent = MODES[mode].cta; cta.setAttribute('href', MODES[mode].href); }
    if (save) { try { localStorage.setItem('restro-mode', mode); } catch (e) {} }
  }

  document.addEventListener('DOMContentLoaded', function () {
    sidebar = document.getElementById('sidepanel');
    overlay = document.querySelector('.sidebar-overlay');
    menuBtns = Array.prototype.slice.call(document.querySelectorAll('[data-sp-open]'));
    closeBtn = sidebar ? sidebar.querySelector('.sidebar__close') : null;

    Array.prototype.forEach.call(menuBtns, function (b) { b.addEventListener('click', openSp); });
    if (closeBtn) closeBtn.addEventListener('click', closeSp);
    if (overlay) overlay.addEventListener('click', closeSp);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeSp();
      if (e.key === 'Tab' && sidebar && sidebar.classList.contains('is-open')) {
        var f = focusables();
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('.sidebar__link'), function (a) {
      a.addEventListener('click', function () { closeSp(); });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.sidebar__mode'), function (b) {
      b.addEventListener('click', function () {
        setMode(b.getAttribute('data-mode'), true);
        window.restroTrack('mode_changed', { mode: b.getAttribute('data-mode') });
      });
    });
    var savedMode = null;
    try { savedMode = localStorage.getItem('restro-mode'); } catch (e) {}
    if (savedMode && MODES[savedMode]) setMode(savedMode, false);

    Array.prototype.forEach.call(document.querySelectorAll('[data-theme-toggle]'), function (b) {
      b.addEventListener('click', function () { window.toggleTheme(); });
    });

    var page = location.pathname.split('/').pop() || 'index.html';
    Array.prototype.forEach.call(document.querySelectorAll('.desktop-navigation a'), function (a) {
      if ((a.getAttribute('href') || '').split('#')[0] === page) a.classList.add('is-active');
    });

    /* Header scrolled */
    var header = document.getElementById('site-header');
    function onHeader() {
      if (header) header.setAttribute('data-scrolled', window.scrollY > 8 ? 'true' : 'false');
    }

    /* Progreso (landing) */
    var progressBar = document.getElementById('read-progress-bar');
    function onProgress() {
      if (!progressBar) return;
      var max = docEl.scrollHeight - window.innerHeight;
      progressBar.style.width = (max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0) + '%';
    }

    /* Sticky CTA móvil (landing) */
    var stickyCta = document.querySelector('[data-sticky-cta]');
    var heroEl = document.querySelector('.hero');
    var finalCta = document.getElementById('empezar');
    var stickyShown = false;
    function refreshSticky() {
      if (!stickyCta || !heroEl) return;
      var pastHero = window.scrollY > heroEl.offsetTop + heroEl.offsetHeight - 40;
      if (pastHero && !stickyShown) { stickyShown = true; stickyCta.hidden = false; }
      else if (!pastHero && stickyShown) { stickyShown = false; stickyCta.hidden = true; }
    }
    if (stickyCta && finalCta && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { stickyCta.hidden = true; stickyShown = false; }
          else refreshSticky();
        });
      }, { threshold: 0.05 }).observe(finalCta);
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { onHeader(); onProgress(); refreshSticky(); ticking = false; });
    }, { passive: true });
    onHeader(); onProgress(); refreshSticky();

    /* Reveal */
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var sel = '.eyebrow, h2, .lead, .card, .module, .plan, .addon, .dark-card, .value-item, .step, .quote, .compare, .pillrow, .tpmf-card, .tier-detail, .form-card, .section-head, .suite-group, .scenario, .plan-card, .impl li, .bel-col, .bel-diagram, .believer-close, .faq-list details, .flow, .suite, .objection';
      var els = document.querySelectorAll(sel);
      var counts = new Map();
      Array.prototype.forEach.call(els, function (el) {
        el.classList.add('reveal');
        var p = el.parentElement, i = counts.get(p) || 0;
        counts.set(p, i + 1);
        el.style.transitionDelay = Math.min(i * 55, 420) + 'ms';
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      Array.prototype.forEach.call(els, function (el) { io.observe(el); });
    }

    /* Conexión problema→Restro */
    var problem = document.querySelector('[data-reveal-connect]');
    if (problem && 'IntersectionObserver' in window) {
      var po = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-connected'); po.unobserve(en.target); }
        });
      }, { threshold: 0.35 });
      po.observe(problem);
    }

    /* Stepper timeline (móvil) */
    var tl = document.querySelector('[data-stepper]');
    if (tl) {
      var cards = Array.prototype.slice.call(tl.querySelectorAll('.step-card'));
      var controls = tl.parentElement ? tl.parentElement.querySelector('.timeline-controls') : null;
      var prevB = controls ? controls.querySelector('.step-prev') : null;
      var nextB = controls ? controls.querySelector('.step-next') : null;
      var count = controls ? controls.querySelector('.step-count') : null;
      var idx = 0;
      var mq = window.matchMedia('(max-width:640px)');
      function render() {
        cards.forEach(function (c, i) { c.classList.toggle('is-active', i === idx); });
        if (count) count.textContent = (idx + 1) + ' / ' + cards.length;
      }
      function go(d) { idx = (idx + d + cards.length) % cards.length; render(); }
      function syncMode() {
        var mobile = mq.matches;
        if (controls) controls.hidden = !mobile;
        if (!mobile) cards.forEach(function (c) { c.classList.add('is-active'); });
        else render();
      }
      if (prevB) prevB.addEventListener('click', function () { go(-1); });
      if (nextB) nextB.addEventListener('click', function () { go(1); });
      tl.setAttribute('tabindex', '0');
      tl.addEventListener('keydown', function (e) {
        if (!mq.matches) return;
        if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
        else if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      });
      if (mq.addEventListener) mq.addEventListener('change', syncMode);
      else if (mq.addListener) mq.addListener(syncMode);
      syncMode();
    }

    /* Wizard cotizador */
    var wizard = document.querySelector('[data-quote]');
    if (wizard) {
      var steps = Array.prototype.slice.call(wizard.querySelectorAll('.quote-step'));
      var dots = Array.prototype.slice.call(document.querySelectorAll('.quote-steps li'));
      var cur = 0;
      var summaryList = document.getElementById('qs-items');
      var summaryTotal = document.getElementById('qs-total');

      function config() {
        var cfg = { mesas: null, empleados: null, sucursales: 1, suites: [], addons: [] };
        var mesas = wizard.querySelector('[name="mesas"]');
        var emp = wizard.querySelector('[name="empleados"]');
        var suc = wizard.querySelector('[name="sucursales"]');
        if (mesas) cfg.mesas = mesas.value;
        if (emp) cfg.empleados = emp.value;
        if (suc) cfg.sucursales = parseInt(suc.value, 10) || 1;
        Array.prototype.forEach.call(wizard.querySelectorAll('input[data-suite]:checked'), function (i) { cfg.suites.push(i.getAttribute('data-suite')); });
        Array.prototype.forEach.call(wizard.querySelectorAll('input[data-addon]:checked'), function (i) { cfg.addons.push(i.getAttribute('data-addon')); });
        return cfg;
      }

      var PRICES = { suites: { pos: 2300, reservas: 1950, admin: 1750 } };

      function renderSummary() {
        var cfg = config();
        var hiddenCfg = document.getElementById('config-json');
        if (hiddenCfg) hiddenCfg.value = JSON.stringify(cfg);
        if (summaryList) {
          var rows = ['<div class="qs-row"><span>Capacidad</span><span>' + (cfg.mesas || '?') + ' mesas · ' + (cfg.empleados || '?') + ' empleados · ' + cfg.sucursales + (cfg.sucursales > 1 ? ' sucursales' : ' sucursal') + '</span></div>'];
          cfg.suites.forEach(function (s) {
            var label = s === 'pos' ? 'POS / Facturación' : s === 'reservas' ? 'Reservas & Restaurante' : 'Administración';
            rows.push('<div class="qs-row"><span>' + label + '</span><span><span data-price>$' + (PRICES.suites[s] * cfg.sucursales).toLocaleString('es-MX') + '</span>/mes</span></div>');
          });
          cfg.addons.forEach(function (a) {
            rows.push('<div class="qs-row"><span>Addon: ' + a + '</span><span data-price>Consultar</span></div>');
          });
          summaryList.innerHTML = rows.join('');
        }
        if (summaryTotal) {
          var total = 0;
          cfg.suites.forEach(function (s) { total += PRICES.suites[s] * cfg.sucursales; });
          summaryTotal.innerHTML = '<span>Total estimado</span><span><span data-price>$' + total.toLocaleString('es-MX') + '</span>/mes</span>';
        }
      }

      function showStep(n) {
        cur = Math.max(0, Math.min(steps.length - 1, n));
        steps.forEach(function (s, i) { s.classList.toggle('is-active', i === cur); });
        dots.forEach(function (d, i) { d.classList.toggle('done', i <= cur); });
        renderSummary();
      }
      Array.prototype.forEach.call(wizard.querySelectorAll('[data-qnext]'), function (b) {
        b.addEventListener('click', function () { showStep(cur + 1); });
      });
      Array.prototype.forEach.call(wizard.querySelectorAll('[data-qprev]'), function (b) {
        b.addEventListener('click', function () { showStep(cur - 1); });
      });
      wizard.addEventListener('change', renderSummary);
      wizard.addEventListener('input', renderSummary);
      showStep(0);

      var quoteForm = wizard.closest('form');
      if (quoteForm) quoteForm.addEventListener('submit', function () {
        var c = config();
        window.restroTrack('quote_submitted', { suites: c.suites.length, addons: c.addons.length });
      });
    }

    /* Analytics clicks */
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-track]') : null;
      if (!t) return;
      var props = {};
      if (t.getAttribute('data-suite')) props.suite = t.getAttribute('data-suite');
      if (t.getAttribute('data-plan')) props.plan = t.getAttribute('data-plan');
      window.restroTrack(t.getAttribute('data-track'), props);
    });

    Array.prototype.forEach.call(document.querySelectorAll('details[data-track]'), function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        var label = d.getAttribute('data-suite');
        if (!label) { var s = d.querySelector('summary'); label = s ? s.textContent.trim() : ''; }
        window.restroTrack(d.getAttribute('data-track'), { label: label });
      });
    });

    var bel = document.getElementById('believers');
    if (bel && 'IntersectionObserver' in window) {
      var bo2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { window.restroTrack('believer_section_viewed'); bo2.unobserve(en.target); }
        });
      }, { threshold: 0.3 });
      bo2.observe(bel);
    }

    /* Carruseles */
    Array.prototype.forEach.call(document.querySelectorAll('.carousel'), function (c) {
      var track = c.querySelector('.carousel-track');
      if (!track) return;
      var step = function () { return track.clientWidth * 0.92; };
      var prevB = c.querySelector('.car-prev');
      var nextB = c.querySelector('.car-next');
      if (prevB) prevB.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
      if (nextB) nextB.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
      var sync = function () {
        var max = track.scrollWidth - track.clientWidth - 4;
        if (prevB) prevB.disabled = track.scrollLeft <= 4;
        if (nextB) nextB.disabled = track.scrollLeft >= max;
      };
      track.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      sync();
    });

    /* Formularios → webhook n8n */
    Array.prototype.forEach.call(document.querySelectorAll('form[data-webhook]'), function (f) {
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var kind = f.getAttribute('data-webhook');
        var url = WEBHOOKS[kind];
        var ok = f.querySelector('.form-ok');
        var err = f.querySelector('.form-err');
        var btn = f.querySelector('button[type="submit"]');
        if (ok) ok.hidden = true;
        if (err) err.hidden = true;
        window.restroTrack('contact_form_started', { form: kind });
        if (!url || url.indexOf('https://flows.soul23.cloud') !== 0) {
          if (err) { err.textContent = 'Webhook sin configurar: edita WEBHOOKS en app.js.'; err.hidden = false; }
          return;
        }
        var data = { form: kind, page: location.pathname, ts: new Date().toISOString() };
        Array.prototype.forEach.call(f.elements, function (el) {
          if (!el.name || el.type === 'file') return;
          if (el.type === 'checkbox') {
            if (el.checked && el.getAttribute('data-suite')) { data.suites = data.suites || []; data.suites.push(el.getAttribute('data-suite')); }
            else if (el.checked && el.getAttribute('data-addon')) { data.addons = data.addons || []; data.addons.push(el.getAttribute('data-addon')); }
            else data[el.name] = el.checked;
          } else data[el.name] = el.value;
        });
        if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Enviando…'; }
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        }).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          window.restroTrack('contact_form_completed', { form: kind });
          f.reset();
          if (ok) ok.hidden = false;
          else window.alert('¡Gracias! Te contactaremos pronto.');
        }).catch(function () {
          if (err) err.hidden = false;
          else window.alert('No pudimos enviar el formulario. Escríbenos por correo.');
        }).finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || 'Enviar'; }
        });
      });
    });
  });
})();
