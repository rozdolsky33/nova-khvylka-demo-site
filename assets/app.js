/* Shared demo logic: language switch, demo navigation, helpers. Static only — no server, no real data. */
(function () {
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';
  var LANG_KEY = 'nh-demo-lang';

  function getLang() {
    try { return localStorage.getItem(LANG_KEY) || 'uk'; } catch (e) { return 'uk'; }
  }
  function setLang(l) {
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.setAttribute('lang', l === 'uk' ? 'uk' : 'en');
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    document.querySelectorAll('[data-ph-' + l + ']').forEach(function (el) {
      el.setAttribute('placeholder', el.getAttribute('data-ph-' + l));
    });
    document.querySelectorAll('.langsw button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-set') === l);
    });
    (window.__langHooks || []).forEach(function (fn) { fn(l); });
  }

  window.App = {
    lang: getLang,
    t: function (o) { return o[getLang()] || o.uk; },
    onLang: function (fn) { (window.__langHooks = window.__langHooks || []).push(fn); },
    money: function (n) { return '$' + n.toLocaleString(getLang() === 'uk' ? 'uk-UA' : 'en-US'); },
    toast: function (o) {
      var el = document.querySelector('.toast');
      if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
      el.textContent = typeof o === 'string' ? o : App.t(o);
      el.classList.add('show');
      clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
    }
  };

  // Demo navigation bar (so reviewers can jump between all screens)
  var links = [
    ['home', 'index.html', 'Сайт школи', 'School site'],
    ['news', 'news.html', 'Новини', 'News'],
    ['register', 'register.html', 'Реєстрація', 'Registration'],
    ['portal', 'portal.html', 'Кабінет батьків', 'Parent portal'],
    ['payments', 'admin/payments.html', 'Адмін: оплати', 'Admin: payments'],
    ['registrations', 'admin/registrations.html', 'Адмін: реєстрації', 'Admin: registrations'],
    ['content', 'admin/content.html', 'Адмін: новини', 'Admin: news'],
    ['roles', 'admin/roles.html', 'Адмін: ролі', 'Admin: roles'],
    ['rada', 'rada.html', 'Шкільна Рада', 'School council'],
    ['pricing', 'pricing.html', 'Тарифи', 'Pricing']
  ];
  var bar = document.createElement('div');
  bar.className = 'demobar';
  var html = '<div class="in"><b>DEMO</b>';
  links.forEach(function (l) {
    html += '<a href="' + root + l[1] + '"' + (l[0] === page ? ' class="on"' : '') + '><span data-l="uk">' + l[2] + '</span><span data-l="en">' + l[3] + '</span></a>';
  });
  html += '<div class="langsw" role="group" aria-label="Language"><button type="button" data-set="uk">UA</button><button type="button" data-set="en">EN</button></div></div>';
  bar.innerHTML = html;
  document.body.insertBefore(bar, document.body.firstChild);
  bar.querySelectorAll('.langsw button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set')); });
  });

  // Shared public-site header and footer for pages that ask for them
  var LOGO = '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="12" fill="#1E3A8A"/><path d="M8 26c4-6 8-6 12 0s8 6 12 0" stroke="#F2C230" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M8 18c4-6 8-6 12 0s8 6 12 0" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>';
  function L(uk, en) { return '<span data-l="uk">' + uk + '</span><span data-l="en">' + en + '</span>'; }
  window.App.L = L;
  var sh = document.getElementById('site-head');
  if (sh) {
    sh.outerHTML = '<header class="site-head"><div class="in"><a class="brand" href="' + root + 'index.html">' + LOGO +
      '<span><span class="name">Нова Хвилька</span><span class="sub">' + L('Школа українознавства · Бруклін', 'School of Ukrainian Studies · Brooklyn') + '</span></span></a>' +
      '<button class="btn plain sm menu-btn" type="button">' + L('Меню', 'Menu') + '</button>' +
      '<nav class="nav" aria-label="Main"><a href="' + root + 'index.html#about">' + L('Школа', 'School') + '</a><a href="' + root + 'news.html">' + L('Новини', 'News') + '</a><a href="' + root + 'index.html#parents">' + L('Батькам', 'Parents') + '</a><a href="' + root + 'index.html#events">' + L('Події', 'Events') + '</a><a href="' + root + 'index.html#contact">' + L('Контакти', 'Contact') + '</a></nav>' +
      '<a class="btn ghost sm" href="' + root + 'portal.html">' + L('Кабінет батьків', 'Parent login') + '</a></div></header>';
  }
  var sf = document.getElementById('site-foot');
  if (sf) {
    sf.outerHTML = '<footer class="foot"><div class="wrap row" style="justify-content:space-between; gap:30px"><div><div class="display" style="color:#fff; font-weight:700">Нова Хвилька</div><div>125 Main Street, Brooklyn, NY 11201 · info@novakhvylka.example</div></div><div>' + L('Демо-макет. Усі дані вигадані.', 'Demo mockup. All data is made up.') + '</div></div></footer>';
  }

  // Admin sidebar for admin pages
  var side = document.getElementById('admin-side');
  if (side) {
    var items = [
      ['h', 'Школа', 'School'],
      ['registrations', 'registrations.html', 'Реєстрації', 'Registrations'],
      ['payments', 'payments.html', 'Оплати', 'Payments'],
      ['h', 'Сайт', 'Website'],
      ['content', 'content.html', 'Новини та фото', 'News & photos'],
      ['h', 'Налаштування', 'Settings'],
      ['roles', 'roles.html', 'Користувачі й ролі', 'Users & roles']
    ];
    var s = '<a href="' + root + 'index.html" style="font-family:Unbounded,sans-serif; font-weight:700; color:#fff; padding:4px 10px 12px">' + L('Адмінка школи', 'School admin') + '</a>';
    items.forEach(function (it) {
      if (it[0] === 'h') s += '<div class="h">' + L(it[1], it[2]) + '</div>';
      else s += '<a href="' + it[1] + '"' + (it[0] === page ? ' class="on"' : '') + '>' + L(it[2], it[3]) + '</a>';
    });
    side.innerHTML = s;
  }

  // Any extra language buttons on the page
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(getLang() === 'uk' ? 'en' : 'uk'); });
  });

  // Mobile menu
  var mb = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
  if (mb && nav) mb.addEventListener('click', function () { nav.classList.toggle('open'); });

  // Fake actions: buttons with data-toast show a message instead of doing anything
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-toast-uk]');
    if (t) { e.preventDefault(); App.toast({ uk: t.getAttribute('data-toast-uk'), en: t.getAttribute('data-toast-en') }); }
  });

  setLang(getLang());
})();
