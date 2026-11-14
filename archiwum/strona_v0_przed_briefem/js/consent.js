/* =========================================================
   Gru-Gru Ekspres – prosty mechanizm zgód (CMP demonstracyjny)

   Kategorie:
     analytics  -> Google Analytics 4, Microsoft Clarity  (analytics_storage)
     marketing  -> Meta Pixel                              (ad_storage, ad_user_data, ad_personalization)

   Zdarzenia w dataLayer:
     consent_update             – przy każdej decyzji i przy wczytaniu zapisanej decyzji
                                  { consent_analytics, consent_marketing, consent_source }
     consent_analytics_granted  – maks. 1× na odsłonę, gdy analityka jest dozwolona
                                  -> wyzwalacz dla tagu Google (GA4) i Clarity w GTM
     consent_marketing_granted  – maks. 1× na odsłonę, gdy marketing jest dozwolony
                                  -> wyzwalacz dla Meta Pixel (base + PageView) w GTM

   Wycofanie zgody na narzędzie, które już działa na tej odsłonie,
   zapisuje decyzję i przeładowuje stronę – wtedy narzędzie się nie uruchomi.
   ========================================================= */
(function () {
  'use strict';

  var KEY = 'gg_consent_v1';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  var banner = document.getElementById('consent');
  if (!banner) return;
  var options = document.getElementById('consent-options');
  var cbA = document.getElementById('c-analytics');
  var cbM = document.getElementById('c-marketing');
  var title = document.getElementById('consent-title');
  var btnCustomize = banner.querySelector('[data-consent="customize"]');
  var btnSave = banner.querySelector('[data-consent="save"]');
  var toastEl = document.getElementById('toast');

  var lastFocus = null;
  var loadedThisPage = { analytics: false, marketing: false };
  var toastTimer;

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && typeof v.analytics === 'boolean' && typeof v.marketing === 'boolean') return v;
    } catch (e) {}
    return null;
  }
  function write(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function g(b) { return b ? 'granted' : 'denied'; }

  var current = read();

  function apply(state, source) {
    gtag('consent', 'update', {
      analytics_storage: g(state.analytics),
      ad_storage: g(state.marketing),
      ad_user_data: g(state.marketing),
      ad_personalization: g(state.marketing)
    });
    window.dataLayer.push({
      event: 'consent_update',
      consent_analytics: g(state.analytics),
      consent_marketing: g(state.marketing),
      consent_source: source
    });
    if (state.analytics && !loadedThisPage.analytics) {
      loadedThisPage.analytics = true;
      window.dataLayer.push({ event: 'consent_analytics_granted' });
    }
    if (state.marketing && !loadedThisPage.marketing) {
      loadedThisPage.marketing = true;
      window.dataLayer.push({ event: 'consent_marketing_granted' });
    }
  }

  function toast(msg) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('is-on'); });
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-on');
      setTimeout(function () { toastEl.textContent = ''; }, 400);
    }, 2800);
  }

  function setExpanded(on) {
    options.hidden = !on;
    btnCustomize.hidden = on;
    btnSave.hidden = !on;
    btnCustomize.setAttribute('aria-expanded', String(on));
  }

  function open(opts) {
    opts = opts || {};
    lastFocus = document.activeElement;
    var s = current || { analytics: false, marketing: false };
    cbA.checked = s.analytics;
    cbM.checked = s.marketing;
    setExpanded(!!opts.expanded);
    banner.hidden = false;
    if (opts.focus) title.focus();
  }

  function close() {
    banner.hidden = true;
    if (lastFocus && lastFocus !== document.body && document.contains(lastFocus) && lastFocus.focus) {
      lastFocus.focus();
    }
    lastFocus = null;
  }

  function decide(analytics, marketing, source) {
    var mustReload = (loadedThisPage.analytics && !analytics) || (loadedThisPage.marketing && !marketing);
    var state = { analytics: !!analytics, marketing: !!marketing, ts: new Date().toISOString() };
    write(state);
    current = state;
    apply(state, source);
    close();
    if (mustReload) {
      toast('Zgoda wycofana – odświeżamy stronę, żeby wyłączyć narzędzia…');
      setTimeout(function () { location.reload(); }, 1500);
    } else {
      toast('Zapisano ustawienia zgód. Gru gru!');
    }
  }

  banner.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-consent]');
    if (!btn) return;
    switch (btn.getAttribute('data-consent')) {
      case 'accept': decide(true, true, 'accept_all'); break;
      case 'reject': decide(false, false, 'reject_all'); break;
      case 'customize': setExpanded(true); cbA.focus(); break;
      case 'save': decide(cbA.checked, cbM.checked, 'custom'); break;
    }
  });

  // Escape zamyka panel tylko, gdy decyzja już istnieje (przy pierwszej wizycie trzeba wybrać)
  banner.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current) close();
  });

  // Przyciski „Ustawienia zgód” (np. w stopce)
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-open-consent]');
    if (!opener) return;
    e.preventDefault();
    open({ expanded: true, focus: true });
  });

  // Start
  if (current) {
    apply(current, 'stored');
  } else {
    open({ expanded: false, focus: false });
  }

  window.GGConsent = {
    open: function () { open({ expanded: true, focus: true }); },
    get: function () { return current; }
  };
})();
