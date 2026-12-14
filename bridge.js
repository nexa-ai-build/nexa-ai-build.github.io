/* NEXA bridge — the design stays as it is; every control drives the real engine */
(function () {
  var app = document.getElementById('nx-app');
  if (!app) return;
  function pick(s) { return app.querySelector(s); }
  function show() { app.hidden = false; document.documentElement.style.overflow = 'hidden'; }
  function hide() { app.hidden = true; document.documentElement.style.overflow = ''; }

  var NAV = {
    'الرئيسية': 'home', 'المحادثة': 'chat', 'الوكيل الذكي': 'agent', 'الصور': 'studio', 'الفيديو': 'videogen',
    'الصوت': 'voice', 'PDF': 'pdf', 'الترجمة': 'translate', 'الكتابة': 'write', 'البرمجة': 'code',
    'البحث': 'search', 'المكتبة': 'library', 'التواصل الاجتماعي': 'social', 'الملفات': 'library',
    'النماذج': 'dashboard', 'الحساب': 'dashboard', 'الاشتراكات': 'dashboard', 'سجل الاستخدام': 'dashboard',
    'المحفوظة': 'library', 'المشاركة': 'library', 'لوحة التحكم': 'dashboard', 'الإعدادات': 'settings',
    'المساعدة': 'dashboard', 'تسجيل الخروج': 'dashboard', 'الإشعارات': 'notifications', 'حسابي': 'dashboard'
  };
  var CHIP = { 'ابحث بعمق': 'search', 'حل مقالًا': 'write', 'اكتب مقالًا': 'write', 'أنشئ صورة': 'studio' };

  function textOf(el) { return (el && el.textContent || '').replace(/\s+/g, ' ').trim(); }

  function route(mode) {
    if (mode === 'home') { hide(); return; }
    show();
    var el = null;
    if (mode === 'library') el = pick('.tab[data-tab="library"]');
    else if (mode === 'notifications') el = pick('.tab[data-tab="notifications"]');
    else if (mode === 'dashboard' || mode === 'account' || mode === 'settings') el = pick('.tab[data-tab="dashboard"]');
    if (el) el.click();
    else if (window.NX_OPEN) window.NX_OPEN(mode);
    else { var c = pick('.tab[data-tab="library"]'); if (c) c.click(); }
    if (mode === 'settings') setTimeout(function () { var b = app.querySelector('#btn-open-settings'); if (b) b.click(); }, 220);
  }
  window.NX_ROUTE = route;

  function sendFromSearch(inp) {
    var t = inp ? inp.value.trim() : '';
    route('chat');
    if (t && window.NX_SEND) setTimeout(function () { window.NX_SEND(t); if (inp) inp.value = ''; }, 140);
  }

  /* One capture-phase handler: it runs before the old preview script, and
     stops the event so its "not connected yet" toast can never fire. */
  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-nx]');
    var chip = e.target.closest('.chips .chip');
    var go = e.target.closest('.search .go');
    var nav = e.target.closest('.nav-item, .mnav a, .mnav button, .tabbar a, .tabbar button');
    if (!card && !chip && !go && !nav) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    if (card) { route(card.getAttribute('data-nx')); return; }
    if (chip) { route(CHIP[textOf(chip)] || 'chat'); return; }
    if (go) { sendFromSearch(document.querySelector('.search input')); return; }
    var m = NAV[textOf(nav)];
    if (m) route(m);
  }, true);

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var inp = document.querySelector('.search input');
    if (inp && document.activeElement === inp) { e.preventDefault(); sendFromSearch(inp); }
    if (e.key === 'Escape') hide();
  });

  var btn = document.createElement('button');
  btn.className = 'close-app';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'رجوع للرئيسية');
  btn.innerHTML = '<svg class="ic" style="width:18px;height:18px"><use href="#i-back"/></svg>';
  btn.addEventListener('click', function (ev) { ev.stopPropagation(); hide(); }, true);
  app.appendChild(btn);

  /* deep link: /?open=chat (or #chat) opens that tab and keeps it open */
  (function () {
    var m = (location.search.match(/[?&]open=([a-z]+)/i) || [])[1] || (location.hash || '').replace('#', '');
    if (!m) return;
    var n = 0;
    var t = setInterval(function () {
      n++;
      if (window.NX_OPEN) {
        try { app.hidden = false; document.documentElement.style.overflow = 'hidden'; window.NX_OPEN(m); } catch (e) {}
      }
      if (n >= 25) clearInterval(t);
    }, 100);
  })();
})();
