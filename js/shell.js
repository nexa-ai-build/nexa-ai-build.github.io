/* Shared behaviour for every screen: identity, quota, owner gating, honest "soon" states, real data. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let toastEl = $('#n-toast');
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.id = 'n-toast'; document.body.appendChild(toastEl); }
  let tTimer;
  const toast = (msg) => {
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(tTimer); tTimer = setTimeout(() => toastEl.classList.remove('on'), 2800);
  };

  // Server and network errors reach the user in Arabic, never as "fetch failed" or "http 500".
  const arErr = (e, fallback) => {
    const m = String((e && e.message) || '');
    if (/fetch failed|failed to fetch|networkerror|network error|econnrefused|enotfound/i.test(m)) return 'مفيش اتصال بالسيرفر. اتأكد من النت وجرّب تاني.';
    if (/\bhttp 5\d\d/.test(m)) return 'السيرفر وقع وهو بيجيب البيانات. جرّب تاني بعد شوية.';
    if (/\bhttp 4\d\d/.test(m)) return 'الطلب اترفض. حدّث الصفحة أو سجّل خروج ودخول وجرّب تاني.';
    if (/timeout|aborted|abort/i.test(m)) return 'الطلب خد وقت طويل. جرّب تاني.';
    if (/[\u0600-\u06FF]/.test(m)) return m;
    return fallback || 'حصلت مشكلة مش متوقعة. جرّب تاني.';
  };
  // A visible loading state, so a slow fetch never looks like an empty screen.
  const loadingBox = (host, label) => {
    if (!host || host.dataset.loaded === '1') return;
    host.innerHTML = '<div class="empty loading" role="status" aria-live="polite"><span class="spin" aria-hidden="true"></span><b>' + esc(label || 'بجيب البيانات…') + '</b><span>ثانية واحدة.</span></div>';
  };
  // The static preview bundle has no server behind it, so it says that plainly instead of
  // showing a connection error the visitor can do nothing about.
  const PREVIEW = !!document.querySelector('meta[name="nexa-preview"]');
  const errBox = (host, msg, retry) => {
    host.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'errbox';
    box.textContent = msg;
    host.appendChild(box);
    if (retry) {
      const b = document.createElement('button');
      b.className = 'btn ghost'; b.textContent = 'جرّب تاني';
      b.addEventListener('click', retry);
      host.appendChild(b);
    }
  };

  const skel = (host, w = '70%') => { if (host) host.innerHTML = `<div class="skel" style="width:${w}"></div>`; };

  const banner = (msg, retry) => {
    const main = $('.main') || document.body;
    const hdr = $('.hdr', main);
    let box = $('#me-banner');
    if (!box) { box = document.createElement('div'); box.id = 'me-banner'; box.style.margin = '0 0 14px'; if (hdr && hdr.nextSibling) main.insertBefore(box, hdr.nextSibling); else main.insertBefore(box, main.firstChild); }
    box.innerHTML = '';
    const e = document.createElement('div'); e.className = 'errbox';
    e.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap';
    const t = document.createElement('span'); t.style.flex = '1'; t.textContent = msg; e.appendChild(t);
    if (retry) { const b = document.createElement('button'); b.className = 'btn ghost'; b.style.height = '32px'; b.textContent = 'جرّب تاني'; b.addEventListener('click', retry); e.appendChild(b); }
    box.appendChild(e);
  };

  $$('[data-soon]').forEach((b) => b.addEventListener('click', () => toast('الخاصية دي لسه مش متاحة في المرحلة دي')));

  const langBtn = $('#lang-toggle');
  if (langBtn) langBtn.addEventListener('click', async () => {
    const next = document.documentElement.lang === 'en' ? 'ar' : 'en';
    langBtn.disabled = true;
    try {
      const r = await fetch('/api/lang', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang: next }) });
      if (!r.ok) throw new Error('failed');
      location.reload();
    } catch (e) { langBtn.disabled = false; toast('مقدرتش أبدّل اللغة. جرّب تاني.'); }
  });

  const langSelect = $('#lang-select');
  if (langSelect) {
    langSelect.value = document.documentElement.lang === 'en' ? 'en' : 'ar';
    langSelect.addEventListener('change', async () => {
      const msg = $('#lang-msg');
      langSelect.disabled = true;
      if (msg) msg.textContent = 'بيتحفظ…';
      try {
        const r = await fetch('/api/lang', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang: langSelect.value }) });
        if (!r.ok) throw new Error('failed');
        location.reload();
      } catch (e) {
        langSelect.disabled = false;
        if (msg) msg.innerHTML = '<span class="tag off">فشل</span> مقدرتش أحفظ اللغة. جرّب تاني.';
      }
    });
  }

  const logout = $('#logout');
  if (logout) logout.addEventListener('click', async () => {
    await fetch('/api/logout', { method: 'POST' });
    location.href = '/login';
  });

  const revoke = $('#revoke-all');
  if (revoke) revoke.addEventListener('click', async () => {
    revoke.disabled = true;
    const host = $('#revoke-msg');
    try {
      const r = await fetch('/api/sessions/revoke-all', { method: 'POST' });
      if (!r.ok) throw new Error('failed');
      if (host) host.innerHTML = '<div class="okbox">تم. كل الجلسات اتقفلت، وهترجع لشاشة الدخول.</div>';
      setTimeout(() => { location.href = '/login'; }, 1200);
    } catch (e) {
      if (host) host.innerHTML = '<div class="errbox">مقدرتش أقفل الجلسات. جرّب تاني.</div>';
      revoke.disabled = false;
    }
  });

  const LOCALE = window.LOCALE || (document.documentElement.lang === 'en' ? 'en-GB' : 'ar-EG');
  const fmt = (d) => { try { return new Date(d).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' }); } catch (_) { return d; } };

  const loadUsage = async () => {
    const host = $('[data-usage-table]');
    loadingBox(host);
    const tag = $('[data-usage-tag]');
    try {
      const r = await fetch('/api/usage', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (tag) { tag.textContent = d.total + ' طلب مسجّل'; tag.className = 'tag ok'; }
      if (!d.days.length) {
        host.innerHTML = '<div class="empty"><img src="/icons/logomark.png" alt=""><b>مفيش طلبات لسه</b><span>أول ما تبعت رسالة في المحادثة، هتظهر هنا بالتاريخ.</span></div>';
      } else {
        const rows = d.days.map((x) => `<tr><td>${esc(x.day)}</td><td>${x.count}</td></tr>`).join('');
        host.innerHTML = `<table class="tb"><thead><tr><th>اليوم</th><th>عدد الطلبات</th></tr></thead><tbody>${rows}</tbody></table>`;
      }
      const msgs = $('[data-usage-msgs]');
      if (msgs) {
        if (!d.messages.length) msgs.innerHTML = '<p class="muted">مفيش رسائل محفوظة لسه.</p>';
        else msgs.innerHTML = '<div class="list">' + d.messages.map((m) =>
          `<div class="li"><span class="nm">${m.role === 'user' ? 'أنت' : 'NEXA'}</span><span class="sp"></span><span class="ds">${esc((m.body || '').slice(0, 90))}${(m.body || '').length > 90 ? '…' : ''}</span></div>`).join('') + '</div>';
      }
    } catch (e) {
      if (tag) { tag.textContent = 'مش قادر أحمّل'; tag.className = 'tag off'; }
      errBox(host, 'مقدرتش أجيب سجل الاستخدام من السيرفر.', loadUsage);
    }
  };

  let adminQuery = '';
  const loadAdmin = async () => {
    const host = $('[data-admin-stats]');
    loadingBox(host);
    try {
      const r = await fetch('/api/admin/stats' + (adminQuery ? '?q=' + encodeURIComponent(adminQuery) : ''), { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      host.innerHTML = [
        ['المستخدمين', d.users], ['رسائل النهاردة', d.messagesToday],
        ['طلبات النهاردة', d.requestsToday], ['جلسات شغالة', d.activeSessions],
        ['سقف المزوّد النهاردة', d.providerUsed + ' / ' + d.providerCap],
      ].map(([k, v]) => `<div class="stat"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
      const alertsHost = $('[data-admin-alerts]');
      if (alertsHost) {
        alertsHost.innerHTML = d.alerts.length
          ? d.alerts.map((a) => `<div class="li"><span class="nm">${esc(a.email)}</span><span class="sp"></span>
              <span class="tag ${a.level >= 90 ? 'off' : ''}">${a.pct}% من ${a.limit} — ${a.level >= 90 ? 'قرب يخلص' : 'تجاوز 70%'}</span></div>`).join('')
          : '<p class="muted">مفيش مستخدم عدّى 70% من حصته النهاردة.</p>';
      }
      const uh = $('[data-admin-users]');
      if (uh) {
        const canEdit = !!window.__IS_OWNER;
        uh.innerHTML = '<table class="tb"><thead><tr><th>الإيميل</th><th>الاسم</th><th>الدور</th><th>الخطة</th><th>انضم</th><th>الحساب</th></tr></thead><tbody>' +
          d.recentUsers.map((u) => `<tr><td>${esc(u.email)}</td><td>${esc(u.name || '—')}</td>
            <td>${canEdit && !u.is_owner
              ? `<select class="role-sel" data-role-user="${u.id}" aria-label="${(window.__LANG === 'en' ? 'Role' : 'دور')} ${esc(u.email)}">
                   <option value="user"${u.role === 'user' ? ' selected' : ''}>مستخدم</option>
                   <option value="admin"${u.role === 'admin' ? ' selected' : ''}>مسؤول</option>
                   <option value="owner"${u.role === 'owner' ? ' selected' : ''}>مالك</option>
                 </select>`
              : `<span class="tag ok">${u.role === 'owner' ? 'مالك' : u.role === 'admin' ? 'مسؤول' : 'مستخدم'}</span>`}</td>
            <td>${canEdit
              ? `<select class="role-sel" data-plan-user="${u.id}" aria-label="${(window.__LANG === 'en' ? 'Plan' : 'خطة')} ${esc(u.email)}">
                   <option value="free"${u.plan === 'free' ? ' selected' : ''}>مجاني · 20/يوم</option>
                   <option value="pro"${u.plan === 'pro' ? ' selected' : ''}>احترافي · 300/يوم</option>
                   <option value="business"${u.plan === 'business' ? ' selected' : ''}>أعمال · 1500/يوم</option>
                 </select>`
              : `<span class="tag">${esc(u.plan || 'free')} · ${esc(String(u.daily_limit || 20))}/يوم</span>`}</td>
            <td>${fmt(u.created_at)}</td>
            <td>${canEdit && !u.is_owner ? `<button class="btn ${u.suspended ? 'ghost' : 'danger'}" data-susp="${u.id}" data-on="${u.suspended ? '0' : '1'}">${u.suspended ? 'إعادة تفعيل' : 'إيقاف'}</button>` : (u.suspended ? '<span class="tag off">موقوف</span>' : '')}</td></tr>`).join('') + '</tbody></table>';
        uh.querySelectorAll('[data-susp]').forEach((b) => b.addEventListener('click', async () => {
          b.disabled = true;
          try {
            const r4 = await fetch('/api/admin/users', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ userId: Number(b.dataset.susp), suspended: b.dataset.on === '1' }) });
            const o4 = await r4.json();
            if (!r4.ok) throw new Error(o4.error || 'فشل');
            toast(b.dataset.on === '1' ? 'اتوقف الحساب' : 'اتفعّل الحساب');
            loadAdmin(); loadAudit();
          } catch (e) { toast(arErr(e)); b.disabled = false; }
        }));
        uh.querySelectorAll('[data-plan-user]').forEach((sel) => sel.addEventListener('change', async () => {
          sel.disabled = true;
          try {
            const r3 = await fetch('/api/admin/users', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ userId: Number(sel.dataset.planUser), plan: sel.value }) });
            const out3 = await r3.json();
            if (!r3.ok) throw new Error(out3.error || 'فشل');
            toast('تم تغيير الخطة');
            loadAdmin(); loadAudit();
          } catch (e) { toast(arErr(e)); sel.disabled = false; loadAdmin(); }
        }));
        uh.querySelectorAll('[data-role-user]').forEach((sel) => sel.addEventListener('change', async () => {
          sel.disabled = true;
          try {
            const r2 = await fetch('/api/admin/users', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ userId: Number(sel.dataset.roleUser), role: sel.value }) });
            const out = await r2.json();
            if (!r2.ok) throw new Error(out.error || 'فشل');
            toast('تم تغيير الدور');
            loadAdmin();
            loadAudit();
          } catch (e) {
            toast(arErr(e));
            sel.disabled = false;
            loadAdmin();
          }
        }));
      }
    } catch (e) {
      errBox(host, 'لوحة التحكم للمالك بس، أو السيرفر مش مستجيب.', loadAdmin);
    }
  };

  const fmtBytes = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' ميجا' : n >= 1024 ? Math.round(n / 1024) + ' كيلو' : n + ' بايت');

  const loadBackups = async () => {
    const host = $('[data-backup]');
    loadingBox(host);
    if (!host) return;
    try {
      const r = await fetch('/api/admin/backups', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (!d.last) {
        host.innerHTML = '<div class="empty"><b>مفيش نسخة لسه</b><span>اضغط الزرار تحت عشان تعمل أول نسخة.</span></div>';
        return;
      }
      host.innerHTML = `
        <div class="kv"><span>آخر نسخة</span><span>${new Date(d.last.at).toLocaleString(LOCALE, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })}</span></div>
        <div class="kv"><span>حجمها</span><span>${fmtBytes(d.last.bytes)}</span></div>
        <div class="kv"><span>الجدولة</span><span>كل ${d.intervalHours} ساعات تلقائي</span></div>
        <div class="kv"><span>عدد النسخ المحفوظة</span><span>${d.count} من ${d.keep}</span></div>
        <div class="kv"><span>المكان</span><span dir="ltr" style="font-family:ui-monospace,monospace;font-size:11.5px">${esc(d.dir.replace(/^.*\/nexa-app\//, ''))}</span></div>`;
    } catch (e) {
      errBox(host, 'مقدرتش أجيب حالة النسخ الاحتياطي.', loadBackups);
    }
  };

  const backupNow = $('[id="backup-now"]');
  if (backupNow) backupNow.addEventListener('click', async () => {
    const msg = $('[id="backup-msg"]');
    backupNow.disabled = true;
    if (msg) msg.textContent = 'بيتعمل نسخة…';
    try {
      const r = await fetch('/api/admin/backup', { method: 'POST' });
      const d = await r.json();
      if (!r.ok || !d.ok) throw new Error(d.error || 'failed');
      if (msg) msg.innerHTML = `<span class="tag ok">تمت</span> ${esc(d.file)} · ${fmtBytes(d.bytes)}`;
      await loadBackups();
    } catch (e) {
      if (msg) msg.innerHTML = `<span class="tag off">فشلت</span> ${esc(arErr(e))}`;
    } finally {
      backupNow.disabled = false;
    }
  });

  const AUDIT_LABEL = {
    'auth.login': 'دخول', 'auth.logout': 'خروج', 'auth.link_issued': 'لينك دخول', 'auth.revoke_all': 'إغلاق كل الجلسات',
    'auth.rate_limited': 'محاولات ممنوعة', 'access.denied': 'محاولة وصول مرفوضة', 'csrf.blocked': 'طلب من مصدر غريب',
    'user.role_changed': 'تغيير دور', 'user.created': 'حساب جديد', 'backup.run': 'نسخة احتياطية',
    'file.upload': 'رفع ملف', 'file.delete': 'حذف ملف', 'provider.cap_reached': 'سقف المزوّد',
  };

  const loadIntegrations = async () => {
    const host = $('[data-integrations]');
    loadingBox(host);
    if (!host) return;
    try {
      const r = await fetch('/api/integrations', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      host.innerHTML = '<div class="list">' + d.integrations.map((i) => `
        <div class="li" style="align-items:flex-start">
          <span class="nm">${esc(i.name)}</span>
          <span class="sp"></span>
          <span class="ds" style="text-align:end">
            <span class="tag ${i.configured ? 'ok' : 'off'}">${i.configured ? 'متوصل' : (i.needs === 'none' ? 'مش متوصل' : 'محتاج ' + (i.needs === 'key' ? 'مفتاح' : 'حساب'))}</span>
            <div style="font-size:11.5px;opacity:.75;margin-top:3px">${esc(i.what)}</div>
            <div data-test-msg="${esc(i.key)}" style="font-size:11.5px;margin-top:4px"></div>
          </span>
          <button class="btn ghost" data-test-int="${esc(i.key)}">اختبر</button>
        </div>`).join('') + '</div>';
      host.querySelectorAll('[data-test-int]').forEach((b) => b.addEventListener('click', async () => {
        const key = b.dataset.testInt;
        const msg = host.querySelector('[data-test-msg="' + key + '"]');
        b.disabled = true;
        if (msg) msg.textContent = 'بيختبر فعليًا…';
        try {
          const r2 = await fetch('/api/integrations/' + key + '/test', { method: 'POST' });
          const out = await r2.json();
          if (msg) msg.innerHTML = out.ok ? `<span class="tag ok">شغال</span> ${esc(out.detail || '')}` : `<span class="tag off">مش شغال</span> ${esc(out.error || '')}`;
        } catch (e) { if (msg) msg.textContent = arErr(e); }
        finally { b.disabled = false; }
      }));
    } catch (e) { errBox(host, 'مقدرتش أجيب حالة التكاملات.', loadIntegrations); }
  };

  const loadMetrics = async () => {
    const host = $('[data-metrics]');
    loadingBox(host);
    if (!host) return;
    try {
      const r = await fetch('/api/admin/metrics', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      host.innerHTML = `
        <div class="kv"><span>مدة التشغيل</span><span>${Math.round(d.uptimeSeconds / 60)} دقيقة</span></div>
        <div class="kv"><span>إجمالي الطلبات</span><span>${d.requests}</span></div>
        <div class="kv"><span>أخطاء السيرفر</span><span>${d.errors}</span></div>
        <div class="kv"><span>الذاكرة</span><span>${d.memoryMb} ميجا</span></div>
        ${d.topRoutes.length ? '<div class="hr"></div><p class="muted">أكتر المسارات: ' + d.topRoutes.slice(0, 5).map((x) => esc(x.route) + ' (' + x.n + ')').join(' · ') + '</p>' : ''}`;
    } catch (e) { errBox(host, 'مقدرتش أقرأ عدّادات السيرفر.', loadMetrics); }
  };

  const loadAudit = async () => {
    const host = $('[data-admin-audit]');
    loadingBox(host);
    if (!host) return;
    try {
      const r = await fetch('/api/admin/audit?limit=30', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (!d.entries.length) { host.innerHTML = '<div class="empty"><b>مفيش عمليات مسجلة لسه</b><span>أول عملية حساسة هتظهر هنا.</span></div>'; return; }
      host.innerHTML = '<table class="tb"><thead><tr><th>الوقت</th><th>العملية</th><th>المنفّذ</th><th>التفاصيل</th></tr></thead><tbody>' +
        d.entries.map((e) => `<tr><td>${new Date(e.created_at + 'Z').toLocaleString(LOCALE, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })}</td>
          <td>${esc(AUDIT_LABEL[e.action] || e.action)}</td>
          <td>${esc(e.actor || '—')}</td>
          <td dir="ltr" style="font-family:ui-monospace,monospace;font-size:11px;opacity:.8">${esc(e.target_type || '')} ${esc(e.target_id || '')}</td></tr>`).join('') + '</tbody></table>';
    } catch (e) {
      errBox(host, 'مقدرتش أجيب سجل العمليات.', loadAudit);
    }
  };

  // ---------- Code ----------
  const researchRun = $('[id="research-run"]');
  if (researchRun) {
    const q = $('[id="research-q"]'), msg = $('[id="research-msg"]');
    const panel = $('[id="research-out-panel"]'), out = $('[data-research-out]'), srcBox = $('[data-research-src]');
    const run = async () => {
      const text = (q.value || '').trim();
      if (text.length < 2) { msg.textContent = 'اكتب الموضوع الأول.'; return; }
      researchRun.disabled = true; msg.textContent = 'بيدوّر ويقرا المصادر…';
      panel.hidden = true;
      try {
        const r = await fetch('/api/research', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ query: text }) });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'حصلت مشكلة');
        const fmt = (t) => esc(t || '')
          .replace(/```([\s\S]*?)```/g, (m, code) => '<pre>' + code + '</pre>')
          .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
          .replace(/`([^`]+)`/g, '<code>$1</code>')
          .replace(/\n/g, '<br>');
        out.innerHTML = fmt(d.answer);
        srcBox.innerHTML = (d.sources || []).map((s, i) =>
          '<div class="li"><span class="nm">[' + (i + 1) + '] ' + esc(s.title) + '</span><span class="sp"></span>' +
          '<a class="btn ghost" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">افتح المصدر</a></div>').join('');
        panel.hidden = false;
        msg.textContent = 'المصادر: ' + (d.sources || []).length + ' · الحصة: ' + (d.quota ? d.quota.used + '/' + d.quota.limit : '');
      } catch (e) {
        msg.textContent = arErr(e);
      } finally { researchRun.disabled = false; }
    };
    researchRun.addEventListener('click', run);
    if (q) q.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
  }

  const codeRun = $('[id="code-run"]');
  if (codeRun) {
    let mode = 'create';
    let lastAnswer = '';
    const setMode = (m) => {
      mode = m;
      $$('[data-code-mode]').forEach((b) => { b.classList.toggle('gold', b.dataset.codeMode === m); });
    };
    setMode('create');
    $$('[data-code-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.codeMode)));

    codeRun.addEventListener('click', async () => {
      const msg = $('[id="code-msg"]');
      const panel = $('[id="code-out-panel"]');
      codeRun.disabled = true;
      if (msg) msg.textContent = 'الموديل بيشتغل…';
      try {
        const r = await fetch('/api/code', {
          method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ mode, language: ($('#code-lang') || {}).value, prompt: ($('#code-prompt') || {}).value, code: ($('#code-input') || {}).value }),
        });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'فشل');
        lastAnswer = d.answer;
        panel.hidden = false;
        const html = esc(d.answer)
          .replace(/```(\w*)\n([\s\S]*?)```/g, (m, lang, code) => `<div class="code"><div class="code-h"><span>${esc(lang || d.language)}</span><button type="button" class="copy" data-copy>نسخ</button></div><pre dir="ltr"><code dir="ltr">${code}</code></pre></div>`)
          .replace(/`([^`\n]+)`/g, '<code class="inline" dir="ltr">$1</code>')
          .replace(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*$/gm, (m, h, t2) => (h.length <= 3 ? '<h3>' + t2 + '</h3>' : '<h4>' + t2 + '</h4>'))
          .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
          .replace(/^[-*]\s+/gm, '• ')
          .replace(/\n/g, '<br>');
        $('[data-code-out]').innerHTML = `<p style="line-height:1.9">${html}</p>`;
        if (msg) msg.textContent = '';
        if (d.quota) $$('[data-quota] b').forEach((b) => { b.textContent = String(Math.max(0, d.quota.limit - d.quota.used)); });
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (e) { if (msg) msg.textContent = arErr(e); }
      finally { codeRun.disabled = false; }
    });

    const codeCopy = $('[id="code-copy"]');
    if (codeCopy) codeCopy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(lastAnswer); toast('اتنسخ'); } catch (_) { toast('مقدرتش أنسخ'); }
    });

    const codeDl = $('[id="code-download"]');
    if (codeDl) codeDl.addEventListener('click', () => {
      const ext = { javascript: 'js', typescript: 'ts', python: 'py', php: 'php', java: 'java', csharp: 'cs', sql: 'sql', html: 'html', bash: 'sh' }[($('#code-lang') || {}).value] || 'txt';
      const blob = new Blob([lastAnswer], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'nexa-code.' + ext;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast('اتنزّل الملف');
    });

    const codeSave = $('[id="code-save"]');
    if (codeSave) codeSave.addEventListener('click', async () => {
      const msg = $('[id="code-out-msg"]');
      codeSave.disabled = true;
      try {
        const r = await fetch('/api/library', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind: 'note', title: 'كود ' + ($('#code-lang') || {}).value + ' — ' + new Date().toLocaleDateString('ar-EG'), body: lastAnswer }) });
        if (!r.ok) throw new Error('فشل الحفظ');
        if (msg) msg.textContent = 'اتحفظ في المكتبة';
      } catch (e) { if (msg) msg.textContent = arErr(e); }
      finally { codeSave.disabled = false; }
    });
  }

  // ---------- Documents ----------
  const loadDocs = async () => {
    const host = $('[data-docs-list]');
    loadingBox(host);
    const tag = $('[data-docs-tag]');
    if (!host) return;
    try {
      const r = await fetch('/api/documents', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (tag) { tag.textContent = d.engine === 'pdftotext' ? 'استخراج PDF جاهز' : 'استخراج PDF مش متاح'; tag.className = 'tag ' + (d.engine === 'pdftotext' ? 'ok' : 'off'); }
      if (!d.files.length) { host.innerHTML = '<div class="empty"><b>مفيش ملفات قابلة للقراءة</b><span>ارفع PDF أو ملف نصي من شاشة الملفات.</span></div>'; return; }
      host.innerHTML = '<div class="list">' + d.files.map((f) => `
        <div class="li"><span class="nm">${esc(f.name)}</span><span class="sp"></span>
        <span class="ds">${fmtBytes(f.size)} · ${fmt(f.created_at)}</span>
        <button class="btn ghost" data-open-doc="${esc(f.id)}">اقرأ</button></div>`).join('') + '</div>';
      host.querySelectorAll('[data-open-doc]').forEach((b) => b.addEventListener('click', () => openDoc(b.dataset.openDoc)));
    } catch (e) {
      errBox(host, 'مقدرتش أجيب ملفات المستندات.', loadDocs);
    }
  };

  let currentDoc = null;
  const openDoc = async (fileId) => {
    const panel = $('#doc-panel'), msg = $('#doc-msg');
    panel.hidden = false;
    currentDoc = fileId;
    $('[data-doc-title]').textContent = 'بيستخرج النص…';
    $('[data-doc-meta]').textContent = '';
    $('[data-doc-answer]').innerHTML = '';
    $('[data-doc-text]').textContent = '';
    try {
      const r = await fetch('/api/documents/extract', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fileId }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'فشل الاستخراج');
      $('[data-doc-title]').textContent = d.name;
      $('[data-doc-meta]').textContent = (d.pages ? d.pages + ' صفحة · ' : '') + d.chars + ' حرف' + (d.truncated ? ' (أول جزء من النص)' : '');
      $('[data-doc-text]').textContent = d.text.slice(0, 4000);
      if (msg) msg.textContent = '';
    } catch (e) {
      $('[data-doc-title]').textContent = 'مقدرتش أقرأ الملف';
      if (msg) msg.textContent = arErr(e);
    }
  };

  const docSum = $('[id="doc-summarize"]');
  if (docSum) docSum.addEventListener('click', async () => {
    if (!currentDoc) return;
    const msg = $('#doc-msg'), out = $('[data-doc-answer]');
    docSum.disabled = true;
    if (msg) msg.textContent = 'الموديل بيقرأ المستند…';
    try {
      const r = await fetch('/api/documents/summarize', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fileId: currentDoc, question: ($('#doc-q') || {}).value || '' }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'فشل');
      if (msg) msg.textContent = '';
      const html = esc(d.answer).replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/^[-*]\s+/gm, '• ');
      out.innerHTML = '<h2>جواب الموديل</h2><p style="white-space:pre-wrap;line-height:1.9">' + html + '</p>';
      if (d.quota) $$('[data-quota] b').forEach((b) => { b.textContent = String(Math.max(0, d.quota.limit - d.quota.used)); });
    } catch (e) { if (msg) msg.textContent = arErr(e); }
    finally { docSum.disabled = false; }
  });

  const docCopy = $('[id="doc-copy"]');
  if (docCopy) docCopy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('[data-doc-text]').textContent); toast('اتنسخ النص'); }
    catch (_) { toast('مقدرتش أنسخ'); }
  });

  if ($('[data-docs-list]')) loadDocs();

  // ---------- NEXA Agent ----------
  const AGENT_STATUS = { awaiting_approval: 'مستنية موافقتك', running: 'بتتنفّذ', done: 'خلصت', failed: 'فشلت', canceled: 'اتلغت', draft: 'مسودة' };
  const STEP_STATUS = { pending: 'مستنية', running: 'بتتنفّذ', done: 'تمّت', failed: 'فشلت', skipped: 'اتخطّت' };

  const formatResult = (tool, r) => {
    if (!r) return '';
    if (r.error) return '<span style="color:#F2C08A">' + esc(r.error) + '</span>';
    if (tool === 'files.list') {
      if (!r.count) return 'مفيش ملفات عندك دلوقتي.';
      return 'عندك ' + r.count + ' ملف:<br>' + r.files.map((f) => '• ' + esc(f.name) + ' — ' + fmtBytes(f.size)).join('<br>');
    }
    if (tool === 'files.read') {
      const head = String(r.text || '').split('\n').slice(0, 3).join(' · ').slice(0, 160);
      return 'الملف: ' + esc(r.name) + ' (' + r.chars + ' حرف)<br><span style="opacity:.85">' + esc(head) + '</span>';
    }
    if (tool === 'library.search') {
      if (!r.count) return 'مفيش نتايج في المكتبة عن «' + esc(r.query) + '».';
      return r.count + ' نتيجة عن «' + esc(r.query) + '»:<br>' + r.items.map((i) => '• ' + esc(i.title)).join('<br>');
    }
    if (tool === 'usage.stats') {
      return 'صفوف استخدام مسجلة: ' + (r.rows ? r.rows.length : 0);
    }
    return esc(JSON.stringify(r).slice(0, 200));
  };

  const renderSteps = (steps, withResult) => '<div class="list">' + steps.map((st) => `
    <div class="li" style="align-items:flex-start">
      <span class="nm">${st.position}. ${esc(st.title)}</span>
      <span class="sp"></span>
      <span class="ds" style="text-align:end">
        <span class="tag ${st.status === 'done' ? 'ok' : st.status === 'failed' ? 'off' : ''}">${esc(STEP_STATUS[st.status] || st.status)}</span>
        <span dir="ltr" style="font-family:ui-monospace,monospace;font-size:11px;opacity:.75"> ${esc(st.tool)}</span>
        ${st.why ? `<div style="font-size:11.5px;opacity:.75;margin-top:3px">${esc(st.why)}</div>` : ''}
        ${withResult && st.result ? `<div style="font-size:11.5px;margin-top:5px;opacity:.92;line-height:1.7" dir="auto">${formatResult(st.tool, st.result)}</div>` : ''}
        ${withResult && st.error ? `<div style="font-size:11.5px;margin-top:5px;color:#F2C08A">${esc(st.error)}</div>` : ''}
      </span>
    </div>`).join('') + '</div>';

  const showTask = (t, done) => {
    const panel = $('#agent-plan-panel'), res = $('#agent-result');
    if (panel) { panel.hidden = false; $('[data-agent-steps]').innerHTML = renderSteps(t.steps, done); }
    const appr = $('#agent-approve'), canc = $('#agent-cancel');
    if (appr) appr.style.display = done ? 'none' : '';
    if (canc) canc.style.display = done ? 'none' : '';
    if (done && res) {
      res.hidden = false;
      const failed = t.steps.filter((x) => x.status === 'failed').length;
      const okCount = t.steps.filter((x) => x.status === 'done').length;
      $('[data-agent-result]').innerHTML =
        `<div class="kv"><span>حالة المهمة</span><span>${esc(AGENT_STATUS[t.status] || t.status)}</span></div>
         <div class="kv"><span>خطوات ناجحة</span><span>${okCount}</span></div>
         <div class="kv"><span>خطوات فاشلة</span><span>${failed}</span></div>
         ${failed ? '<p class="muted" style="margin-top:8px">التنفيذ وقف عند أول خطوة فاشلة، والخطوات اللي بعدها اتخطّت.</p>' : ''}
         ${t.report ? `<div class="hr"></div><h2>تقرير الوكيل</h2><p style="line-height:1.9;white-space:pre-wrap">${esc(t.report)}</p>` : ''}`;
    }
    if (t.steps) {
      const panel2 = $('#agent-plan-panel');
      if (panel2) panel2.querySelector('h2').textContent = done ? 'الخطة والتنفيذ' : 'الخطة — محتاجة موافقتك';
    }
  };

  const loadAgentList = async () => {
    const host = $('[data-agent-list]');
    loadingBox(host);
    if (!host) return;
    try {
      const r = await fetch('/api/agent', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (!d.tasks.length) { host.innerHTML = '<div class="empty"><b>مفيش مهام لسه</b><span>اكتب هدف فوق واضغط «اعمل خطة».</span></div>'; return; }
      host.innerHTML = '<div class="list">' + d.tasks.map((t) => `
        <div class="li"><span class="nm">${esc(t.title)}</span><span class="sp"></span>
        <span class="ds">${esc(AGENT_STATUS[t.status] || t.status)} · ${fmt(t.created_at)}</span>
        <button class="btn ghost" data-open-task="${t.id}">افتح</button></div>`).join('') + '</div>';
      host.querySelectorAll('[data-open-task]').forEach((b) => b.addEventListener('click', async () => {
        const r2 = await fetch('/api/agent/' + b.dataset.openTask, { headers: { accept: 'application/json' } });
        if (!r2.ok) return;
        const t = await r2.json();
        showTask(t, t.status !== 'awaiting_approval');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }));
    } catch (e) {
      errBox(host, 'مقدرتش أجيب المهام من السيرفر.', loadAgentList);
    }
  };

  const planBtn = $('#agent-plan');
  if (planBtn) {
    let currentTask = null;
    planBtn.addEventListener('click', async () => {
      const goal = ($('#agent-goal') || {}).value || '';
      const msg = $('#agent-msg');
      if (!goal.trim()) { if (msg) msg.textContent = 'اكتب الهدف الأول.'; return; }
      planBtn.disabled = true;
      if (msg) msg.textContent = 'بيفكر ويعمل خطة…';
      try {
        const r = await fetch('/api/agent/plan', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ goal }) });
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'فشل');
        if (d.blocked) { if (msg) msg.textContent = 'مش ممكن: ' + d.blocked; return; }
        currentTask = d.taskId;
        if (msg) msg.textContent = 'الخطة جاهزة — راجعها قبل التنفيذ.';
        $('#agent-result').hidden = true;
        showTask({ steps: d.steps, status: d.status }, false);
        loadAgentList();
      } catch (e) { if (msg) msg.textContent = arErr(e); }
      finally { planBtn.disabled = false; }
    });

    const approve = $('#agent-approve');
    if (approve) approve.addEventListener('click', async () => {
      if (!currentTask) return;
      const msg = $('#agent-run-msg');
      approve.disabled = true;
      if (msg) msg.textContent = 'بتتنفّذ…';
      try {
        const r = await fetch('/api/agent/' + currentTask + '/approve', { method: 'POST' });
        const t = await r.json();
        if (!r.ok) throw new Error(t.error || 'فشل');
        if (msg) msg.textContent = '';
        showTask(t, true);
        loadAgentList();
      } catch (e) { if (msg) msg.textContent = arErr(e); }
      finally { approve.disabled = false; }
    });

    const cancel = $('#agent-cancel');
    if (cancel) cancel.addEventListener('click', async () => {
      if (!currentTask) return;
      try {
        const r = await fetch('/api/agent/' + currentTask + '/cancel', { method: 'POST' });
        const t = await r.json();
        if (!r.ok) throw new Error(t.error || 'فشل');
        $('#agent-plan-panel').hidden = true;
        $('#agent-msg').textContent = 'اتلغت المهمة قبل التنفيذ.';
        loadAgentList();
      } catch (e) { $('#agent-run-msg').textContent = arErr(e); }
    });

    loadAgentList();
  }

  const loadAccount = (me) => {
    const kv = $('[data-account-kv]');
    if (kv) kv.innerHTML = `
      <div class="kv"><span>الاسم</span><span>${esc(me.name)}</span></div>
      <div class="kv"><span>الإيميل</span><span>${esc(me.email)}</span></div>
      <div class="kv"><span>طريقة الدخول</span><span>لينك على الإيميل</span></div>
      <div class="kv"><span>النوع</span><span>${me.isOwner ? 'مالك' : 'مستخدم'}</span></div>`;
    const q = $('[data-account-quota]');
    if (q) q.innerHTML = `
      <div class="kv"><span>طلبات النهاردة</span><span>${me.quota.used} / ${me.quota.limit}</span></div>
      <div class="kv"><span>التجديد</span><span>${new Date(me.quota.resetAt).toLocaleString(LOCALE, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })}</span></div>
      <div class="kv"><span>حالة المحادثة</span><span>${me.gemini ? 'متوصلة' : 'مش متوصلة — مفتاح المزوّد مش موجود'}</span></div>`;
    const t = $('[data-acct-tag]');
    if (t) { t.textContent = me.isOwner ? 'مالك' : 'مستخدم'; t.className = 'tag ok'; }
  };

  const loadModels = async () => {
    const list = $('[data-models-list]');
    const tag = $('[data-models-tag]');
    if (!list) return;
    skel(list, '55%');
    try {
      const r = await fetch('/api/models', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (tag) { tag.textContent = d.configured ? 'مزوّد متصل' : 'محتاج مفتاح'; tag.className = 'tag ' + (d.configured ? 'ok' : 'off'); }
      const STATE = { connected: ['متصل', 'ok'], error: ['فشل', 'off'], untested: ['محتاج اختبار', ''] };
      list.innerHTML = '<div class="list">' + d.models.map((m) => {
        const [label, cls] = STATE[m.state] || STATE.untested;
        return `<div class="li${m.selected ? ' on' : ''}">
          <span class="nm">${esc(m.label)}</span>
          <span class="sp"></span>
          <span class="ds" dir="ltr" style="font-family:ui-monospace,monospace;font-size:11px;opacity:.8">${esc(m.id)}</span>
          <span class="tag ${cls}">${label}</span>
          ${m.selected ? '<span class="tag ok">المستخدم دلوقتي</span>' : (m.state === 'error' ? '<span class="tag off">مش متاح — فشل اختباره</span>' : `<button class="btn ghost" data-pick-model="${esc(m.id)}">استخدمه</button>`)}
        </div>`;
      }).join('') + '</div>';
      list.querySelectorAll('[data-pick-model]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        try {
          const r2 = await fetch('/api/models/select', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: b.dataset.pickModel }) });
          const out = await r2.json();
          if (!r2.ok) throw new Error(out.error || 'فشل');
          toast('اتغيّر الموديل');
          loadModels();
        } catch (e) { toast(arErr(e)); b.disabled = false; }
      }));
      window.__ACTIVE_MODEL = d.active;
    } catch (e) {
      if (tag) { tag.textContent = 'مش قادر أحمّل'; tag.className = 'tag off'; }
      errBox(list, 'مقدرتش أقرأ قايمة النماذج من السيرفر.', loadModels);
    }
  };

  const applyFeatureBadges = async () => {
    const nodes = $$('[data-feature]');
    if (!nodes.length) return;
    try {
      const r = await fetch('/api/features', { headers: { accept: 'application/json' } });
      if (!r.ok) return;
      const d = await r.json();
      nodes.forEach((n) => {
        const f = d[n.dataset.feature];
        if (!f) return;
        const tag = n.querySelector('[data-feature-tag]');
        if (tag) {
          tag.textContent = f.live ? 'شغال' : 'مش شغال';
          // keep the .badge class: it carries the pill geometry and position
          tag.classList.toggle('ok', !!f.live);
          tag.classList.toggle('off', !f.live);
        }
        const why = n.querySelector('[data-feature-why]');
        if (why) why.textContent = f.why || f.label;
        if (f.live) {
          n.removeAttribute('data-soon');
          n.classList.remove('soon');
          const badge = n.querySelector('.badge');
          if (badge) badge.style.display = 'none';
        }
      });
    } catch (_) {}
  };

  const modelTest = $('[id="model-test"]');
  if (modelTest) modelTest.addEventListener('click', async () => {
    const msg = $('[id="model-msg"]');
    modelTest.disabled = true;
    if (msg) msg.textContent = 'بينادي الموديل فعليًا…';
    try {
      const r = await fetch('/api/models/test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ model: window.__ACTIVE_MODEL }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'فشل');
      if (msg) msg.innerHTML = d.ok ? `<span class="tag ok">متصل</span> الرد: ${esc(d.reply || '')}` : `<span class="tag off">فشل</span> ${esc(d.error || '')}`;
      loadModels();
    } catch (e) { if (msg) msg.textContent = arErr(e); }
    finally { modelTest.disabled = false; }
  });

  const loadMe = () => fetch('/api/me', { headers: { accept: 'application/json' } })
    .then((r) => { if (r.status === 401) { location.href = '/login'; return null; } if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
    .then((me) => {
      if (!me) return;
      const mb = $('#me-banner'); if (mb) mb.remove();
      $$('[data-name]').forEach((n) => { n.textContent = me.name; });
      $$('[data-email]').forEach((n) => { n.textContent = me.isOwner ? 'مالك المنصة' : ({free:'الخطة المجانية',pro:'الخطة الاحترافية',business:'خطة الأعمال'}[me.quota.plan] || 'الخطة المجانية'); n.title = me.email; });
      $$('[data-avatar]').forEach((n) => { n.textContent = (me.name || '?').trim().charAt(0); });
      $$('[data-quota] b').forEach((b) => { b.textContent = String(Math.max(0, me.quota.limit - me.quota.used)); });
      window.__IS_OWNER = !!me.isOwner;
      $$('[data-owner]').forEach((n) => { if (!me.isOwner) n.remove(); });
      if ($('[data-models-list]')) loadModels();
      if ($('[data-account-kv]')) loadAccount(me);
    })
    .catch(() => {
      if (PREVIEW) {
        banner('دي نسخة معاينة للتصميم بس. المحادثة والبحث ورفع الملفات شغالين على الرابط الحي.');
        $$('[data-name]').forEach((n) => { n.textContent = 'زائر'; });
        $$('[data-email]').forEach((n) => { n.textContent = 'نسخة معاينة'; });
        return;
      }
      banner('مش قادر أتأكد من حسابك دلوقتي — السيرفر مش مستجيب. البيانات تحت ممكن تكون قديمة.', loadMe);
      const kv = $('[data-account-kv]');
      if (kv) errBox(kv, 'مقدرتش أجيب بيانات حسابك من السيرفر.', loadMe);
      const q = $('[data-account-quota]');
      if (q) errBox(q, 'مقدرتش أجيب استهلاكك من السيرفر.', loadMe);
      const tag = $('[data-models-tag]');
      if (tag) { tag.textContent = 'مش قادر أحمّل'; tag.className = 'tag off'; }
    });
  if (document.body.dataset.guest) {
    // a guest sees only what a guest can open
    $$('.side .nav-item, .mnav a').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (href !== '/s/help' && !a.classList.contains('on')) a.remove();
    });
    $$('.side .sep').forEach((x) => x.remove());
    const mnav = $('.mnav');
    if (mnav && !mnav.querySelector('a')) mnav.style.display = 'none';
  } else {
    loadMe();
  }

  const human = (n) => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB';

  const loadFiles = async () => {
    const host = $('[data-files-list]');
    loadingBox(host);
    const tag = $('[data-files-tag]');
    try {
      const r = await fetch('/api/files', { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (tag) {
        const totalMb = Math.round((d.maxUserBytes || d.maxBytes) / 1048576);
        const perFileMb = Math.round(d.maxBytes / 1048576);
        tag.textContent = d.count + ' ملف · ' + human(d.used) + ' من ' + totalMb + ' ميجا';
        tag.title = 'الحد لكل ملف: ' + perFileMb + ' ميجا · الحد لكل حساب: ' + totalMb + ' ميجا';
        tag.className = 'tag ok';
      }
      if (!d.files.length) {
        host.innerHTML = '<div class="empty"><img src="/icons/pdf.png" alt=""><b>مفيش ملفات لسه</b><span>ارفع أول ملف من فوق، وهيتحفظ على السيرفر ويفضل موجود لما ترجع.</span></div>';
        return;
      }
      host.innerHTML = '<div class="list">' + d.files.map((f) =>
        `<div class="li" data-file="${esc(f.id)}">
           <span class="nm">${esc(f.name)}</span>
           <span class="sp"></span>
           <span class="ds">${human(f.size)} · ${fmt(f.created_at)}</span>
           <a class="btn ghost" href="/api/files/${esc(f.id)}" target="_blank" rel="noopener">فتح</a>
           <button class="btn danger" data-del="${esc(f.id)}">حذف</button>
         </div>`).join('') + '</div>';
      host.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        try {
          const r2 = await fetch('/api/files/' + b.dataset.del, { method: 'DELETE' });
          if (!r2.ok) throw new Error('failed');
          loadFiles();
        } catch (e) { b.disabled = false; toast('مقدرتش أحذف الملف. جرّب تاني.'); }
      }));
    } catch (e) {
      if (tag) { tag.textContent = 'مش قادر أحمّل'; tag.className = 'tag off'; }
      errBox(host, 'مقدرتش أجيب ملفاتك من السيرفر.', loadFiles);
    }
  };

  const fInput = $('#f-input');
  if (fInput) fInput.addEventListener('change', () => {
    const n = $('#f-name');
    const f = fInput.files && fInput.files[0];
    if (n) n.textContent = f ? f.name : 'مفيش ملف مختار';
  });

  const upBtn = $('#f-up');
  if (upBtn) upBtn.addEventListener('click', async () => {
    const input = $('#f-input');
    const msg = $('#f-msg');
    const f = input && input.files && input.files[0];
    if (!f) { if (msg) msg.innerHTML = '<div class="errbox">اختار ملف الأول.</div>'; return; }
    upBtn.disabled = true;
    if (msg) msg.innerHTML = '<div class="okbox">بترفع ' + f.name + ' …</div>';
    try {
      const r = await fetch('/api/files?name=' + encodeURIComponent(f.name), {
        method: 'POST', headers: { 'content-type': f.type || 'application/octet-stream' }, body: f,
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'فشل الرفع');
      if (msg) msg.innerHTML = '<div class="okbox">تم رفع ' + f.name + ' (' + human(d.file.size) + ').</div>';
      input.value = '';
      const nm2 = $('#f-name'); if (nm2) nm2.textContent = 'مفيش ملف مختار';
      loadFiles();
    } catch (e) {
      if (msg) msg.innerHTML = '<div class="errbox">' + esc(arErr(e)) + '</div>';
    } finally { upBtn.disabled = false; }
  });

  const KIND = { file: 'ملف', chat: 'محادثة', note: 'ملاحظة' };

  const loadLibrary = async (kind) => {
    const host = $('[data-lib-list]');
    loadingBox(host);
    const tag = $('[data-lib-tag]');
    try {
      const r = await fetch('/api/library' + (kind ? '?kind=' + encodeURIComponent(kind) : ''), { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error('http ' + r.status);
      const d = await r.json();
      if (tag) {
        const total = (d.counts || []).reduce((a, c) => a + c.n, 0);
        tag.textContent = total + ' عنصر محفوظ';
        tag.className = 'tag ok';
      }
      if (!d.items.length) {
        host.innerHTML = '<div class="empty"><img src="/icons/library.png" alt=""><b>المكتبة فاضية</b><span>أي ملف ترفعه أو نتيجة تحفظها هتظهر هنا فورًا.</span></div>';
        return;
      }
      host.innerHTML = '<div class="list">' + d.items.map((it) => {
        const meta = it.meta ? JSON.parse(it.meta) : {};
        const open = meta.fileId ? `<a class="btn ghost" href="/api/files/${esc(meta.fileId)}" target="_blank" rel="noopener">فتح</a>` : '';
        return `<div class="li">
          <span class="nm">${esc(it.title)}</span>
          <span class="ds">${KIND[it.kind] || it.kind} · ${fmt(it.created_at)}</span>
          <span class="sp"></span>
          ${open}
          <button class="btn ghost" data-lview="${esc(it.id)}">اعرض</button>
          <button class="btn ghost" data-lshare="${esc(it.id)}">رابط مشاركة</button>
          <button class="btn danger" data-ldel="${esc(it.id)}">حذف</button>
        </div>`;
      }).join('') + '</div>';
      host.querySelectorAll('[data-lview]').forEach((b) => b.addEventListener('click', () => {
        const it = d.items.find((x) => x.id === b.dataset.lview);
        if (!it) return;
        const box = document.getElementById('lib-view') || (() => {
          const n = document.createElement('div'); n.id = 'lib-view'; n.className = 'panel'; n.style.marginTop = '12px';
          host.parentNode.insertBefore(n, host.nextSibling); return n;
        })();
        box.hidden = false;
        box.innerHTML = `<h2>${esc(it.title)}</h2><p class="muted">${esc(KIND[it.kind] || it.kind)} · ${fmt(it.created_at)}</p>
          <pre style="white-space:pre-wrap;line-height:1.9;font-size:13.5px;max-height:360px;overflow:auto;margin:0">${esc(it.body || '')}</pre>`;
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }));
      host.querySelectorAll('[data-lshare]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        try {
          const r2 = await fetch('/api/library/' + b.dataset.lshare + '/share', { method: 'POST' });
          const out = await r2.json();
          if (!r2.ok) throw new Error(out.error || 'فشل');
          const box = document.getElementById('lib-view') || (() => {
            const n = document.createElement('div'); n.id = 'lib-view'; n.className = 'panel'; n.style.marginTop = '12px';
            host.parentNode.insertBefore(n, host.nextSibling); return n;
          })();
          box.hidden = false;
          box.innerHTML = `<h2>رابط المشاركة</h2><p class="muted">أي حد عنده الرابط يقدر يقرأ العنصر ده بس، من غير تسجيل دخول.</p>
            <div class="field"><input dir="ltr" readonly value="${esc(out.url)}"></div>
            <div style="display:flex;gap:8px;margin-top:10px"><button class="btn ghost" id="copy-share">انسخ الرابط</button>
            <button class="btn danger" data-unshare="${esc(b.dataset.lshare)}">إلغاء المشاركة</button></div>`;
          document.getElementById('copy-share').addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(out.url); toast('اتنسخ الرابط'); } catch (_) { toast('انسخه يدوي'); }
          });
          box.querySelector('[data-unshare]').addEventListener('click', async (e) => {
            e.target.disabled = true;
            const r3 = await fetch('/api/library/' + b.dataset.lshare + '/share', { method: 'DELETE' });
            const o3 = await r3.json().catch(() => ({}));
            box.innerHTML = r3.ok ? '<h2>اتلغت المشاركة</h2><p class="muted">الرابط مبقاش شغال.</p>' : '<p class="muted">' + esc(o3.error || 'فشل') + '</p>';
          });
        } catch (e) { toast(arErr(e)); }
        finally { b.disabled = false; }
      }));
      host.querySelectorAll('[data-ldel]').forEach((b) => b.addEventListener('click', async () => {
        b.disabled = true;
        try { const r2 = await fetch('/api/library/' + b.dataset.ldel, { method: 'DELETE' }); if (!r2.ok) throw new Error(); loadLibrary(kind); }
        catch (e) { b.disabled = false; toast('مقدرتش أحذف العنصر.'); }
      }));
    } catch (e) {
      if (tag) { tag.textContent = 'مش قادر أحمّل'; tag.className = 'tag off'; }
      errBox(host, 'مقدرتش أجيب المكتبة من السيرفر.', () => loadLibrary(kind));
    }
  };

  const filters = $('[data-lib-filters]');
  if (filters) filters.querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => {
    filters.querySelectorAll('[data-kind]').forEach((x) => x.classList.remove('on'));
    b.classList.add('on');
    loadLibrary(b.dataset.kind);
  }));

  if ($('[data-usage-table]')) loadUsage();
  if ($('[data-files-list]')) loadFiles();
  if ($('[data-lib-list]')) loadLibrary('');
  if ($('[data-admin-stats]')) loadAdmin();
  if ($('[data-backup]')) loadBackups();
  if ($$('[data-feature]').length) applyFeatureBadges();
  if ($('[data-admin-audit]')) loadAudit();
  if ($('[data-integrations]')) loadIntegrations();
  if ($('[data-metrics]')) loadMetrics();
  const adminSearch = $('[id="admin-search"]');
  if (adminSearch) {
    let t;
    adminSearch.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => { adminQuery = adminSearch.value.trim(); loadAdmin(); }, 350);
    });
  }
  const bell = $('[data-bell]');
  if (bell) bell.addEventListener('click', () => toast('مفيش إشعارات جديدة'));
})();
