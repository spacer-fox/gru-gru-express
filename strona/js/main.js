/* =========================================================
   Gru-Gru Ekspres – interakcje, animacje i sygnały dataLayer

   Sygnały (dataLayer -> wejście dla GTM; sama tablica niczego nie wysyła):
     cta_click     { cta_location, cta_id }  – raz na każde kliknięcie CTA
     section_view  { section_id }            – sekcja oferty widoczna (próg niżej), 1× na wyświetlenie
     form_start    { form_id }               – pierwsza zmiana wartości pola, 1× na wyświetlenie
     form_error    { form_id, error_fields } – pomocniczy: wysłanie z błędami (test negatywny)
     lead_success  { form_id }               – poprawny demonstracyjny sukces, najwyżej 1× na wyświetlenie

   ZASADA: do dataLayer NIE trafiają wartości pól (e-mail, data, okazja).
   Podgląd w konsoli: dodaj ?debug=1 do adresu strony albo wpisz window.dataLayer.
   ========================================================= */
(function () {
  'use strict';

  var dl = (window.dataLayer = window.dataLayer || []);
  var DEBUG = /[?&]debug=1(&|$)/.test(location.search);
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function track(obj) {
    dl.push(obj);
    if (DEBUG && window.console) console.log('%c[dataLayer]', 'color:#6d3fb5;font-weight:bold', obj);
  }

  /* ---------- Latające gołębie (SVG wstawiane z jednego szablonu) ---------- */
  function flyerSvg(withLetter) {
    var letter = withLetter
      ? '<g class="fl-letter"><path d="M117 41 L117 53" stroke="#7a4a26" stroke-width="1.6"/>' +
        '<rect x="106" y="52" width="22" height="15" rx="2" fill="#fff" stroke="#1f2a37" stroke-width="2"/>' +
        '<path d="M106 53 L117 61 L128 53" fill="none" stroke="#1f2a37" stroke-width="2"/></g>'
      : '';
    return '<svg viewBox="0 0 140 90" aria-hidden="true" focusable="false"><g class="fl-all">' +
      '<path class="fl-wing fl-wing--back" d="M54 44 C50 18 68 6 80 10 C80 26 74 40 68 46 Z" fill="#6f7884"/>' +
      '<path d="M32 46 L4 37 L7 57 Z" fill="#6f7884"/><path d="M4 37 L7 57 L13 54 L10 39 Z" fill="#2f343b"/>' +
      '<ellipse cx="62" cy="48" rx="34" ry="15" fill="#a7b1bd"/>' +
      '<path d="M50 60 L46 66 M58 61 L55 67" stroke="#e46f78" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="90" cy="43" rx="11" ry="10" fill="url(#gg-irid)"/>' +
      '<circle cx="102" cy="36" r="11" fill="#8f9aa7"/>' +
      '<circle cx="106" cy="34" r="3.2" fill="#f59a2e"/><circle cx="106.5" cy="34" r="1.6" fill="#1b1b1b"/>' +
      '<path d="M112 36 L123 40 L112 43 Z" fill="#3b3f45"/>' +
      letter +
      '<g class="fl-wing"><path d="M50 46 C40 14 62 0 82 4 C84 22 78 40 72 48 Z" fill="#8a95a3"/>' +
      '<path d="M58 30 C64 28 70 30 74 34" stroke="#2f343b" stroke-width="3" fill="none" stroke-linecap="round"/></g>' +
      '</g></svg>';
  }
  document.querySelectorAll('[data-flyer]').forEach(function (el) {
    el.innerHTML = flyerSvg(el.getAttribute('data-flyer') === 'letter');
  });

  /* ---------- Nagłówek: obramowanie po przewinięciu ---------- */
  var header = document.getElementById('site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Przewijanie do kotwic bez zmiany adresu URL ----------
     (zmiana #hash może generować dodatkowe page_view w GA4 przy
     pomiarze „zmian strony na podstawie historii przeglądarki”) */
  var form = document.getElementById('lead-form');
  var formTitle = document.getElementById('form-title');

  function scrollToTarget(id) {
    var target = document.getElementById(id);
    if (!target) return false;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    var focusEl = id === 'formularz' ? formTitle : target;
    if (!focusEl.hasAttribute('tabindex')) focusEl.setAttribute('tabindex', '-1');
    focusEl.focus({ preventScroll: true });
    return true;
  }

  /* ---------- cta_click: raz na każde kliknięcie CTA ----------
     CTA = link z atrybutem data-cta-location. Identyfikator (id) jest stały,
     tekst przycisku może się zmieniać. */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;

    if (link.hasAttribute('data-cta-location')) {
      track({
        event: 'cta_click',
        cta_location: link.getAttribute('data-cta-location'),
        cta_id: link.id
      });
    }

    // zwykłe kliknięcie lewym przyciskiem – przewijamy sami (Ctrl/Cmd+klik zostawiamy przeglądarce)
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var id = link.getAttribute('href').slice(1);
    if (!id) return;
    if (scrollToTarget(id)) e.preventDefault();
  });

  /* ---------- section_view: sekcja oferty ----------
     Min. 50% sekcji widoczne (albo sekcja zajmuje min. 50% ekranu, jeśli jest
     wyższa niż ekran) nieprzerwanie przez min. 1 s. 1× na wyświetlenie strony. */
  var tracked = document.querySelectorAll('[data-track-section]');
  if ('IntersectionObserver' in window && tracked.length) {
    var timers = {};
    var done = {};
    var thresholds = [];
    for (var i = 0; i <= 20; i++) thresholds.push(i / 20);

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var el = en.target;
        var id = el.getAttribute('data-track-section');
        if (done[id]) return;
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var needed = Math.min(en.boundingClientRect.height, vh) * 0.5;
        var visible = en.isIntersecting && en.intersectionRect.height >= needed;

        if (visible && !timers[id]) {
          timers[id] = setTimeout(function () {
            done[id] = true;
            sectionObserver.unobserve(el);
            track({ event: 'section_view', section_id: id });
          }, 1000);
        } else if (!visible && timers[id]) {
          clearTimeout(timers[id]);
          timers[id] = null;
        }
      });
    }, { threshold: thresholds });

    tracked.forEach(function (el) { sectionObserver.observe(el); });
  }

  /* ---------- Animacje „reveal” ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el, idx) {
      el.style.transitionDelay = (idx % 4) * 90 + 'ms';
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Maskotka Gustaw ---------- */
  var mascot = document.querySelector('.mascot');
  var bubble = document.getElementById('bubble');
  var lines = [
    'Gru gru!',
    'Masz liścik? Polecę!',
    'Opiekun już pompuje koła.',
    'Maks. 3 loty dziennie. Potem drzemka.',
    'W deszcz nie latam. Fryzura.',
    'Ty piszesz, ja doręczam!',
    'Gru… gru?',
    'Czapka? Służbowa.'
  ];
  var lineIdx = -1;
  if (mascot && bubble) {
    mascot.addEventListener('click', function () {
      lineIdx = (lineIdx + 1) % lines.length;
      bubble.textContent = lines[lineIdx];
      bubble.classList.remove('pop');
      mascot.classList.remove('is-cooing');
      void mascot.offsetWidth;
      bubble.classList.add('pop');
      mascot.classList.add('is-cooing');
    });
  }

  /* ---------- Ustawienia zgód (Cookiebot) ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(msg) {
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('is-on'); });
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-on');
      setTimeout(function () { toastEl.textContent = ''; }, 400);
    }, 3200);
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-open-consent]')) return;
    if (window.Cookiebot && typeof window.Cookiebot.renew === 'function') {
      window.Cookiebot.renew();
    } else {
      toast('Panel zgód (Cookiebot) zostanie podłączony na kolejnym etapie projektu.');
    }
  });

  /* =========================================================
     FORMULARZ (id="lead-form")
     ========================================================= */
  var FORM_ID = 'lead-form';
  var fieldset = document.getElementById('form-fields');
  var summary = document.getElementById('error-summary');
  var errorList = document.getElementById('error-list');
  var submitBtn = document.getElementById('submit-btn');
  var submitLabel = submitBtn.querySelector('.btn-label');
  var success = document.getElementById('form-success');

  var started = false;      // form_start już wysłany w tym wyświetleniu strony
  var leadSent = false;     // lead_success już wysłany w tym wyświetleniu strony
  var submitting = false;   // trwa symulowane „wysyłanie”
  var touched = {};

  /* Data: najwcześniej za 2 dni, najpóźniej za rok (czas lokalny) */
  function isoDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function formatDate(iso) {
    var p = iso.split('-');
    return p[2] + '.' + p[1] + '.' + p[0];
  }
  var today = new Date();
  var minDate = isoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2));
  var maxDate = isoDate(new Date(today.getFullYear() + 1, today.getMonth(), today.getDate()));
  var dateInput = form.elements['date'];
  dateInput.min = minDate;
  dateInput.max = maxDate;
  document.getElementById('f-date-hint').textContent = 'Najwcześniej ' + formatDate(minDate) + ' (min. 2 dni wcześniej).';

  /* ===== WALIDACJA: reguły dla każdego pola ===== */
  var rules = {
    email: function (el) {
      var v = el.value.trim();
      if (!v) return 'Wpisz adres e-mail.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'To nie wygląda na adres e-mail. Przykład: test@example.com';
      return '';
    },
    date: function (el) {
      if (!el.value) return 'Wybierz datę niespodzianki.';
      if (el.value < minDate) return 'Najwcześniejszy termin to ' + formatDate(minDate) + ' – potrzebujemy 2 dni na przygotowanie.';
      if (el.value > maxDate) return 'Przyjmujemy zgłoszenia najwyżej rok naprzód.';
      return '';
    },
    occasion: function (el) {
      return el.value ? '' : 'Wybierz okazję.';
    }
  };
  var order = ['email', 'date', 'occasion'];

  function setError(name, msg) {
    var el = form.elements[name];
    var errEl = document.getElementById(el.id + '-error');
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      errEl.textContent = msg;
    } else {
      el.removeAttribute('aria-invalid');
      errEl.textContent = '';
    }
  }

  function validateField(name) {
    var msg = rules[name](form.elements[name]);
    setError(name, msg);
    return msg;
  }

  function validateAll() {
    var errors = [];
    order.forEach(function (name) {
      var msg = validateField(name);
      if (msg) errors.push({ name: name, id: form.elements[name].id, msg: msg });
    });
    return errors;
  }

  function showSummary(errors) {
    errorList.innerHTML = '';
    errors.forEach(function (err) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + err.id;
      a.textContent = err.msg;
      a.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var target = document.getElementById(err.id);
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      });
      li.appendChild(a);
      errorList.appendChild(li);
    });
    summary.hidden = false;
    summary.focus();
  }

  function shake(errors) {
    if (reduceMotion) return;
    errors.forEach(function (err) {
      var wrap = form.elements[err.name].closest('.field');
      if (!wrap) return;
      wrap.classList.remove('shake');
      void wrap.offsetWidth;
      wrap.classList.add('shake');
    });
  }

  /* form_start – przy pierwszej realnej zmianie wartości pola (nie przy samym fokusie,
     bo kliknięcie CTA przenosi fokus w okolice formularza). 1× na wyświetlenie strony. */
  function onFirstChange(e) {
    if (started || !rules[e.target.name]) return;
    started = true;
    track({ event: 'form_start', form_id: FORM_ID });
  }
  form.addEventListener('input', onFirstChange);
  form.addEventListener('change', onFirstChange);

  // walidacja na bieżąco: po opuszczeniu edytowanego pola i przy poprawianiu błędnego
  form.addEventListener('input', function (e) {
    var name = e.target.name;
    if (!rules[name]) return;
    touched[name] = true;
    if (e.target.getAttribute('aria-invalid') === 'true') validateField(name);
  });
  form.addEventListener('change', function (e) {
    var name = e.target.name;
    if (name === 'date' || name === 'occasion') { touched[name] = true; validateField(name); }
  });
  form.addEventListener('focusout', function (e) {
    var name = e.target.name;
    if (rules[name] && touched[name]) validateField(name);
  });

  /* ===== WYSŁANIE =====
     1) preventDefault – brak żądania do serwera i brak danych w adresie URL,
     2) WALIDACJA (validateAll) – przy błędach: komunikaty, form_error, KONIEC (brak sukcesu),
     3) blokada przycisku od razu (podwójne kliknięcie nie wywoła drugiego sukcesu),
     4) symulacja „wysyłania” (jawnie opisana – w prawdziwej usłudze tu byłoby
        potwierdzenie z serwera),
     5) SYGNAŁ SUKCESU lead_success – wyłącznie w funkcji showSuccess(), raz na wyświetlenie. */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting || leadSent) return;

    var errors = validateAll();
    if (errors.length) {
      track({
        event: 'form_error',
        form_id: FORM_ID,
        error_fields: errors.map(function (x) { return x.name; }).join(',')
      });
      showSummary(errors);
      shake(errors);
      return;
    }

    summary.hidden = true;
    errorList.innerHTML = '';
    submitting = true;
    submitBtn.disabled = true;
    submitLabel.textContent = 'Gustaw pakuje torbę…';

    setTimeout(showSuccess, reduceMotion ? 150 : 1100);
  });

  function showSuccess() {
    if (leadSent) return;
    leadSent = true;
    submitting = false;

    // ===== SYGNAŁ SUKCESU (tylko tutaj, po poprawnej walidacji) =====
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'lead_success',
      form_id: 'lead-form'
    });
    if (DEBUG && window.console) console.log('%c[dataLayer]', 'color:#6d3fb5;font-weight:bold', { event: 'lead_success', form_id: 'lead-form' });

    // formularz zostaje widoczny, ale zablokowany – drugi sukces w tym wyświetleniu jest niemożliwy
    fieldset.disabled = true;
    submitBtn.disabled = true;
    submitLabel.textContent = 'Wysłano (demonstracja)';

    success.hidden = false;
    restartSuccessAnimation();
    success.focus();
  }

  /* ---------- Fajerwerki z piór ---------- */
  var burst = document.getElementById('burst');
  var successFlyer = success.querySelector('.flyer--success');

  function restartSuccessAnimation() {
    if (successFlyer) {
      successFlyer.style.animation = 'none';
      void successFlyer.offsetWidth;
      successFlyer.style.animation = '';
    }
    if (reduceMotion || !burst) return;
    burst.innerHTML = '';
    var items = ['🪶', '🪶', '✉️', '🪶', '⭐', '🪶', '🌾', '🪶', '✨', '🪶'];
    items.forEach(function (ch, idx) {
      var s = document.createElement('span');
      s.className = 'feather';
      s.textContent = ch;
      var angle = (Math.PI * 2 * idx) / items.length + Math.random() * 0.5;
      var dist = 70 + Math.random() * 70;
      s.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(angle) * dist + 40 + 'px');
      s.style.setProperty('--rot', (Math.random() * 360 - 180) + 'deg');
      s.style.animationDelay = (Math.random() * 0.25) + 's';
      burst.appendChild(s);
    });
  }

  /* ---------- Drobiazgi ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
