/* NEXA bridge: keeps the existing design, wires every control to the real engine */
(function () {
  var app = document.getElementById('nx-app');
  if (!app) return;
  function pick(s) { return app.querySelector(s); }
  function show() { app.hidden = false; document.documentElement.style.overflow = 'hidden'; }
  function hide() { app.hidden = true; document.documentElement.style.overflow = ''; }
  function route(mode) {
    show();
    var el = null;
    if (mode === 'library') el = pick('.tab[data-tab="library"]');
    else if (mode === 'notifications') el = pick('.tab[data-tab="notifications"]');
    else if (mode === 'dashboard' || mode === 'account' || mode === 'settings') el = pick('.tab[data-tab="dashboard"]');
    if (el) { el.click(); }
    else if (window.NX_OPEN) { window.NX_OPEN(mode); }
    else { var c = pick('.tab[data-tab="library"]'); if (c) c.click(); }
    if (mode === 'settings' && window.NX_GO) {
      setTimeout(function () { var b = app.querySelector('#btn-open-settings'); if (b) b.click(); }, 200);
    }
  }
  window.NX_ROUTE = route;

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

  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-nx]');
    if (card) { e.preventDefault(); var mm = card.getAttribute('data-nx'); route(mm === 'video' ? 'videogen' : mm); return; }
    var chip = e.target.closest('.chips .chip');
    if (chip) { e.preventDefault(); route(CHIP[textOf(chip)] || 'chat'); return; }
    var go = e.target.closest('.search .go');
    if (go) {
      e.preventDefault();
      var inp = document.querySelector('.search input');
      var t = inp ? inp.value.trim() : '';
      route('chat');
      if (t && window.NX_SEND) setTimeout(function () { window.NX_SEND(t); if (inp) inp.value = ''; }, 120);
      return;
    }
    var nav = e.target.closest('.nav-item, .mnav a, .mnav button, .tabbar a, .tabbar button');
    if (nav) {
      var m = NAV[textOf(nav)];
      if (m) { e.preventDefault(); if (m === 'home') { hide(); return; } route(m); return; }
    }
    if (e.target.closest('.brand')) { /* keep default */ }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var inp = document.querySelector('.search input');
    if (inp && document.activeElement === inp) {
      e.preventDefault();
      var t = inp.value.trim();
      route('chat');
      if (t && window.NX_SEND) setTimeout(function () { window.NX_SEND(t); inp.value = ''; }, 120);
    }
  });

  // close button inside the overlay
  var btn = document.createElement('button');
  btn.className = 'close-app';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'رجوع للرئيسية');
  btn.innerHTML = '<svg class="ic" style="width:18px;height:18px"><use href="#i-back"/></svg>';
  btn.addEventListener('click', hide);
  app.appendChild(btn);

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
})();
