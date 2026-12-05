/* ============================================================================
   jazyky.js — viac jazykov pre index.html aj projekty.html (načítava sa v <head>)

   • Slovenčina a angličtina sú priamo v content.js / projects.js ako { sk, en }.
   • Ostatné jazyky sú v jazyky/<kód>.json a načítajú sa, až keď ich návštevník potrebuje.
     Texty sa v nich hľadajú podľa ID = odtlačok slovenského textu (FNV-1a), takže v content.js
     stačí meniť slovenčinu a angličtinu; _nastroje/preklady.js potom ukáže, čo treba dopreložiť.
     Chýbajúci preklad sa ukáže po anglicky, nikdy nie prázdne miesto.
   • Jazyk sa pri prvej návšteve vyberie sám: odkaz ?lang=xx › uložená voľba › časové pásmo
     zariadenia (krajina) › jazyk prehliadača › angličtina. Nič sa neposiela na cudzí server,
     preto netreba súhlas. Roboty (Google a pod.) dostanú slovenčinu ako doteraz.
   ============================================================================ */
(function () {
  'use strict';

  var LANGS = [
    { code: 'sk', name: 'Slovenčina' },
    { code: 'en', name: 'English' },
    { code: 'cs', name: 'Čeština' },
    { code: 'de', name: 'Deutsch' },
    { code: 'pl', name: 'Polski' },
    { code: 'hu', name: 'Magyar' },
    { code: 'uk', name: 'Українська' },
    { code: 'fr', name: 'Français' },
    { code: 'es', name: 'Español' },
    { code: 'it', name: 'Italiano' },
    { code: 'pt', name: 'Português' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'ro', name: 'Română' },
    { code: 'hr', name: 'Hrvatski' },
    { code: 'sl', name: 'Slovenščina' },
    { code: 'bg', name: 'Български' },
    { code: 'el', name: 'Ελληνικά' },
    { code: 'sv', name: 'Svenska' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'ja', name: '日本語' },
    { code: 'zh', name: '中文' }
  ];
  var CODES = LANGS.map(function (l) { return l.code; });

  /* Texty rozhrania (tlačidlá, popisky) — spoločné pre obe stránky. {n} = číslo. */
  var UI = {
    skip:         { sk: 'Preskočiť na obsah', en: 'Skip to content' },
    backTop:      { sk: 'Späť hore', en: 'Back to top' },
    theme:        { sk: 'Svetlý / tmavý režim', en: 'Light / dark mode' },
    language:     { sk: 'Jazyk', en: 'Language' },
    sections:     { sk: 'Sekcie', en: 'Sections' },
    sourceCode:   { sk: 'zdrojový kód', en: 'source code' },
    featured:     { sk: 'Hlavný', en: 'Featured' },
    other:        { sk: 'Ostatné', en: 'Other' },
    work:         { sk: 'práca', en: 'work' },
    now:          { sk: 'teraz', en: 'now' },
    school:       { sk: 'škola', en: 'school' },
    studying:     { sk: 'študujem', en: 'studying' },
    certs:        { sk: 'certifikáty', en: 'certificates' },
    viewCert:     { sk: 'Zobraziť certifikát: ', en: 'View certificate: ' },
    contact:      { sk: 'Kontakt', en: 'Contact' },
    writeEmail:   { sk: 'Napísať e-mail', en: 'Write an email' },
    top:          { sk: 'hore', en: 'top' },
    downloadCv:   { sk: 'Stiahnuť CV (PDF)', en: 'Download CV (PDF)' },
    born:         { sk: 'nar. ', en: 'b. ' },
    getInTouch:   { sk: 'Napíšte mi', en: 'Get in touch' },
    seeProjects:  { sk: 'Pozrieť projekty', en: 'See my projects' },
    about:        { sk: 'O mne', en: 'About me' },
    certPrefix:   { sk: 'Certifikát: ', en: 'Certificate: ' },
    verify:       { sk: 'Overiť certifikát', en: 'Verify certificate' },
    close:        { sk: 'Zavrieť', en: 'Close' },
    prevCert:     { sk: 'Predchádzajúci certifikát', en: 'Previous certificate' },
    nextCert:     { sk: 'Ďalší certifikát', en: 'Next certificate' },
    showLess:     { sk: 'Zobraziť menej', en: 'Show less' },
    showMore:     { sk: 'Zobraziť ďalších {n}', en: 'Show {n} more' },
    savePdf:      { sk: 'Vyber „Uložiť ako PDF“', en: 'Choose “Save as PDF”' },
    emailCopied:  { sk: 'E-mail skopírovaný', en: 'Email copied' },
    codeFiles:    { sk: 'Súbory s kódom', en: 'Code files' },
    loadingCode:  { sk: 'Načítavam kód…', en: 'Loading the code…' },
    codeFail:     { sk: 'Kód sa nepodarilo načítať. Celý je na GitHube.', en: 'The code could not be loaded. All of it is on GitHub.' },
    onGithub:     { sk: 'na GitHube', en: 'on GitHub' },
    categoryFilter: { sk: 'Filter kategórií', en: 'Category filter' },
    all:          { sk: 'Všetko', en: 'All' },
    liveSite:     { sk: 'Živá stránka', en: 'Live site' },
    emptyCat:     { sk: 'V tejto kategórii zatiaľ nič nie je.', en: 'Nothing in this category yet.' },
    loadingProjects: { sk: 'Načítavam projekty…', en: 'Loading projects…' }
  };

  var packs = {};      // načítané jazyky: kód -> { strings: { id: text }, words: { kľúč: { one, few, many, other } } }
  var waiting = {};    // kód -> zoznam funkcií, ktoré čakajú na načítanie

  // odtlačok slovenského textu (FNV-1a, 32 bitov) = ID prekladu; rovnako ho počíta _nastroje/preklady.js
  function hash(s) {
    s = String(s);
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function supported(c) { return CODES.indexOf(c) >= 0; }
  function nameOf(c) { for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === c) return LANGS[i].name; return c; }

  // text v jazyku l: { sk, en } priamo, ostatné jazyky z načítaného súboru, inak angličtina
  function t(v, l) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if (v[l] != null) return v[l];
      var p = packs[l];
      if (p && p.strings && v.sk != null) {
        var x = p.strings[hash(v.sk)];
        if (x != null) return x;
      }
      return v.en != null ? v.en : (v.sk != null ? v.sk : '');
    }
    return v != null ? v : '';
  }

  // text rozhrania podľa kľúča, {n} sa nahradí číslom
  function ui(key, l, n) {
    var s = t(UI[key], l);
    return n == null ? s : String(s).replace(/\{n\}/g, n);
  }

  // skloňovanie čísloviek: forms = { key, sk: [1, 2–4, 5+], en: [1, viac] }; ostatné jazyky z words v súbore
  function plural(n, forms, l) {
    if (l === 'sk') { var f = forms.sk; return n === 1 ? f[0] : (n >= 2 && n <= 4 ? f[1] : f[2]); }
    var p = packs[l], w = p && p.words && forms.key ? p.words[forms.key] : null;
    if (w) {
      var cat = 'other';
      try { cat = new Intl.PluralRules(l).select(n); } catch (e) {}
      return w[cat] != null ? w[cat] : w.other;
    }
    var e = forms.en;
    return n === 1 ? e[0] : e[1];
  }

  function isLoaded(c) { return c === 'sk' || c === 'en' || !!packs[c]; }

  // načíta jazyk zo súboru jazyky/<kód>.json; done(true/false)
  function load(c, done) {
    done = done || function () {};
    if (!supported(c)) { done(false); return; }
    if (isLoaded(c)) { done(true); return; }
    if (waiting[c]) { waiting[c].push(done); return; }
    waiting[c] = [done];
    function finish(ok) { var w = waiting[c] || []; delete waiting[c]; w.forEach(function (f) { f(ok); }); }
    fetch('jazyky/' + c + '.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { packs[c] = { strings: d.strings || {}, words: d.words || {} }; finish(true); })
      .catch(function () { finish(false); });
  }

  /* ---- automatický výber jazyka ------------------------------------------
     Časové pásmo zariadenia prezradí krajinu bez posielania čohokoľvek na server.
     Pri krajinách s viacerými jazykmi rozhodne jazyk prehliadača. */
  var TZ = {
    'Europe/Bratislava': 'sk',
    'Europe/Prague': 'cs',
    'Europe/Berlin': 'de', 'Europe/Vienna': 'de', 'Europe/Busingen': 'de', 'Europe/Vaduz': 'de',
    'Europe/Zurich': ['de', 'fr', 'it'], 'Europe/Luxembourg': ['fr', 'de'], 'Europe/Brussels': ['nl', 'fr', 'de'],
    'Europe/Warsaw': 'pl',
    'Europe/Budapest': 'hu',
    'Europe/Kyiv': 'uk', 'Europe/Kiev': 'uk', 'Europe/Uzhgorod': 'uk', 'Europe/Zaporozhye': 'uk',
    'Europe/Paris': 'fr', 'Europe/Monaco': 'fr',
    'Europe/Madrid': 'es', 'Atlantic/Canary': 'es', 'Africa/Ceuta': 'es',
    'Europe/Rome': 'it', 'Europe/San_Marino': 'it', 'Europe/Vatican': 'it',
    'Europe/Lisbon': 'pt', 'Atlantic/Madeira': 'pt', 'Atlantic/Azores': 'pt',
    'Europe/Amsterdam': 'nl',
    'Europe/Bucharest': 'ro', 'Europe/Chisinau': 'ro',
    'Europe/Zagreb': 'hr',
    'Europe/Ljubljana': 'sl',
    'Europe/Sofia': 'bg',
    'Europe/Athens': 'el', 'Asia/Nicosia': 'el', 'Europe/Nicosia': 'el',
    'Europe/Stockholm': 'sv',
    'Europe/Istanbul': 'tr', 'Asia/Istanbul': 'tr',
    'Asia/Tokyo': 'ja',
    'Asia/Shanghai': 'zh', 'Asia/Chongqing': 'zh', 'Asia/Harbin': 'zh', 'Asia/Urumqi': 'zh',
    'America/Toronto': ['en', 'fr'], 'America/Montreal': ['fr', 'en']
  };
  ['Mexico_City', 'Monterrey', 'Tijuana', 'Cancun', 'Bogota', 'Lima', 'Santiago', 'Caracas', 'Argentina/Buenos_Aires',
   'Argentina/Cordoba', 'Buenos_Aires', 'Montevideo', 'Asuncion', 'La_Paz', 'Guayaquil', 'Guatemala', 'El_Salvador',
   'Tegucigalpa', 'Managua', 'Costa_Rica', 'Panama', 'Havana', 'Santo_Domingo', 'Puerto_Rico']
    .forEach(function (z) { TZ['America/' + z] = 'es'; });
  ['Sao_Paulo', 'Fortaleza', 'Recife', 'Bahia', 'Belem', 'Manaus', 'Cuiaba', 'Campo_Grande', 'Porto_Velho', 'Boa_Vista',
   'Rio_Branco', 'Maceio', 'Araguaina', 'Santarem', 'Noronha']
    .forEach(function (z) { TZ['America/' + z] = 'pt'; });

  var BOT = /bot|crawl|spider|slurp|mediapartners|bingpreview|facebookexternalhit|embedly|whatsapp|telegram|linkedin|skypeuripreview|discord|preview|headless|lighthouse|pagespeed/i;

  function navLangs(list) {
    var out = [];
    (list || []).forEach(function (x) {
      var c = String(x || '').toLowerCase().split(/[-_]/)[0];
      if (c && out.indexOf(c) < 0) out.push(c);
    });
    return out;
  }

  // čisté rozhodnutie z daných vstupov (dá sa testovať): vráti { code, why }
  function decide(o) {
    var q = /[?&]lang=([a-z]{2})\b/i.exec(o.search || '');
    if (q && supported(q[1].toLowerCase())) return { code: q[1].toLowerCase(), why: 'url' };
    if (o.saved && supported(o.saved)) return { code: o.saved, why: 'saved' };
    if (o.bot) return { code: 'sk', why: 'bot' };
    var nav = navLangs(o.langs);
    var z = TZ[o.tz];
    if (z) {
      if (Array.isArray(z)) {
        for (var i = 0; i < z.length; i++) if (nav.indexOf(z[i]) >= 0) return { code: z[i], why: 'tz+nav' };
        return { code: z[0], why: 'tz' };
      }
      return { code: z, why: 'tz' };
    }
    for (var k = 0; k < nav.length; k++) if (supported(nav[k])) return { code: nav[k], why: 'nav' };
    return { code: 'en', why: 'default' };
  }

  function detect() {
    var saved = null, tz = '';
    // voľba z tejto návštevy (aj z odkazu ?lang) má prednosť pred trvalo uloženou
    try { saved = sessionStorage.getItem('lang') || localStorage.getItem('lang'); } catch (e) {}
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var nav = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    var d = decide({
      search: location.search, saved: saved, tz: tz, langs: nav,
      bot: navigator.webdriver === true || BOT.test(navigator.userAgent || '')
    });
    // jazyk z odkazu platí do konca návštevy aj na ďalších stránkach (podstránka Projekty), trvalo sa neukladá
    if (d.why === 'url') { try { sessionStorage.setItem('lang', d.code); } catch (e) {} }
    return d;
  }

  function save(c) {
    try { localStorage.setItem('lang', c); sessionStorage.setItem('lang', c); } catch (e) {}
  }

  /* ---- výber jazyka v hlavičke: glóbus + zoznam ---------------------------- */
  var GLOBE = '<svg class="lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9z"/></svg>';
  var CHEV = '<svg class="lang-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

  function mountPicker(host, getLang, onPick) {
    if (!host) return { refresh: function () {} };
    host.classList.add('lang-pick');
    host.removeAttribute('role');
    host.innerHTML = '<button type="button" class="lang-btn" aria-haspopup="listbox" aria-expanded="false">' + GLOBE
      + '<span class="lang-code"></span>' + CHEV + '</button>'
      + '<ul class="lang-menu" role="listbox" tabindex="-1" hidden></ul>';
    var btn = host.querySelector('.lang-btn'), menu = host.querySelector('.lang-menu'), active = -1;

    function items() { return menu.querySelectorAll('[role="option"]'); }
    function fill() {
      var cur = getLang();
      btn.querySelector('.lang-code').textContent = cur.toUpperCase();
      btn.setAttribute('aria-label', ui('language', cur) + ': ' + nameOf(cur));
      btn.title = ui('language', cur);
      menu.setAttribute('aria-label', ui('language', cur));
      menu.innerHTML = LANGS.map(function (L) {
        return '<li role="option" id="lang-opt-' + L.code + '" data-l="' + L.code + '" lang="' + L.code + '" aria-selected="'
          + (L.code === cur ? 'true' : 'false') + '"><span class="lang-name">' + L.name + '</span><span class="lang-iso">'
          + L.code.toUpperCase() + '</span></li>';
      }).join('');
    }
    function mark(i) {
      var it = items();
      if (!it.length) return;
      active = (i + it.length) % it.length;
      it.forEach(function (el, k) { el.classList.toggle('is-active', k === active); });
      menu.setAttribute('aria-activedescendant', it[active].id);
      it[active].scrollIntoView({ block: 'nearest' });
    }
    function open() {
      fill();
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      host.classList.add('is-open');
      mark(CODES.indexOf(getLang()));
      menu.focus();
    }
    function close(focusBtn) {
      if (menu.hidden) return;
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      host.classList.remove('is-open');
      if (focusBtn) btn.focus();
    }
    function pick(c) {
      close(true);
      if (c && c !== getLang()) onPick(c);
    }
    btn.onclick = function () { if (menu.hidden) open(); else close(true); };
    btn.onkeydown = function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
    };
    menu.onclick = function (e) {
      var li = e.target.closest ? e.target.closest('[role="option"]') : null;
      if (li) pick(li.getAttribute('data-l'));
    };
    menu.onkeydown = function (e) {
      var it = items();
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(active - 1); }
      else if (e.key === 'Home') { e.preventDefault(); mark(0); }
      else if (e.key === 'End') { e.preventDefault(); mark(it.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (it[active]) pick(it[active].getAttribute('data-l')); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key.length === 1 && /\S/.test(e.key)) {
        // písmeno skočí na jazyk, ktorého názov ním začína
        var ch = e.key.toLowerCase();
        for (var k = 1; k <= it.length; k++) {
          var j = (active + k) % it.length;
          if (it[j].textContent.trim().toLowerCase().indexOf(ch) === 0) { mark(j); break; }
        }
      }
      e.stopPropagation();   // klávesy v zozname nespúšťajú skratky stránky
    };
    menu.onmousemove = function (e) {
      var li = e.target.closest ? e.target.closest('[role="option"]') : null;
      if (li) { var it = Array.prototype.indexOf.call(items(), li); if (it !== active) mark(it); }
    };
    document.addEventListener('click', function (e) { if (!host.contains(e.target)) close(false); });
    fill();
    return { refresh: fill, close: close };
  }

  window.I18N = {
    LANGS: LANGS, CODES: CODES, UI: UI,
    hash: hash, t: t, ui: ui, plural: plural, supported: supported, nameOf: nameOf,
    isLoaded: isLoaded, load: load, decide: decide, detect: detect, save: save, mountPicker: mountPicker
  };
})();
