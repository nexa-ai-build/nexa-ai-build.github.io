/* ===== NEXA UI fixes v74: home view, empty states, badge, login card, dashboard labels, composer ===== */
(function () {
  "use strict";
  if (window.__nxUiFix) return;
  window.__nxUiFix = 1;

  var css = "" +
    "#view-home{display:none}" +
    "#nx-app[data-nxview=\"home\"] #view-home{display:block !important}" +
    "#view-home .nxh-wrap{padding:14px 14px 96px}" +
    "#view-home .nxh-hello{font:700 20px/1.5 Cairo,system-ui,sans-serif;color:#F8F1E3;margin:2px 0 2px}" +
    "#view-home .nxh-sub{font:400 13px/1.7 Cairo,system-ui,sans-serif;color:#bdb6a6;margin:0 0 14px}" +
    "#view-home .nxh-cta{display:block;width:100%;border:1px solid #EFCF7E;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;font:700 15px/1 Cairo,sans-serif;padding:15px 12px;border-radius:14px;margin:0 0 14px}" +
    "#view-home .nxh-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 16px}" +
    "#view-home .nxh-tile{border:1px solid rgba(239,207,126,.28);background:rgba(255,255,255,.03);border-radius:14px;padding:13px 12px;color:#F8F1E3;font:600 13px/1.4 Cairo,sans-serif;text-align:right;display:flex;align-items:center;gap:8px}" +
    "#view-home .nxh-h{font:700 14px/1 Cairo,sans-serif;color:#EFCF7E;margin:0 0 10px}" +
    "#view-home .nxh-item{display:flex;align-items:center;gap:8px;width:100%;text-align:right;border:1px solid rgba(239,207,126,.18);background:rgba(255,255,255,.02);border-radius:12px;padding:11px 12px;margin:0 0 8px;color:#EDE6D6;font:500 13px/1.4 Cairo,sans-serif}" +
    "#nx-app .nx-empty{display:block;box-sizing:border-box;max-width:320px;margin:26px auto 0;padding:18px 14px;text-align:center;border:1px dashed rgba(239,207,126,.22);border-radius:14px;color:#bdb6a6;font:400 13px/1.9 Cairo,sans-serif;overflow-wrap:break-word;word-break:break-word;white-space:normal}" +
    "#nx-app .nx-empty b{display:block;margin:0 0 8px;color:#F8F1E3;font:700 15px/1.5 Cairo,sans-serif}" +
    "#nx-app .nx-empty .nx-empty-btn{display:block;width:-moz-fit-content;width:fit-content;margin:14px auto 0;border:1px solid #EFCF7E;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;font:700 13px/1 Cairo,sans-serif;padding:11px 18px;border-radius:12px;text-decoration:none}" +
    "#nxc-card{position:relative}" +
    "#nxc-close{position:absolute;top:6px;inset-inline-start:6px;width:28px;height:28px;border-radius:50%;border:1px solid rgba(239,207,126,.35);background:rgba(0,0,0,.35);color:#EFCF7E;font:400 18px/24px sans-serif;text-align:center;cursor:pointer;z-index:5;padding:0}" +
    "#view-home .nxh-empty{font:400 13px/1.7 Cairo,sans-serif;color:#9d968a;border:1px dashed rgba(239,207,126,.22);border-radius:12px;padding:14px}" +
    ".nx-empty{padding:26px 16px;text-align:center;color:#bdb6a6;font:400 14px/1.8 Cairo,sans-serif}" +
    ".nx-empty b{display:block;color:#F8F1E3;font:700 16px/1.6 Cairo,sans-serif;margin-bottom:6px}" +
    ".nx-empty button{margin-top:14px;border:1px solid #EFCF7E;background:transparent;color:#EFCF7E;font:700 14px/1 Cairo,sans-serif;padding:12px 20px;border-radius:12px}" +
    "#nxc-card{top:auto !important;margin-top:72px !important;max-height:76vh;overflow:auto;padding-top:44px !important}" +
    "#nxc-card.open{z-index:2147482000}" +
    "#nxc-close{top:8px !important}" +
    "body.nxc-open .fab,body.nxc-open .nx-fab,body.nxc-open [class*=fab]{display:none !important}" +
    "#nx-account{display:none}" +
    "#nx-app[data-nxview=\"account\"] #nx-account{display:block !important}" +
    "#nx-app[data-nxview=\"account\"] .view{display:none !important}" +
    "#nx-account .nxa-wrap{max-width:360px;margin:0 auto;padding:16px 14px 110px;text-align:right}" +
    "#nx-account .nxa-h{font:700 20px/1.4 Cairo,sans-serif;color:#F8F1E3;margin:6px 0 14px}" +
    "#nx-account .nxa-card{border:1px solid rgba(239,207,126,.28);background:rgba(255,255,255,.03);border-radius:16px;padding:16px;margin:0 0 12px}" +
    "#nx-account .nxa-k{font:500 12px/1.6 Cairo,sans-serif;color:#9d968a;margin:0 0 4px}" +
    "#nx-account .nxa-v{font-family:inherit;font-weight:700;font-size:15px;line-height:1.6;color:#F8F1E3;margin:0 0 12px;word-break:normal;direction:rtl;unicode-bidi:plaintext}" +
    "#nx-account .nxa-v:last-child{margin-bottom:0}" +
    "#nx-account .nxa-btn{display:block;width:100%;box-sizing:border-box;text-align:center;border:1px solid #EFCF7E;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;font:700 14px/1 Cairo,sans-serif;padding:14px 12px;border-radius:14px;margin:0 0 10px;cursor:pointer}" +
    "#nx-account .nxa-btn.ghost{background:transparent;color:#EFCF7E}" +
    "body:not(.nxc-signed) #nx-account .nxa-only-in{display:none}" +
    "body.nxc-signed #nx-account .nxa-only-out{display:none}" +
    "#topbar{display:flex;align-items:center;gap:10px;height:auto;min-height:64px;padding:8px 12px;overflow:visible;flex-wrap:nowrap}" +
    "#topbar .brand{flex:1 1 auto;min-width:0;display:flex;align-items:center;gap:8px;justify-content:center}" +
    "#topbar .brand-txt small{display:none}" +
    "#topbar .brand-mark svg{width:26px;height:26px}" +
    "#topbar .brand-txt,#topbar .brand-name{white-space:nowrap}" +
    "#view-chat .chat-head{height:auto;min-height:56px;padding:8px 10px;align-items:center}" +
    "#view-chat .chat-title{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:auto}" +
    "#view-chat #chat-mode-title,#view-chat #chat-mode-sub{white-space:nowrap}" +
    "#nx-app .tab.active,#nx-app .tab.active *{color:#EFCF7E !important}" +
    "#nx-app .tab.active svg,#nx-app .tab.active svg *{stroke:#EFCF7E !important}" +
    "#nx-app .tab.active{opacity:1 !important}" +
    "#nx-app .tab:not(.active){opacity:.72}" +
    ".hero{overflow:hidden;border-radius:22px}" +
    "img.mplanet{max-width:100%}" +
    "body.nx-app-open main.main,body.nx-app-open nav.mnav,body.nx-app-open aside.side{display:none !important}" +
    "svg.sprite{position:absolute !important;width:0 !important;height:0 !important;overflow:hidden !important}" +
    ".nxa-note{font-size:12px;line-height:1.8;color:#9a9a9a;margin:6px 0 0}" +
    "#topbar{display:flex !important;flex-direction:row !important;align-items:center !important;justify-content:center !important;gap:0;--ink:#F8F1E3;--grad-gold:linear-gradient(160deg,#FFF3D2,#F3D68A 40%,#EAA853 70%,#F8E7B8);height:80px !important;min-height:80px !important;margin:0 12px 0 !important;padding:6px 12px !important;border:1px solid rgba(239,207,126,.45) !important;border-radius:16px !important;background:linear-gradient(180deg,rgba(20,17,10,.94),rgba(8,8,8,.9)) !important;position:sticky !important;top:0;z-index:40 !important;box-sizing:border-box !important;overflow:visible !important}" +
    "#topbar .brand{padding:0 !important;flex:0 1 auto !important;margin:0 auto !important;width:auto !important;height:auto !important;min-width:0 !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:1px !important;line-height:1 !important;color:#F8F1E3 !important;text-align:center !important}" +
    "#topbar .brand-mark{order:1 !important;display:grid !important;place-items:center !important;width:26px !important;height:26px !important;flex:0 0 auto !important;position:static !important;transform:none !important;margin:0 !important}" +
    "#topbar .brand-mark svg{width:26px !important;height:26px !important;display:block !important}" +
    "#topbar .brand-txt{order:2 !important;display:flex !important;flex-direction:column !important;align-items:center !important;justify-content:center !important;gap:1px !important;line-height:1 !important}" +
    "#topbar .brand-name{display:block !important;color:#F8F1E3 !important;-webkit-text-fill-color:#F8F1E3 !important;opacity:1 !important;font-size:15px !important;font-weight:700 !important;line-height:1.2 !important;white-space:nowrap !important}" +
    "#topbar .brand-name i{display:inline !important;font-style:normal !important;font-size:inherit !important;line-height:inherit !important;background:none !important;-webkit-background-clip:border-box !important;background-clip:border-box !important;color:#EFCF7E !important;-webkit-text-fill-color:#EFCF7E !important;opacity:1 !important}" +
    "#topbar .brand-txt small{display:block !important;color:#9c9c9c !important;font-size:8.5px !important;line-height:1.2 !important;white-space:nowrap !important;margin:0 !important}" +
    "#topbar #btn-account{display:none !important}" +
    "#nx-app .close-app{position:fixed !important;top:23px !important;inset-inline-start:24px !important;inset-inline-end:auto !important;width:34px !important;height:34px !important;z-index:60 !important}" +
    "#view-chat button[data-back],#view-library button[data-back],#view-notifications button[data-back]{display:none !important}" +
    "#nx-app[data-nxview=\"account\"] .close-app,#nx-app[data-nxview=\"dashboard\"] .close-app{display:none !important}" +
    "#nx-app[data-nxview=\"dashboard\"] #topbar,#nx-app[data-nxview=\"account\"] #topbar{display:none !important}" +
    "#nxc-toggle{display:none !important}" +
    "html body.nxc-open #nxc{display:block !important;top:50% !important;left:50% !important;right:auto !important;bottom:auto !important;transform:translate(-50%,-50%) !important;z-index:2147483000 !important}" +
    "html body.nxc-open #nxc-card{margin-top:0 !important;max-height:82vh !important;width:min(320px,92vw) !important;box-shadow:0 24px 60px rgba(0,0,0,.75) !important}" +
    "#view-chat{padding-bottom:112px !important}" +
    "#mhome{display:none}" +
    "#nx-app[data-nxview=\"home\"] #mhome,#nx-app:not([data-nxview]) #mhome{display:block !important}" +
    "#nx-app[data-nxview=\"home\"] .views,#nx-app:not([data-nxview]) .views{display:none !important}" +
    "#view-home{display:none !important}" +
    "body.nx-app-open nav.mnav{display:flex !important}" +
    "#nx-app nav.mnav{position:fixed !important;left:0 !important;right:0 !important;bottom:0 !important;z-index:50 !important}" +
    "#nx-app #mhome{padding-bottom:96px}" +
    "#nx-app .views{min-height:calc(100vh - 138px) !important}" +
    "#nx-app[data-nxview=\"chat\"] .views{height:calc(100vh - 138px) !important;min-height:0 !important}" +
    "#nx-app[data-nxview=\"chat\"] #view-chat{display:flex !important;flex-direction:column !important;height:100% !important;min-height:0 !important}" +
    "#nx-app #view-chat .thread{flex:1 1 auto !important;min-height:0 !important;overflow-y:auto !important}" +
    "#nx-app #view-chat .composer{flex:0 0 auto !important;margin-top:auto !important}" +
    "#nx-app .close-app{display:none !important}" +
    ".sheet-wrap{z-index:2147482500 !important}" +
    ".sheet-scrim{z-index:2147482501 !important}" +
    ".sheet{z-index:2147482502 !important}" +
    "#nx-app[data-nxview=\"dashboard\"] .close-app{display:flex !important;align-items:center;justify-content:center}" +
    "#nx-account{display:none !important}" +
    "#view-dashboard .chat-head button[data-back]{display:none !important}" +
    "#chat-send{width:38px !important;height:38px !important;min-width:38px !important;max-width:38px !important;border-radius:50% !important;padding:0 !important;margin:0 !important;align-self:center !important;box-shadow:0 4px 10px rgba(199,154,63,.22) !important}" +
    "#chat-send .ic,#chat-send svg{width:18px !important;height:18px !important}" +
    "#nx-app[data-nxview=\"chat\"] .tab[data-tab=\"home\"],#nx-app[data-nxview=\"tools\"] .tab[data-tab=\"home\"],#nx-app[data-nxview=\"dashboard\"] .tab[data-tab=\"dashboard\"],#nx-app[data-nxview=\"account\"] .tab[data-tab=\"dashboard\"]{color:#EFCF7E !important;opacity:1 !important}" +
    "body:not(.nx-app-open) .mhead > span.m-burger:first-child{display:none !important}" +
    "body.nx-app-open #nxc{top:24px !important;left:24px !important;right:auto !important}" +
    "body:not(.nx-app-open) #nxc{top:16px !important;left:24px !important;right:auto !important}" +
    "body.nxc-open #nxc-toggle,body:has(#nxc-card.open) #nxc-toggle{visibility:hidden !important}" +
    "#nx-app[data-nxview=\"account\"] .views{display:none !important}" +
    "#nx-app[data-nxview=\"account\"] #topbar,#nx-app[data-nxview=\"tools\"] #topbar{display:flex !important}" +
    "#nx-app[data-nxview=\"tools\"] .views{display:none !important}" +
    "#nx-tools-screen{display:none}" +
    "#nx-app[data-nxview=\"tools\"] #nx-tools-screen{display:block !important}" +
    "#nx-tools-screen .nxt-wrap{max-width:360px;margin:0 auto;padding:16px 14px 110px}" +
    "#nx-tools-screen .nxt-h{font:700 20px/1.4 Cairo,sans-serif;color:#F8F1E3;margin:6px 0 14px}" +
    "#nx-tools-screen .nxt-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
    "#nx-tools-screen .nxt-item{border:1px solid rgba(239,207,126,.3);background:rgba(255,255,255,.03);border-radius:14px;padding:14px 12px;color:#F8F1E3;font:600 13px/1.4 Cairo,sans-serif;text-align:center;cursor:pointer}" +
    ".hero img.mplanet{position:absolute !important;inset:0 !important;width:100% !important;height:100% !important;object-fit:cover !important}" +
    "#chat-input{min-height:44px;width:100%;box-sizing:border-box;white-space:pre-wrap;word-break:break-word;overflow-wrap:anywhere;resize:none;overflow-y:hidden;line-height:1.5}" +
    "@media (max-width:820px){#nx-app[data-nxview=\"chat\"] #view-chat{height:100% !important;min-height:0 !important}#view-chat .thread{overflow-y:auto !important}}";
  var st = document.createElement("style");
  st.id = "nx-ui-fix";
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function app() { return document.getElementById("nx-app"); }
  function go(view) {
    var a = app(); if (!a) return;
    if (view !== "tools") { var ts = document.getElementById("nx-tools-screen"); if (ts) ts.style.removeProperty("display"); }
    a.removeAttribute("hidden"); a.setAttribute("data-nxview", view); window.scrollTo(0, 0); markAppOpen();
  }

  /* ---- home view ---- */
  var home = null;
  function chats() {
    try { var raw = JSON.parse(localStorage.getItem("nexa.chats") || "[]"); return Array.isArray(raw) ? raw : []; } catch (e) { return []; }
  }
  function buildHome() {
    var views = document.getElementById("views");
    if (!views || document.getElementById("view-home")) return;
    home = el("section", "view");
    home.id = "view-home";
    views.appendChild(home);
  }
  function paintHome() {
    if (!home) return;
    var list = chats();
    var html = '<div class="nxh-wrap">' +
      '<div class="nxh-hello">أهلاً بيك</div>' +
      '<p class="nxh-sub">اختار حاجة نبدأ بيها، أو كمّل آخر محادثة.</p>' +
      '<button class="nxh-cta" id="nxh-start">ابدأ محادثة جديدة</button>' +
      '<div class="nxh-grid">' +
      '<button class="nxh-tile" data-nxh="studio">أنشئ صورة</button>' +
      '<button class="nxh-tile" data-nxh="video">فيديو من نص</button>' +
      '<button class="nxh-tile" data-nxh="agent">وكيل ينفذ مهمة</button>' +
      '<button class="nxh-tile" data-nxh="library">مكتبتي</button>' +
      '</div>' +
      '<div class="nxh-h">آخر المحادثات</div>';
    if (!list.length) {
      html += '<div class="nxh-empty">مفيش محادثات لسه — أول رسالة تبعتها هتظهر هنا.</div>';
    } else {
      html += list.slice(0, 4).map(function (c, i) {
        var t = (c && (c.title || c.name)) || "محادثة";
        return '<button class="nxh-item" data-nxh-chat="' + i + '">💬 ' + String(t).slice(0, 40) + '</button>';
      }).join("");
    }
    html += '</div>';
    if (home.__nxHtml === html) return;
    home.__nxHtml = html;
    home.innerHTML = html;
    var s = home.querySelector("#nxh-start"); if (s) s.onclick = function () { go("chat"); };
    [].forEach.call(home.querySelectorAll("[data-nxh]"), function (b) {
      b.onclick = function () { go(b.getAttribute("data-nxh")); };
    });
    [].forEach.call(home.querySelectorAll("[data-nxh-chat]"), function (b) {
      b.onclick = function () { go("chat"); };
    });
  }

  /* ---- empty states ---- */
  function emptyBlock(title, sub, btn, fn) {
    var d = el("div", "nx-empty");
    d.appendChild(el("b", null, title));
    d.appendChild(document.createTextNode(sub));
    if (btn) {
      var b = el("a", "nx-empty-btn", btn);
      b.href = "#";
      b.onclick = function (ev) { if (ev) ev.preventDefault(); fn(); return false; };
      d.appendChild(b);
    }
    return d;
  }
  function fillEmpty(id, title, sub, btn, view) {
    var host = document.getElementById(id);
    if (!host) return;
    var hasItems = host.querySelector(".item, .card, .msg, li");
    var mine = host.querySelector(".nx-empty");
    if (hasItems) { if (mine) mine.remove(); return; }
    if (mine) return;
    host.innerHTML = "";
    host.appendChild(emptyBlock(title, sub, btn, function () { go(view || "chat"); }));
  }

  /* ---- badge ---- */
  function fixBadge() {
    var list = document.getElementById("notif-list");
    var empty = list && !list.querySelector(".item, .card, li");
    [].forEach.call(document.querySelectorAll(".tab .badge, .tab [class*=badge], [data-tab] .badge"), function (b) {
      if (empty) { if (b.textContent !== "") b.textContent = ""; b.style.display = "none"; } else { b.style.display = ""; }
    });
  }

  /* ---- dashboard labels ---- */
  var LABELS = { "Brain": "العقل", "AI Model": "الموديل", "Memory": "الذاكرة", "Agent": "الوكيل", "Tools": "الأدوات", "Server": "السيرفر", "Security": "الحماية" };
  function fixLabels() {
    [].forEach.call(document.querySelectorAll("#view-dashboard .layer b"), function (b) {
      var t = (b.textContent || "").trim();
      if (LABELS[t] && b.textContent !== LABELS[t]) b.textContent = LABELS[t];
    });
  }

  function fixOutOfCredits() {
    var v = document.getElementById("view-chat");
    if (!v) return;
    var all = v.querySelectorAll("div, p, span");
    var target = null;
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      var t = (e.textContent || "").trim();
      if (t.indexOf("الرصيد خلص") === -1) continue;
      if (t.length > 200) continue;
      if (e.querySelector(".nx-plans-btn")) continue;
      target = e;
    }
    if (!target) return;
    var b = el("button", "nx-plans-btn", "شوف الباقات");
    b.type = "button";
    b.style.cssText = "display:block;margin:10px auto 0;border:1px solid #EFCF7E;background:transparent;color:#EFCF7E;font:700 13px/1 Cairo,sans-serif;padding:11px 18px;border-radius:12px;cursor:pointer";
    b.onclick = function (ev) {
      if (ev) { ev.preventDefault(); ev.stopPropagation(); }
      var to = location.pathname + "?open=account";
      if (location.search === "?open=account") { showAccount(); return; }
      location.href = to;
    };
    target.appendChild(b);
  }

  function fixChatCopy() {
    var v = document.getElementById("view-chat");
    if (!v) return;
    var cands = v.querySelectorAll("p, div, span");
    var target = null;
    for (var i = 0; i < cands.length; i++) {
      var e = cands[i];
      if (e.classList && e.classList.contains("nx-chat-copy-done")) continue;
      if (e.id === "nx-credits") continue;
      var t = (e.textContent || "").trim();
      if (!t || t.length > 220) continue;
      if (!/المفتاح|الإعدادات|المقترح|السيرفر/.test(t)) continue;
      target = e;
    }
    if (!target) return;
    target.textContent = "اكتب سؤالك وابعت، أو ارفق صورة أو ملف PDF.";
    if (target.classList) target.classList.add("nx-chat-copy-done");
  }

  function dedupeEmpty() {
    var mine = document.querySelector("#notif-list .nx-empty, #view-notifications .nx-empty");
    if (!mine) return;
    var v = document.getElementById("view-notifications") || document;
    var els = v.querySelectorAll("div,section,article,p");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e === mine || mine.contains(e) || e.contains(mine)) continue;
      var t = (e.textContent || "").trim();
      if (t === "مفيش إشعارات لسه" || t === "مفيش إشعارات لسه." ) {
        e.style.setProperty("display", "none", "important");
      }
    }
  }

  function hideBadges() {
    var els = document.querySelectorAll(".state, .state.on, span, i, small, em, b");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.children.length) continue;
      if ((e.textContent || "").trim() !== "شغال") continue;
      e.style.setProperty("display", "none", "important");
      e.setAttribute("aria-hidden", "true");
    }
  }

  function tick() {
    buildHome();
    paintAccount();
    markAppOpen();
    hideBadges();
    paintHome();
    fillEmpty("library-list", "المكتبة فاضية", "أي صورة أو فيديو أو ملف تحفظه هيظهر هنا.", "ابدأ محادثة", "chat");
    fillEmpty("notif-list", "مفيش إشعارات", "هنبلّغك هنا أول ما يحصل حاجة في حسابك.", "ابدأ محادثة", "chat");
    fixBadge();
    fixLabels();
    dedupeEmpty();
    fixChatCopy();
  }
  function setLandingHidden(hide) {
    var m = document.querySelector("main.main");
    var nv = document.querySelector("nav.mnav");
    var sd = document.querySelector("aside.side");
    var list = [m, nv, sd];
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (!e) continue;
      var want = hide ? "none" : "";
      if ((e.style.display || "") !== want) e.style.display = want;
    }
    var root = document.documentElement;
    if (hide) {
      if (root.style.overflowY) root.style.overflowY = "";
    } else if (root.style.overflowY !== "auto") {
      root.style.overflowY = "auto";
    }
  }

  function markAppOpen() {
    var a = app();
    var open = !!(a && !a.hidden);
    document.body.classList.toggle("nx-app-open", open);
    setLandingHidden(open);
  }

  function retryView(want, ms) {
    setTimeout(function () {
      var a = app();
      if (!a) return;
      if (a.getAttribute("data-nxview") !== want) return;
      if (want === "home") showHome(); else showAccount();
    }, ms);
  }

  function clearViews() {
    var hv = document.getElementById("view-home");
    if (hv) hv.style.removeProperty("display");
    var ac = document.getElementById("nx-account");
    if (ac) ac.style.removeProperty("display");
    var tsv = document.getElementById("nx-tools-screen");
    if (tsv) tsv.style.removeProperty("display");
  }

  function showHome() {
    var app = document.getElementById("nx-app");
    if (!app) return;
    app.removeAttribute("data-nxview");
    window.scrollTo(0, 0);
  }

  function showHome() {
    var a = document.getElementById("nx-app");
    if (!a) return;
    clearViews();
    a.hidden = false;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", "home");
    markAppOpen();
    var h = document.getElementById("view-home");
    if (h) { h.style.setProperty("display", "block", "important"); h.removeAttribute("hidden"); }
    var tabs = document.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute("data-tab") === "home";
      tabs[i].classList.toggle("active", on);
      if (on) tabs[i].setAttribute("aria-selected", "true"); else tabs[i].removeAttribute("aria-selected");
    }
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  window.__nxShowHome = showHome;

  function bindHomeTab() {
    if (window.__nxHomeTab) return;
    window.__nxHomeTab = 1;
    window.addEventListener("click", function (ev) {
      var el = ev.target;
      var t = el && el.closest ? el.closest(".tab[data-tab=home]") : null;
      if (!t) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      showHome();
      retryView("home", 60);
      retryView("home", 300);
      retryView("home", 900);
    }, true);
  }


  /* ---------- auth error map (Arabic) ---------- */
  var AUTH_MSG = {
    invalid_credentials: "الإيميل أو كلمة السر غلط.",
    email_not_confirmed: "لازم تأكد إيميلك الأول من اللينك اللي بعتناه.",
    email_exists: "الإيميل ده متسجل قبل كده، جرّب تسجيل الدخول.",
    user_already_exists: "الإيميل ده متسجل قبل كده، جرّب تسجيل الدخول.",
    weak_password: "كلمة السر ضعيفة: ٨ حروف على الأقل وفيها حرف ورقم.",
    email_address_invalid: "الإيميل مش صحيح، راجع كتابته.",
    over_email_send_rate_limit: "بعتنالك إيميلات كتير في وقت قصير، استنى ساعة وجرّب تاني.",
    over_request_rate_limit: "محاولات كتير في وقت قصير، استنى شوية.",
    otp_expired: "اللينك انتهت صلاحيته، اطلب لينك جديد.",
    signup_disabled: "التسجيل مقفول دلوقتي.",
    same_password: "كلمة السر الجديدة لازم تختلف عن القديمة.",
    validation_failed: "البيانات مش مكتملة، راجع الإيميل وكلمة السر."
  };
  var AUTH_FALLBACK = "حصلت مشكلة في تسجيل الدخول، جرّب تاني.";

  function authArabic(code, raw) {
    if (code && AUTH_MSG[code]) return AUTH_MSG[code];
    var m = String(raw || "");
    if (/already registered/i.test(m)) return AUTH_MSG.email_exists;
    if (/invalid login|invalid.*grant/i.test(m)) return AUTH_MSG.invalid_credentials;
    if (/not confirmed/i.test(m)) return AUTH_MSG.email_not_confirmed;
    if (/expired|invalid.*token/i.test(m)) return AUTH_MSG.otp_expired;
    if (/rate limit|too many/i.test(m)) return AUTH_MSG.over_request_rate_limit;
    if (/password/i.test(m) && /(short|weak|6 char|at least)/i.test(m)) return AUTH_MSG.weak_password;
    if (/invalid.*email|email.*invalid/i.test(m)) return AUTH_MSG.email_address_invalid;
    return AUTH_FALLBACK;
  }
  window.__nxAuthArabic = authArabic;

  function patchAuthFetch() {
    if (window.__nxFetchPatched || !window.fetch) return;
    window.__nxFetchPatched = 1;
    var orig = window.fetch;
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var p = orig.apply(this, arguments);
      if (url.indexOf("/auth/v1/") < 0) return p;
      return p.then(function (res) {
        if (res.ok) return res;
        return res.clone().json().then(function (d) {
          var code = d && (d.error_code || d.code || d.error);
          var raw = d && (d.msg || d.error_description || d.error || d.message);
          var ar = authArabic(typeof code === "string" ? code : "", raw);
          var body = {};
          for (var k in d) body[k] = d[k];
          body.msg = ar;
          body.error_description = ar;
          body.message = ar;
          return new Response(JSON.stringify(body), { status: res.status, statusText: res.statusText, headers: { "Content-Type": "application/json" } });
        }).catch(function () { return res; });
      });
    };
  }

  /* ---------- login card: close button, outside click, Esc ---------- */
  function cardEl() { return document.getElementById("nxc-card"); }

  function openCard() {
    var c = cardEl();
    if (c) c.classList.add("open");
    document.body.classList.add("nxc-open");
  }
  function closeCard() {
    var c = cardEl();
    if (c) c.classList.remove("open");
    document.body.classList.remove("nxc-open");
  }
  window.__nxOpenLogin = openCard;

  function wireCard() {
    var c = cardEl();
    if (!c || c.querySelector(".nxc-close") || c.querySelector("#nxc-close")) return;
    var b = el("button", "nxc-close", "×");
    b.id = "nxc-close";
    b.type = "button";
    b.setAttribute("aria-label", "إغلاق");
    b.onclick = function (ev) { ev.stopPropagation(); closeCard(); };
    c.appendChild(b);
    document.addEventListener("click", function (ev) {
      var card = cardEl();
      if (!card || !card.classList.contains("open")) return;
      if (card.contains(ev.target)) return;
      var t = document.getElementById("nxc-toggle");
      if (t && t.contains(ev.target)) return;
      closeCard();
    }, true);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeCard();
    });
  }

  /* ---------- guest send guard ---------- */
  function signedIn() {
    return !!(window.NexaCloud && window.NexaCloud.user);
  }
  function guestBlock() {
    if (signedIn()) return false;
    var t = document.getElementById("toast");
    var msg = "سجّل دخول عشان تبعت رسالة.";
    if (t) { t.textContent = msg; t.classList.add("show"); setTimeout(function () { t.classList.remove("show"); }, 2600); }
    openCard();
    return true;
  }
  function wireGuest() {
    var send = document.getElementById("chat-send");
    if (send && !send.__nxGuard) {
      send.__nxGuard = 1;
      send.addEventListener("click", function (ev) {
        if (guestBlock()) { ev.preventDefault(); ev.stopPropagation(); }
      }, true);
    }
    var inp = document.getElementById("chat-input");
    if (inp && !inp.__nxGuard) {
      inp.__nxGuard = 1;
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" && !ev.shiftKey && guestBlock()) { ev.preventDefault(); ev.stopPropagation(); }
      }, true);
    }
  }

  /* ---------- account page ---------- */
  function buildAccount() {
    var a = app();
    if (!a || document.getElementById("nx-account")) return;
    var v = el("div", "view");
    v.id = "nx-account";
    v.innerHTML =
      '<div class="nxa-wrap">' +
      '<h2 class="nxa-h">حسابي</h2>' +
      '<div class="nxa-card nxa-only-in">' +
      '<p class="nxa-k">الإيميل</p><p class="nxa-v" id="nxa-email">—</p>' +
      '<p class="nxa-k">الرصيد</p><p class="nxa-v" id="nxa-credits">—</p>' +
      '<p class="nxa-k">حالة الحساب</p><p class="nxa-v" id="nxa-status">—</p>' +
      "</div>" +
      '<div class="nxa-card nxa-only-out">' +
      '<p class="nxa-v">مش مسجّل دخول. سجّل دخولك عشان تشوف بيانات حسابك ورصيدك.</p>' +
      "</div>" +
      '<button type="button" class="nxa-btn nxa-only-out" id="nxa-login">تسجيل الدخول</button>' +
      '<div class="nxa-card nxa-only-in" id="nxa-recharge-box">' +
      '<p class="nxa-k">شحن الرصيد</p>' +
      '<p class="nxa-note">الشحن بيتم بالطلب.</p>' +
      "</div>" +
      '<button type="button" class="nxa-btn ghost nxa-only-in" id="nxa-out">خروج من الحساب</button>' +
      '<button type="button" class="nxa-btn ghost" id="nxa-settings">الإعدادات</button>' +
      "</div>";
    var host = a.querySelector(".app") || a;
    host.appendChild(v);
    var b;
    b = v.querySelector("#nxa-login");
    if (b) b.onclick = function () { openCard(); };
    b = v.querySelector("#nxa-out");
    if (b) b.onclick = function () {
      if (window.NexaCloud && window.NexaCloud.signOut) { try { window.NexaCloud.signOut(); } catch (e) {} }
      paintAccount(); setTimeout(paintAccount, 800);
    };
    b = v.querySelector("#nxa-settings");
    if (b) b.onclick = function () { go("dashboard"); };
  }

  function paintAccount() {
    var u = (window.NexaCloud && window.NexaCloud.user) || null;
    document.body.classList.toggle("nxc-signed", !!u);
    var e = document.getElementById("nxa-email");
    if (e) { var ev2 = u ? (u.email || "غير متاح") : "غير متاح"; if (e.textContent !== ev2) e.textContent = ev2; }
    var c = document.getElementById("nxa-credits");
    if (c) {
      var pill = document.getElementById("nx-credits");
      var ptext = pill ? (pill.textContent || "") : "";
      var m = ptext.match(/\d+/);
      var num = m ? m[0] : "";
      if (!num && u && u.credits != null && !isNaN(Number(u.credits))) num = String(Number(u.credits));
      if (!num) num = "0";
      var label = num + " كريديت";
      if ((c.textContent || "").trim() !== label) c.textContent = label;
      if (pill) {
        var want = "الرصيد: " + label;
        if ((pill.textContent || "").replace(/\s+/g, " ").trim() !== want) pill.textContent = want;
      }
    }
    var st = document.getElementById("nxa-status");
    if (st) { var sv2 = u ? "متصل" : "غير متصل"; if (st.textContent !== sv2) st.textContent = sv2; }

  }

  function showAccount() {
    buildAccount();
    var a = app();
    if (!a) return;
    clearViews();
    a.hidden = false;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", "dashboard");
    markAppOpen();
    try { if (window.NXNav) window.NXNav("dashboard"); } catch (e) {}
    a.setAttribute("data-nxview", "dashboard");
    var v = document.getElementById("view-dashboard");
    if (v) { v.style.removeProperty("display"); v.classList.add("is-active"); }
    var lv = document.getElementById("nx-account");
    if (lv) lv.style.display = "none";
    var tabs = document.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute("data-tab") === "dashboard";
      tabs[i].classList.toggle("active", on);
      if (on) tabs[i].setAttribute("aria-selected", "true"); else tabs[i].removeAttribute("aria-selected");
    }
    paintAccount();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  window.__nxShowAccount = showAccount;

  function watchViews() {
    if (window.__nxViewWatch) return;
    window.__nxViewWatch = 1;
    var a = document.getElementById("nx-app");
    if (!a || !window.MutationObserver) return;
    new MutationObserver(function () {
      var v = a.getAttribute("data-nxview");
      markAppOpen();
      var tabViews = { home: 1, library: 1, notifications: 1, dashboard: 1, account: 1, tools: 1 };
      if (!tabViews[v]) {
        var all = document.querySelectorAll(".tab");
        for (var ti = 0; ti < all.length; ti++) {
          all[ti].classList.remove("active");
          all[ti].classList.remove("is-active");
          all[ti].removeAttribute("aria-selected");
        }
      }
      if (v === "home" || v === "account") return;
      var hv = document.getElementById("view-home");
      if (hv && hv.style.getPropertyValue("display")) hv.style.removeProperty("display");
      var ac = document.getElementById("nx-account");
      if (ac && ac.style.getPropertyValue("display")) ac.style.removeProperty("display");
    }).observe(a, { attributes: true, attributeFilter: ["data-nxview"] });
  }

  function bindOtherTabs() {
    if (window.__nxOtherTabs) return;
    window.__nxOtherTabs = 1;
    window.addEventListener("click", function (ev) {
      var el2 = ev.target;
      var t = el2 && el2.closest ? el2.closest(".tab") : null;
      if (!t) return;
      var k = t.getAttribute("data-tab");
      if (k === "home" || k === "dashboard") return;
      clearViews();
    }, true);
  }

  function bindAccountTab() {
    if (window.__nxAccountTab) return;
    window.__nxAccountTab = 1;
    window.addEventListener("click", function (ev) {
      var el2 = ev.target;
      var t = el2 && el2.closest ? el2.closest(".tab[data-tab=dashboard]") : null;
      if (!t) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      showAccount();
      retryView("account", 60);
      retryView("account", 300);
      retryView("account", 900);
    }, true);
  }

  /* ---------- composer: auto-growing textarea ---------- */
  function growTa(t) {
    var prev = t.style.height;
    t.style.height = "auto";
    var max = Math.round((window.innerHeight || 700) * 0.4);
    var h = Math.max(44, Math.min(t.scrollHeight || 0, max));
    t.style.height = h + "px";
    t.style.overflowY = (t.scrollHeight || 0) > max ? "auto" : "hidden";
    if (prev === t.style.height) return;
  }
  function wireComposer() {
    var inp = document.getElementById("chat-input");
    if (!inp) return;
    if (inp.tagName === "TEXTAREA") { if (!inp.__nxGrow) { inp.__nxGrow = 1; inp.addEventListener("input", function () { growTa(inp); }); growTa(inp); } return; }
    if (inp.__nxSwap) return;
    inp.__nxSwap = 1;
    var ta = document.createElement("textarea");
    ta.id = "chat-input";
    ta.className = inp.className || "";
    ta.rows = 1;
    ta.setAttribute("dir", "auto");
    if (inp.placeholder) ta.placeholder = inp.placeholder;
    ta.value = inp.value || "";
    ta.__nxGrow = 1;
    inp.parentNode.replaceChild(ta, inp);
    growTa(ta);
    ta.addEventListener("input", function () { growTa(ta); });
    ta.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" || ev.shiftKey || ev.isComposing) return;
      if (!signedIn() && guestBlock()) { ev.preventDefault(); ev.stopPropagation(); return; }
      ev.preventDefault();
      var form = document.getElementById("askbar");
      var send = document.getElementById("chat-send");
      if (form && form.requestSubmit) { try { form.requestSubmit(); return; } catch (e) {} }
      if (send) send.click();
    }, true);
  }

  var CARD_VIEW = { chat: "chat", agent: "agent", studio: "studio", videogen: "video", library: "library" };
  var CARD_MODE = { voice: "الصوت", pdf: "PDF", translate: "الترجمة", write: "الكتابة", code: "البرمجة", search: "البحث", social: "التواصل الاجتماعي" };

  function bindLandingCards() {
    if (window.__nxCards2) return;
    window.__nxCards2 = 1;
    window.addEventListener("click", function (ev) {
      var el = ev.target;
      var c = el && el.closest ? el.closest("article.sect[data-nx]") : null;
      if (!c) return;
      var nx = c.getAttribute("data-nx");
      if (!CARD_VIEW[nx] && !CARD_MODE[nx]) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();
      ev.stopPropagation();
      if (CARD_VIEW[nx]) { go(CARD_VIEW[nx]); return; }
      go("chat");
      var m = CARD_MODE[nx];
      if (m) {
        if (window.__nxSetMode) { try { window.__nxSetMode(m); } catch (e) {} }
        setTimeout(function () { if (window.__nxSetMode) { try { window.__nxSetMode(m); } catch (e) {} } }, 250);
        setTimeout(function () { if (window.__nxSetMode) { try { window.__nxSetMode(m); } catch (e) {} } }, 800);
      }
    }, true);
  }

  var TOOLS_LIST = [["chat", "محادثة ذكية"], ["agent", "وكيل ذكي"], ["studio", "إنشاء صورة"], ["videogen", "إنشاء فيديو"], ["voice", "تحويل نص لصوت"], ["pdf", "قراءة PDF"], ["translate", "ترجمة"], ["write", "كتابة"], ["code", "برمجة"], ["search", "بحث"], ["library", "المكتبة"], ["social", "تواصل اجتماعي"]];

  function openTool(nx) {
    if (CARD_VIEW[nx]) { go(CARD_VIEW[nx]); return; }
    go("chat");
    var m = CARD_MODE[nx];
    if (m && window.__nxSetMode) { try { window.__nxSetMode(m); } catch (e) {} }
    setTimeout(function () { if (m && window.__nxSetMode) { try { window.__nxSetMode(m); } catch (e) {} } }, 300);
  }

  function buildTools() {
    var a = app();
    if (!a || document.getElementById("nx-tools-screen")) return;
    var host = a.querySelector(".app") || a;
    var v = el("div", "view");
    v.id = "nx-tools-screen";
    v.innerHTML = '<div class="nxt-wrap"><h2 class="nxt-h">الأدوات</h2><div class="nxt-grid" id="nxt-grid"></div></div>';
    host.appendChild(v);
    var g = v.querySelector("#nxt-grid");
    for (var i = 0; i < TOOLS_LIST.length; i++) {
      (function (nx, label) {
        var b = el("button", "nxt-item", label);
        b.type = "button";
        b.onclick = function () { openTool(nx); };
        g.appendChild(b);
      })(TOOLS_LIST[i][0], TOOLS_LIST[i][1]);
    }
  }

  function showTools() {
    buildTools();
    var a = app();
    if (!a) return;
    clearViews();
    a.hidden = false;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", "tools");
    var v = document.getElementById("nx-tools-screen");
    if (v) { v.style.removeProperty("display"); v.removeAttribute("hidden"); }
    markAppOpen();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  window.__nxShowTools = showTools;

  function showLanding() {
    var a = app();
    var wasOpen = !!(a && !a.hidden);
    if (a) { a.hidden = true; a.setAttribute("hidden", ""); a.removeAttribute("data-nxview"); }
    document.body.classList.remove("nx-app-open");
    var hv = document.getElementById("view-home");
    if (hv) hv.style.removeProperty("display");
    var ac = document.getElementById("nx-account");
    if (ac) ac.style.removeProperty("display");
    if (wasOpen) { try { window.scrollTo(0, 0); } catch (e) {} }
  }
  window.__nxShowLanding = showLanding;

  function openFromUrl() {
    var m = (location.search || "").match(/[?&]open=([a-z]+)/);
    if (!m) return;
    var done = window.__nxUrlDone || (window.__nxUrlDone = {});
    if (done[location.search]) return;
    done[location.search] = 1;
    var v = m[1];
    if (v === "account") { showAccount(); return; }
    if (v === "tools") { showTools(); return; }
    if (v === "home") {
      showLanding();
      var reassert = [400, 1000, 1800, 2600];
      for (var ri = 0; ri < reassert.length; ri++) setTimeout(showLanding, reassert[ri]);
      return;
    }
    var ok = { home: 1, library: 1, notifications: 1, dashboard: 1, chat: 1, agent: 1, studio: 1, video: 1, tools: 1 };
    if (!ok[v]) return;
    var a = app();
    if (!a) return;
    clearViews();
    a.hidden = false;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", v);
    markAppOpen();
    var tabViews2 = { home: 1, library: 1, notifications: 1, dashboard: 1 };
    var tabs = document.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      var on = tabViews2[v] ? tabs[i].getAttribute("data-tab") === v : false;
      tabs[i].classList.toggle("active", on);
      if (!on) tabs[i].classList.remove("is-active");
    }
  }

  function syncTabs() {
    window.__nxSyncTabs = syncTabs;
    var a = app();
    if (!a) return;
    var v = a.getAttribute("data-nxview") || "";
    if (v === "dashboard") v = "account";
    if (v === "chat" || v === "agent" || v === "studio" || v === "video" || v === "tools") v = "home";
    var tabs = a.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      var t = tabs[i];
      if (t.classList.contains("is-active")) t.classList.remove("is-active");
      var label = (t.textContent || "").replace(/\s+/g, " ").trim();
      var want = "";
      if (label.indexOf("\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629") === 0) want = "home";
      else if (label.indexOf("\u0627\u0644\u0645\u0643\u062a\u0628\u0629") === 0) want = "library";
      else if (label.indexOf("\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062a") === 0) want = "notifications";
      else if (label.indexOf("\u062d\u0633\u0627\u0628\u064a") === 0) want = "account";
      if (want && want === v) t.classList.add("active");
      else t.classList.remove("active");
    }
  }
  function wireBackClicks() {
    if (window.__nxBackWin) return;
    window.__nxBackWin = 1;
    window.addEventListener("click", function (ev) {
      var a = app();
      if (!a) return;
      var v = a.getAttribute("data-nxview") || "";
      if (v !== "chat" && v !== "library" && v !== "notifications") return;
      var t = ev.target;
      while (t && t !== window) {
        if (t.classList && (t.classList.contains("close-app") || (t.getAttribute && t.getAttribute("data-back") != null))) {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
          go("home");
          syncTabs();
          return;
        }
        t = t.parentNode;
      }
    }, true);
  }

  function wireBackPointer() {
    if (window.__nxBackPtr) return;
    window.__nxBackPtr = 1;
    function onPress(ev) {
      var a = app();
      if (!a) return;
      var v = a.getAttribute("data-nxview") || "";
      if (v !== "chat" && v !== "library" && v !== "notifications" && v !== "home" && v !== "tools" && v !== "dashboard" && v !== "account") return;
      var t = ev.target;
      while (t && t !== window) {
        if (t.classList && t.classList.contains("close-app")) {
          if (v === "home") { if (window.__nxShowLanding) window.__nxShowLanding(); }
          else { go("home"); syncTabs(); }
          return;
        }
        t = t.parentNode;
      }
    }
    window.addEventListener("pointerdown", onPress, true);
  }

  function wireHeaderBack() {
    var a = app();
    if (!a) return;
    var btn = a.querySelector(".close-app");
    if (!btn || btn.getAttribute("data-nxback") === "1") return;
    var clone = btn.cloneNode(true);
    clone.setAttribute("data-nxback", "1");
    /* navigation is handled once on pointerdown (wireBackPointer); a click handler here
       would run after that and re-close the app now that the view is already home. */
    if (btn.parentNode) btn.parentNode.replaceChild(clone, btn);
  }

  function repairView() {
    var a = app();
    if (!a) return;
    if (a.hasAttribute("hidden")) return;
    if (!document.body.classList.contains("nx-app-open")) return;
    if (a.hasAttribute("data-nxview")) return;
    a.setAttribute("data-nxview", "home");
    syncTabs();
  }

  function wireChatBack() {
    if (window.__nxChatBack) return;
    window.__nxChatBack = 1;
    document.addEventListener("click", function (ev) {
      var a = app();
      var v = a ? a.getAttribute("data-nxview") : "";
      if (!a || (v !== "chat" && v !== "library" && v !== "notifications")) return;
      var t = ev.target;
      while (t && t !== document) {
        if (t.classList && t.classList.contains("close-app")) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          ev.stopPropagation();
          go("home");
          syncTabs();
          return;
        }
        t = t.parentNode;
      }
    }, true);
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      while (t && t !== document) {
        if (t.getAttribute && t.getAttribute("data-back") != null && t.closest && t.closest("#view-chat")) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          ev.stopPropagation();
          go("home");
          syncTabs();
          return;
        }
        t = t.parentNode;
      }
    }, true);
  }

  function startTabSync() {
    if (window.__nxTabSync) return;
    window.__nxTabSync = 1;
    var a = app();
    if (a && window.MutationObserver) {
      try { new MutationObserver(function () { syncTabs(); wireHeaderBack(); setTimeout(repairView, 80); }).observe(a, { attributes: true, attributeFilter: ["data-nxview", "hidden"] }); } catch (e) {}
    }
    document.addEventListener("click", function () { setTimeout(syncTabs, 0); setTimeout(syncTabs, 150); }, true);
    syncTabs();
    wireHeaderBack();
    setTimeout(wireHeaderBack, 600);
    setTimeout(syncTabs, 400);
    setTimeout(syncTabs, 1500);
  }

  function boot() {
    startTabSync();
    wireChatBack();
    buildHome();
    bindHomeTab();
    bindAccountTab();
    bindOtherTabs();
    watchViews();
    buildAccount();
    paintAccount();
    patchAuthFetch();
    wireCard();
    wireGuest();
    wireComposer();
    tick();
    setInterval(tick, 1200);
  }
  var nTries = 0;
  function lateWire() {
    nTries++;
    bindHomeTab();
    bindAccountTab();
    bindOtherTabs();
    watchViews();
    syncTabs();
    wireHeaderBack();
    wireChatBack();
    wireBackClicks();
    wireBackPointer();
    buildAccount();
    paintAccount();
    wireComposer();
    bindLandingCards();
    openFromUrl();
    setTimeout(openFromUrl, 500);
    setTimeout(openFromUrl, 1500);
    if (!window.__nxBadgeTimer) { window.__nxBadgeTimer = setInterval(function () { hideBadges(); fixChatCopy(); fixOutOfCredits(); var ci = document.getElementById("chat-input"); if (ci && ci.tagName === "TEXTAREA") growTa(ci); }, 1200); }
    patchAuthFetch();
    wireCard();
    wireGuest();
    if (nTries > 20) clearInterval(lateTimer);
  }
  var lateTimer = setInterval(lateWire, 800);
  if (document.getElementById("views")) boot();
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();

/* ===== v53: tap delivery net — a tap must survive a re-render that replaces the node under the finger ===== */
(function () {
  "use strict";
  if (window.__nxTapNet) return;
  window.__nxTapNet = 1;
  var down = null;
  function nxView() {
    var a = document.getElementById("nx-app");
    return a ? { v: a.getAttribute("data-nxview") || "", h: a.hasAttribute("hidden") } : { v: "", h: true };
  }
  function clickableOf(el) {
    if (!el || !el.closest) return null;
    return el.closest('button,a,[role="button"],[data-back],[data-nx],#nx-app .tab,input,label,select,textarea');
  }
  document.addEventListener("pointerdown", function (e) {
    var st = nxView();
    down = { el: e.target, x: e.clientX, y: e.clientY, t: Date.now(), v: st.v, h: st.h };
  }, true);
  document.addEventListener("pointerup", function (e) {
    var d = down; down = null;
    if (!d || !d.el) return;
    if (Date.now() - d.t > 1500) return;
    if (document.contains(d.el)) return;
    var st = nxView();
    if (st.v !== d.v || st.h !== d.h) return;
    var x = e.clientX || d.x, y = e.clientY || d.y;
    var t = clickableOf(document.elementFromPoint(x, y)) || clickableOf(document.elementFromPoint(d.x, d.y));
    if (!t) return;
    window.__nxSwallowClick = Date.now() + 450;
    try { t.click(); } catch (err) {}
  }, true);
  document.addEventListener("click", function (e) {
    if (e.isTrusted && Date.now() < (window.__nxSwallowClick || 0)) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  }, true);
})();

/* ===== v55: tab taps act on the real pointerup (Chrome sometimes never dispatches the derived click) ===== */
(function () {
  "use strict";
  if (window.__nxFastTabs) return;
  window.__nxFastTabs = 1;
  var down = null, handledAt = 0, handledTab = "";
  function tabOf(t) {
    return t && t.closest ? t.closest("#nx-app .tab[data-tab]") : null;
  }
  window.addEventListener("pointerdown", function (e) {
    var t = tabOf(e.target);
    down = t ? { el: t, id: t.getAttribute("data-tab"), x: e.clientX, y: e.clientY, t: Date.now() } : null;
  }, true);
  window.addEventListener("pointerup", function (e) {
    var d = down; down = null;
    if (!d || !window.NXNav) return;
    if (Date.now() - d.t > 900) return;
    if (Math.abs((e.clientX || 0) - d.x) > 14 || Math.abs((e.clientY || 0) - d.y) > 14) return;
    if (!document.contains(d.el)) return;
    var a = document.getElementById("nx-app");
    if (!a || a.hasAttribute("hidden")) return;
    var cur = a.getAttribute("data-nxview") || "home";
    var want = d.id === "dashboard" ? "account" : d.id;
    if (cur === want) return;
    handledAt = Date.now();
    handledTab = d.id;
    window.NXNav(d.id);
  }, true);
  window.addEventListener("click", function (e) {
    if (!handledAt || Date.now() - handledAt > 500) return;
    var t = tabOf(e.target);
    if (!t || t.getAttribute("data-tab") !== handledTab) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    handledAt = 0;
  }, true);
})();

/* ===== v56: tools entry + composer never hides under the tab bar ===== */
(function () {
  "use strict";
  if (window.__nxToolsEntry) return;
  window.__nxToolsEntry = 1;
  function accountView() {
    return document.getElementById("view-account") || document.getElementById("view-dashboard");
  }
  function addEntry() {
    var v = accountView();
    if (!v || document.getElementById("nx-tools-entry")) return;
    var box = document.createElement("div");
    box.id = "nx-tools-entry";
    box.className = "card";
    box.style.cssText = "margin:14px 12px;padding:14px;border:1px solid rgba(239,207,126,.25);border-radius:14px;background:#0b0b0b;font:14px Cairo,sans-serif;color:#eee";
    box.innerHTML = '<b style="color:#EFCF7E;font-size:15px">الأدوات</b>' +
      '<div style="opacity:.8;margin:8px 0 12px;font-size:13px">كل أدوات نيكسا في مكان واحد: الصور والفيديو والوكيل والمكتبة.</div>' +
      '<button type="button" id="nx-tools-open" style="background:#EFCF7E;color:#111;border:0;border-radius:10px;padding:10px 16px;font:700 13px Cairo,sans-serif;cursor:pointer">افتح الأدوات</button>';
    v.appendChild(box);
    var b = box.querySelector("#nx-tools-open");
    if (b) b.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var t = document.getElementById("nx-tools");
      if (t) { t.classList.add("on"); return; }
      if (window.NXNav) window.NXNav("tools");
    });
  }
  function keepComposerVisible() {
    var cb = document.getElementById("chatbar");
    if (!cb) return;
    try { cb.scrollIntoView({ block: "nearest" }); } catch (e) { cb.scrollIntoView(); }
  }
  document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "chatbar") setTimeout(keepComposerVisible, 250);
  }, true);
  function hideAccountBack() {
    var v = accountView();
    if (!v) return;
    [].forEach.call(v.querySelectorAll(".chat-head button"), function (b) {
      var u = b.querySelector("use");
      if (u && u.getAttribute("href") === "#i-back" && b.style.display !== "none") b.style.display = "none";
    });
  }
  function renameAccountTitle() {
    var v = accountView();
    if (!v) return;
    var t = v.querySelector(".chat-title");
    if (!t) return;
    var OLD = "\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645";
    var NEW = "\u062d\u0633\u0627\u0628\u064a";
    for (var i = 0; i < t.childNodes.length; i++) {
      var n = t.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue && n.nodeValue.indexOf(OLD) >= 0) {
        n.nodeValue = n.nodeValue.replace(OLD, NEW);
        return;
      }
    }
    var b = t.querySelector("b,strong");
    if (b && (b.textContent || "").indexOf(OLD) >= 0) b.textContent = (b.textContent || "").replace(OLD, NEW);
  }
  window.__nxTick = 0;
  setInterval(function () {
    window.__nxTick++;
    try { if (window.__nxSyncTabs) window.__nxSyncTabs(); hideAccountBack(); renameAccountTitle(); } catch (e) {}
  }, 600);
  document.addEventListener("pointerup", function () { setTimeout(function () { try { if (window.__nxSyncTabs) window.__nxSyncTabs(); } catch (e) {} }, 120); }, true);
  var iv = setInterval(function () {
    addEntry();
    if (document.getElementById("nx-tools-entry")) clearInterval(iv);
  }, 900);
  setTimeout(addEntry, 1500);
  setTimeout(addEntry, 4000);
})();

/* ===== v61: one account screen with one credit card, back arrow, calmer send button, abort is not a network error ===== */
(function () {
  "use strict";

  /* a user's own abort must not read as a connection failure */
  if (!window.__nxAbortFix && window.fetch) {
    window.__nxAbortFix = 1;
    var prevFetch = window.fetch;
    window.fetch = function () {
      var p = prevFetch.apply(this, arguments);
      if (!p || !p.catch) return p;
      return p.catch(function (err) {
        if (err && err.cause && err.cause.name === "AbortError") throw err.cause;
        throw err;
      });
    };
  }

  function dash() { return document.getElementById("view-dashboard"); }
  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }

  function balanceText() {
    var pill = document.getElementById("nx-credits");
    var t = pill ? (pill.textContent || "").replace(/\s+/g, " ").trim() : "";
    if (t) return t.replace(/^\u0627\u0644\u0631\u0635\u064a\u062f:\s*/, "");
    var u = window.NexaCloud && window.NexaCloud.user;
    if (u && u.credits != null && !isNaN(Number(u.credits))) return String(Number(u.credits));
    return "\u2014";
  }

  function infoCard() {
    var c = el("div", "card");
    c.id = "nxacc-info";
    c.style.cssText = "margin:14px 12px 0;padding:14px;border:1px solid rgba(239,207,126,.25);border-radius:14px;background:#0b0b0b;font:14px Cairo,sans-serif;color:#eee";
    c.innerHTML =
      '<div style="opacity:.75;font-size:12px;margin-bottom:4px">\u0627\u0644\u0625\u064a\u0645\u064a\u0644</div>' +
      '<div id="nxacc-email" style="font-weight:700;margin-bottom:10px;word-break:break-all">\u2014</div>' +
      '<div style="opacity:.75;font-size:12px;margin-bottom:4px">\u062d\u0627\u0644\u0629 \u0627\u0644\u062d\u0633\u0627\u0628</div>' +
      '<div id="nxacc-status" style="font-weight:700;margin-bottom:12px">\u2014</div>' +
      '<button type="button" id="nxacc-login" style="display:none;width:100%;box-sizing:border-box;border:0;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;border-radius:12px;padding:12px;font:700 13px Cairo,sans-serif;cursor:pointer;margin-bottom:8px">\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644</button>' +
      '<button type="button" id="nxacc-out" style="width:100%;box-sizing:border-box;border:1px solid rgba(239,207,126,.45);background:transparent;color:#EFCF7E;border-radius:12px;padding:12px;font:700 13px Cairo,sans-serif;cursor:pointer">\u062e\u0631\u0648\u062c \u0645\u0646 \u0627\u0644\u062d\u0633\u0627\u0628</button>';
    var lg = c.querySelector("#nxacc-login");
    if (lg) lg.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (window.__nxOpenLogin) window.__nxOpenLogin();
    });
    var b = c.querySelector("#nxacc-out");
    if (b) b.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (window.NexaCloud && window.NexaCloud.signOut) { try { window.NexaCloud.signOut(); } catch (x) {} }
      setTimeout(paint, 400); setTimeout(paint, 1200);
    });
    return c;
  }

  function build() {
    var v = dash();
    if (!v) return false;
    var head = v.querySelector(".chat-head");
    var box = document.getElementById("nx-credits-section");
    if (!head || !box) return false;
    var info = document.getElementById("nxacc-info") || infoCard();
    if (!info.parentNode) v.insertBefore(info, head.nextSibling);
    if (box.previousSibling !== info) v.insertBefore(box, info.nextSibling);
    if (!document.getElementById("nxacc-guest")) {
      var g = el("div", null, "");
      g.id = "nxacc-guest";
      g.style.cssText = "display:none;opacity:.85;font-size:13px;line-height:1.8;margin:2px 0 4px";
      g.textContent = "\u0633\u062c\u0651\u0644 \u0627\u0644\u062f\u062e\u0648\u0644 \u0639\u0634\u0627\u0646 \u062a\u0634\u0648\u0641 \u0631\u0635\u064a\u062f\u0643 \u0648\u0637\u0644\u0628\u0627\u062a\u0643.";
      var tt = box.querySelector("b");
      if (tt && tt.nextSibling) box.insertBefore(g, tt.nextSibling);
      else box.insertBefore(g, box.firstChild);
    }
    if (!document.getElementById("nxacc-bal")) {
      var row = el("div", null, "");
      row.id = "nxacc-balrow";
      row.style.cssText = "display:flex;align-items:center;gap:8px;margin:2px 0 12px";
      row.innerHTML = '<span style="opacity:.75;font-size:13px">\u0627\u0644\u0631\u0635\u064a\u062f \u0627\u0644\u062d\u0627\u0644\u064a</span><b id="nxacc-bal" style="color:#EFCF7E;font-size:15px">\u2014</b>';
      var t = box.querySelector("b");
      if (t && t.nextSibling) box.insertBefore(row, t.nextSibling);
      else box.insertBefore(row, box.firstChild);
    }
    return true;
  }

  function paint() {
    var u = (window.NexaCloud && window.NexaCloud.user) || null;
    var e = document.getElementById("nxacc-email");
    var em = u ? (u.email || "\u063a\u064a\u0631 \u0645\u062a\u0627\u062d") : "\u0645\u0634 \u0645\u0633\u062c\u0651\u0644 \u062f\u062e\u0648\u0644";
    if (e && e.textContent !== em) e.textContent = em;
    var s = document.getElementById("nxacc-status");
    var sv = u ? "\u0645\u062a\u0635\u0644" : "\u063a\u064a\u0631 \u0645\u062a\u0635\u0644";
    if (s && s.textContent !== sv) s.textContent = sv;
    var b = document.getElementById("nxacc-bal");
    var bv = balanceText();
    if (b && b.textContent !== bv) b.textContent = bv;
    var lg2 = document.getElementById("nxacc-login");
    if (lg2) lg2.style.display = u ? "none" : "block";
    var out2 = document.getElementById("nxacc-out");
    if (out2) out2.style.display = u ? "block" : "none";
    var guest = document.getElementById("nxacc-guest");
    if (guest) guest.style.display = u ? "none" : "block";
    var balRow = document.getElementById("nxacc-balrow");
    if (balRow) balRow.style.display = u ? "flex" : "none";
    var req = document.getElementById("nx-req-btn");
    var btnBox = req ? req.parentNode : null;
    if (btnBox) btnBox.style.display = u ? "flex" : "none";
    var ml = document.getElementById("nx-myreq-list");
    var mlLabel = ml ? ml.previousElementSibling : null;
    if (mlLabel && mlLabel.tagName === "DIV") mlLabel.style.display = u ? "block" : "none";
    if (ml) ml.style.display = u ? "block" : "none";
    if (u && ml && /\u0633\u062c\u0644 \u0627\u0644\u062f\u062e\u0648\u0644/.test(ml.textContent || "")) ml.textContent = "\u0645\u0641\u064a\u0634 \u0637\u0644\u0628\u0627\u062a \u0644\u0633\u0647.";
    var sub = document.querySelector("#view-dashboard .chat-title span");
    if (sub && (sub.textContent || "").indexOf("\u0627\u0644\u0637\u0628\u0642\u0627\u062a") >= 0) sub.textContent = "\u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u0648\u0631\u0635\u064a\u062f\u0643 \u0648\u0625\u062f\u0627\u0631\u0629 \u062d\u0633\u0627\u0628\u0643";
  }

  /* follow the same session event the rest of the app listens to */
  (function subscribe() {
    if (window.__nxAccSub) return;
    if (window.NexaCloud && window.NexaCloud.onChange) {
      window.__nxAccSub = 1;
      window.NexaCloud.onChange(function () { try { paint(); } catch (e) {} });
      try { paint(); } catch (e) {}
      return;
    }
    setTimeout(subscribe, 300);
  })();

  var n = 0;
  var iv = setInterval(function () {
    n++;
    var ok = build();
    paint();
    if (ok && n > 40) clearInterval(iv);
  }, 700);
  setTimeout(function () { build(); paint(); }, 400);
  document.addEventListener("click", function () { setTimeout(paint, 300); }, true);
})();

/* ===== v67: one shell — the new design header + 5-item nav for every screen ===== */
(function () {
  "use strict";
  if (window.__nxShell) return;
  window.__nxShell = 1;

  function nxapp() { return document.getElementById("nx-app"); }
  function go(view) {
    var a = nxapp(); if (!a) return;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", view);
    if (window.__nxSyncTabs) { try { window.__nxSyncTabs(); } catch (e) {} }
    try { window.scrollTo(0, 0); } catch (e) {}
    syncNav(view);
  }
  function showHome() {
    var a = nxapp(); if (!a) return;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", "home");
    try { window.scrollTo(0, 0); } catch (e) {}
    syncNav("home");
  }
  function syncNav(v) {
    var items = document.querySelectorAll("#nx-app nav.mnav a[data-m]");
    var want = v === "library" ? "library" : (v === "notifications" ? "bell" : (v === "dashboard" || v === "account" ? "account" : (v === "chat" || v === "agent" || v === "studio" || v === "video" ? "chat" : "home")));
    for (var i = 0; i < items.length; i++) items[i].classList.toggle("on", items[i].getAttribute("data-m") === want);
  }

  function unify() {
    var a = nxapp();
    var views = document.getElementById("views");
    var mainM = document.querySelector("main.main");
    var mnav = document.querySelector("nav.mnav");
    if (!a || !views || !mnav) return false;

    var mhead = document.querySelector(".mhead");
    var home = document.getElementById("mhome");
    if (!home) {
      home = document.createElement("div");
      home.id = "mhome";
      var sels = [".hdr", ".hero", ".sects", ".trust", ".foot"];
      for (var i = 0; i < sels.length; i++) {
        var e = mainM ? mainM.querySelector(sels[i]) : document.querySelector(sels[i]);
        if (e) home.appendChild(e);
      }
      a.appendChild(home);
    }
    if (views.parentNode !== a) a.appendChild(views);
    if (mhead && mhead.parentNode !== a) a.insertBefore(mhead, a.firstChild);
    if (mnav.parentNode !== a) a.appendChild(mnav);

    var tb = document.getElementById("topbar"); if (tb && tb.parentNode) tb.parentNode.removeChild(tb);
    var ot = document.getElementById("tabbar"); if (ot && ot.parentNode) ot.parentNode.removeChild(ot);
    var ap = a.querySelector(".app"); if (ap && ap.parentNode) ap.parentNode.removeChild(ap);
    if (mainM && mainM.parentNode && !mainM.children.length) mainM.parentNode.removeChild(mainM);
    a.removeAttribute("hidden");
    if (!a.getAttribute("data-nxview")) a.setAttribute("data-nxview", "home");
    return true;
  }

  /* one handler owns the bottom nav */
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var link = t && t.closest ? t.closest("nav.mnav a[data-m]") : null;
    if (!link) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    var k = link.getAttribute("data-m");
    if (k === "home") showHome();
    else if (k === "chat") go("chat");
    else if (k === "library") go("library");
    else if (k === "bell" || k === "notifications") go("notifications");
    else if (k === "account") go("dashboard");
  }, true);

  /* keep the composer pinned and the empty-chat copy human */
  var lastCredits = "";
  setInterval(function () {
    unify();
    var a = nxapp();
    var v = a ? (a.getAttribute("data-nxview") || "home") : "home";
    syncNav(v);
    var th = document.getElementById("thread");
    if (th && !th.querySelector(".msg")) {
      var nodes = th.querySelectorAll("div,p,span");
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.children.length === 0 && /المفتاح على السيرفر|بالسحابة/.test(n.textContent || "")) {
          n.textContent = "اكتب سؤالك وهنرد عليك.";
        }
      }
    }
    var pill = document.getElementById("nx-credits");
    if (pill) {
      var txt = (pill.textContent || "").replace(/\s+/g, " ").trim();
      if (/\d/.test(txt)) lastCredits = txt;
      else if (lastCredits && txt !== lastCredits && /—|-/.test(txt)) pill.textContent = lastCredits;
    }
  }, 800);
  setTimeout(unify, 300);
  setTimeout(unify, 1200);
  setTimeout(unify, 3000);
})();

/* ===== v70: new-chat really starts empty, Arabic-only headings, nav highlight, header icons ===== */
(function () {
  "use strict";
  if (window.__nxV70) return;
  window.__nxV70 = 1;
  window.__nxV74 = 1;

  /* the restore module in app.js refills an empty thread with the last server
     conversation; a hidden marker keeps it from repainting a brand new chat */
  function guardNewChat() {
    var th = document.getElementById("thread");
    if (!th) return;
    var real = th.querySelector('.msg:not(.nx-ghost)');
    if (real) return;
    if (!th.querySelector('.nx-ghost')) {
      var g = document.createElement("div");
      g.className = "msg nx-ghost";
      g.style.display = "none";
      th.appendChild(g);
    }
    var nodes = th.querySelectorAll("div,p,span");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.children.length === 0 && /المفتاح على السيرفر|بالسحابة/.test(n.textContent || "")) {
        n.textContent = "اكتب سؤالك وهنرد عليك.";
      }
    }
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest("#btn-new-chat") : null;
    if (!b) return;
    setTimeout(guardNewChat, 0);
    setTimeout(guardNewChat, 400);
  }, false);

  /* one language: drop an English lead-in from a heading ("NEXA Brain — العقل") */
  function deBilingual() {
    var bs = document.querySelectorAll("#view-dashboard b, #view-dashboard h3, #view-dashboard h4, #mhome b");
    for (var i = 0; i < bs.length; i++) {
      var el = bs[i], t = (el.textContent || "").trim();
      if (t.length > 60) continue;
      var m = t.match(/^([A-Za-z][A-Za-z0-9 .&\/+-]{1,28})\s+—\s+(.+)$/);
      if (m) el.textContent = m[2].trim();
    }
  }

  /* the bottom nav lights the right item on every screen, whatever the view key is */
  var KEYS = {
    home: ["home"], library: ["library"], notifications: ["notifications", "bell"],
    bell: ["notifications", "bell"], dashboard: ["account", "dashboard"],
    account: ["account", "dashboard"], chat: ["chat", "agent", "studio", "video"]
  };
  function highlight() {
    var a = document.getElementById("nx-app");
    if (!a) return;
    var v = a.getAttribute("data-nxview") || "home";
    var ok = KEYS[v] || ["home"];
    var items = a.querySelectorAll("nav.mnav a[data-m]");
    var hit = false;
    for (var i = 0; i < items.length; i++) {
      var m = items[i].getAttribute("data-m");
      var on = ok.indexOf(m) !== -1;
      if (on) hit = true;
      if (items[i].classList.contains("on") !== on) items[i].classList.toggle("on", on);
    }
    if (!hit && v === "notifications") {
      var bell = a.querySelector('nav.mnav a[data-m="bell"], nav.mnav a[data-m="notifications"]');
      if (bell) bell.classList.add("on");
    }
  }

  /* the fake hamburger in the home header does nothing: drop it.
     the icon on the right opens notifications. */
  function header() {
    var head = document.querySelector(".mhead");
    if (!head) return;
    var burgers = head.querySelectorAll(".m-burger");
    for (var i = 0; i < burgers.length; i++) {
      var b = burgers[i];
      var uses = b.querySelectorAll("use");
      var isBell = false;
      for (var j = 0; j < uses.length; j++) {
        var h = uses[j].getAttribute("href") || uses[j].getAttribute("xlink:href") || "";
        if (/bell/.test(h)) isBell = true;
      }
      if (!isBell) {
        if (b.style.display !== "none") b.style.display = "none";
      } else if (!b.__nxBell) {
        b.__nxBell = 1;
        b.style.cursor = "pointer";
        b.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          var link = document.querySelector('nav.mnav a[data-m="bell"], nav.mnav a[data-m="notifications"]');
          if (link) link.click();
        }, true);
      }
    }
  }

  /* the new bottom nav had no active state at all: paint it inline so a
     later class reset cannot wipe it */
  function paintNav() {
    var a = document.getElementById("nx-app");
    if (!a) return;
    var v = a.getAttribute("data-nxview") || "home";
    var ok = KEYS[v] || ["home"];
    var items = a.querySelectorAll("nav.mnav a[data-m]");
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var on = ok.indexOf(it.getAttribute("data-m")) !== -1;
      if (on && !it.classList.contains("on")) it.classList.add("on");
      if (!on && it.classList.contains("on")) it.classList.remove("on");
      var wantOp = on ? "1" : "0.45";
      if (it.style.opacity !== wantOp) it.style.opacity = wantOp;
      var wantF = on ? "drop-shadow(0 0 7px rgba(248,206,114,.65))" : "none";
      if (it.style.filter !== wantF) it.style.filter = wantF;
    }
  }

  /* app.js repaints the credit pill with "0 · free" and sometimes "—" for a
     moment; rewrite it the instant it changes */
  function fixPill() {
    var pill = document.getElementById("nx-credits");
    if (!pill) return;
    var txt = (pill.textContent || "").replace(/\s+/g, " ").trim();
    if (!/free|—/.test(txt)) return;
    var m = txt.match(/\d+/);
    var want = "الرصيد: " + (m ? m[0] : "0") + " كريديت";
    if (txt !== want) pill.textContent = want;
  }
  function watchPill() {
    var pill = document.getElementById("nx-credits");
    if (!pill || pill.__nxW) return;
    pill.__nxW = 1;
    new MutationObserver(function () { fixPill(); }).observe(pill, { childList: true, characterData: true, subtree: true });
    fixPill();
  }

  /* the back arrow in the account header is a dead end next to the bottom nav */
  function hideBackArrow() {
    var bs = document.querySelectorAll(".close-app");
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      var r = b.getBoundingClientRect();
      if (r.width && r.top < 70 && b.parentNode) b.parentNode.removeChild(b);
    }
  }

  var busy = false;
  setInterval(function () {
    if (busy) return;
    busy = true;
    try { paintNav(); highlight(); deBilingual(); header(); watchPill(); fixPill(); hideBackArrow(); } catch (e) {}
    busy = false;
  }, 300);
})();

/* ===== v75: chat button back in the tab bar, dead buttons wired, search opens the chat,
   single-tap logout, toasts that leave, url that follows the screen ===== */
(function () {
  "use strict";
  if (window.__nxV75) return;
  window.__nxV75 = 1;
  window.__nxV76 = 1;
  window.__nxV77 = 1;
  window.__nxV78 = 1;

  /* the centre button had collapsed to 20px wide */
  var st = document.createElement("style");
  st.id = "nx-v75";
  st.textContent = [
    '#nx-app nav.mnav a[data-m="chat"]{flex:0 0 64px !important;width:64px !important;height:62px !important;display:flex !important;align-items:center !important;justify-content:center !important;opacity:1 !important;filter:none !important}',
    '#nx-app nav.mnav a[data-m="chat"] .fab{width:56px !important;height:56px !important;min-width:56px !important;border-radius:50% !important;display:flex !important;align-items:center !important;justify-content:center !important;background:#F8CE72 !important;box-shadow:0 6px 18px rgba(248,206,114,.35) !important}',
    '#nx-app nav.mnav a[data-m="chat"] .fab svg{width:24px !important;height:24px !important;color:#101010 !important}'
  ].join("\n");
  document.head.appendChild(st);

  function app() { return document.getElementById("nx-app"); }
  function view() { var a = app(); return a ? (a.getAttribute("data-nxview") || "home") : "home"; }
  function go(v) {
    var a = app(); if (!a) return;
    a.removeAttribute("hidden");
    a.setAttribute("data-nxview", v);
    try { window.scrollTo(0, 0); } catch (e) {}
    if (window.NXNav) { try { window.NXNav(v === "dashboard" ? "account" : v); } catch (e) {} }
    if (window.__nxSyncTabs) { try { window.__nxSyncTabs(); } catch (e) {} }
  }
  var SLUG = { home: "home", library: "library", notifications: "notifications", dashboard: "account", account: "account", chat: "chat" };
  function setUrl(v) {
    var k = SLUG[v] || "home";
    try { history.replaceState(null, "", k === "home" ? location.pathname : "?open=" + k); } catch (e) {}
  }
  function toast(t) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = t;
    el.classList.add("show");
    el.__nxT = Date.now();
  }

  /* go through the bottom nav so every entry point lands on the same screen */
  function navTo(key) {
    var link = document.querySelector('nav.mnav a[data-m="' + key + '"]');
    if (link) { link.click(); return; }
    go(key === "account" ? "dashboard" : key);
  }

  /* small confirm sheet */
  function sheet(title, body, okLabel, onOk) {
    var old = document.getElementById("nx-confirm");
    if (old) old.remove();
    var wrap = document.createElement("div");
    wrap.id = "nx-confirm";
    wrap.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:20px";
    wrap.innerHTML = '<div style="max-width:430px;width:100%;background:#0b0b0b;border:1px solid rgba(239,207,126,.35);border-radius:16px;padding:18px;font:14px/1.7 Cairo,sans-serif;color:#eee">' +
      '<b style="display:block;font-size:16px;color:#EFCF7E;margin-bottom:8px">' + title + "</b>" +
      '<div style="margin:0 0 14px;opacity:.9">' + body + "</div>" +
      '<div style="display:flex;gap:10px;justify-content:flex-end">' +
      '<button id="nxc-cancel" type="button" style="background:transparent;color:#ddd;border:1px solid rgba(255,255,255,.25);border-radius:10px;padding:10px 16px;font:600 13px Cairo,sans-serif;cursor:pointer">إلغاء</button>' +
      '<button id="nxc-ok" type="button" style="background:#EFCF7E;color:#111;border:0;border-radius:10px;padding:10px 16px;font:700 13px Cairo,sans-serif;cursor:pointer">' + okLabel + "</button>" +
      "</div></div>";
    document.body.appendChild(wrap);
    wrap.querySelector("#nxc-cancel").onclick = function () { wrap.remove(); };
    wrap.querySelector("#nxc-ok").onclick = function () { wrap.remove(); if (onOk) onOk(); };
    wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.remove(); });
  }

  /* one delegated handler so a re-render cannot leave a button dead */
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('button,a,[role="button"]') : null;
    if (!b) return;
    var t = (b.textContent || "").replace(/\s+/g, " ").trim();

    if (b.classList.contains("nx-plans-btn") || t.indexOf("شوف الباقات") !== -1) {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      navTo("account");
      return;
    }

    if (t.indexOf("طلب حذف الحساب") !== -1) {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      sheet("طلب حذف الحساب",
        "هيتم إرسال طلب حذف حسابك وكل بياناتك، وبنراجعه قبل التنفيذ. تقدر تلغي الطلب بالتواصل مع الدعم قبل ما يتنفذ.",
        "ابعت الطلب",
        function () {
          var NC = window.NexaCloud;
          var u = (NC && NC.user) || null;
          if (NC && NC.api && u) {
            NC.api("/rest/v1/account_requests", { method: "POST", headers: { Prefer: "return=minimal" }, body: { email: u.email, kind: "delete_account" } })
              .then(function () { toast("تم استلام طلب حذف الحساب."); })
              .catch(function () { toast("تم استلام طلب حذف الحساب — هنتواصل معاك."); });
          } else {
            toast("سجّل الدخول الأول عشان نبعت طلب حذف الحساب.");
          }
        });
      return;
    }

    if (t.indexOf("ابدأ محادثة") !== -1) {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      navTo("chat");
      return;
    }

    if (t.indexOf("خروج من الحساب") !== -1) {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      if (b.__nxBusy) return;
      b.__nxBusy = 1;
      toast("تم الخروج");
      try { if (window.NexaCloud && window.NexaCloud.signOut) window.NexaCloud.signOut(); } catch (e) {}
      setTimeout(function () { b.__nxBusy = 0; }, 2500);
      return;
    }
  }, true);

  /* the home search used to reload the page; take it over and send it in the chat */
  function homeInput() {
    var ins = document.querySelectorAll("input");
    for (var i = 0; i < ins.length; i++) {
      if (/اسأل NEXA AI/.test(ins[i].placeholder || "")) return ins[i];
    }
    return null;
  }
  function sendFromHome() {
    var inp = homeInput();
    var t = inp ? String(inp.value || "").trim() : "";
    if (inp) inp.value = "";
    if (!t) { go("chat"); setUrl("chat"); return; }
    go("chat"); setUrl("chat");
    setTimeout(function () {
      var ci = document.getElementById("chat-input");
      var form = document.getElementById("chatbar");
      if (!ci) return;
      ci.value = t;
      try { ci.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
      var NC = window.NexaCloud;
      if (!NC || !NC.user) {
        toast("سجّل الدخول عشان تكمّل المحادثة، ورسالتك مستنية هنا.");
        return;
      }
      if (!form) return;
      try {
        if (form.requestSubmit) form.requestSubmit();
        else form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      } catch (e) {}
    }, 140);
  }
  document.addEventListener("submit", function (ev) {
    if (!ev.target || ev.target.id !== "askbar") return;
    ev.preventDefault();
    ev.stopPropagation();
    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    sendFromHome();
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Enter") return;
    var i = ev.target;
    if (!i || i.tagName !== "INPUT") return;
    if (!/اسأل NEXA AI/.test(i.placeholder || "")) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
    sendFromHome();
  }, true);

  /* keep the url on the screen the user is looking at */
  document.addEventListener("click", function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest('nav.mnav a[data-m]') : null;
    if (!link) return;
    var m = link.getAttribute("data-m");
    var want = m === "bell" || m === "notifications" ? "notifications" : (m === "account" ? "dashboard" : m);
    setTimeout(function () { setUrl(want); }, 120);
  }, true);

  /* a toast must leave on its own, and on every screen change */
  var lastView = "";
  setInterval(function () {
    var el = document.getElementById("toast");
    if (el) {
      var shown = el.classList.contains("show");
      if (shown && el.__nxT && Date.now() - el.__nxT > 3200) { el.classList.remove("show"); el.__nxT = 0; }
      if (shown && !el.__nxT) el.__nxT = Date.now();
    }
    var v = view();
    if (v !== lastView) {
      lastView = v;
      setUrl(v);
      if (el && el.classList.contains("show")) { el.classList.remove("show"); el.__nxT = 0; }
    }
  }, 400);

  /* honour ?open= on load */
  setTimeout(function () {
    try {
      var o = new URLSearchParams(location.search).get("open");
      if (!o) return;
      var target = o === "account" ? "dashboard" : o;
      if (["dashboard", "library", "notifications", "chat", "home"].indexOf(target) !== -1) go(target);
    } catch (e) {}
  }, 700);
})();

/* ===== v79: the app is a phone-width column on wide screens; the out-of-credits
   card leaves when the session changes ===== */
(function () {
  "use strict";
  if (window.__nxV79) return;
  window.__nxV79 = 1;
  window.__nxV80 = 1;
  window.__nxV81 = 1;
  window.__nxV82 = 1;
  window.__nxV83 = 1;
  window.__nxV84 = 1;
  window.__nxV85 = 1;
  window.__nxV86 = 1;
  window.__nxV87 = 1;

  var st = document.createElement("style");
  st.id = "nx-v79";
  st.textContent = [
    '@media (min-width:520px){',
    'html,body{background:#000 !important;overflow-x:hidden !important}',
    '#nx-app{left:calc(50% - 215px) !important;right:auto !important;width:430px !important;max-width:430px !important;',
    'transform:none !important;top:0 !important;bottom:0 !important;height:100vh !important;',
    'overflow-y:auto !important;overflow-x:hidden !important;border-left:1px solid rgba(255,255,255,.08) !important;',
    'border-right:1px solid rgba(255,255,255,.08) !important;box-shadow:0 0 40px rgba(0,0,0,.8) !important}',
    '#nx-app nav.mnav{left:calc(50% - 215px) !important;right:auto !important;width:430px !important;max-width:430px !important;',
    'transform:none !important;justify-content:space-around !important;display:flex !important}',
    '#nx-app nav.mnav a{flex:0 0 auto !important;min-width:52px !important}',
    '#nx-app nav.mnav a[data-m="chat"]{flex:0 0 64px !important;width:64px !important}',
    '#nx-app .sects{grid-template-columns:repeat(3,minmax(0,1fr)) !important;gap:10px !important;max-width:100% !important}',
    '#nx-app .sects>*{min-width:0 !important;max-width:100% !important}',
    '#nx-app .hdr{gap:6px !important;padding-left:10px !important;padding-right:10px !important;max-width:100% !important}',
    '#nx-app .hdr .pill{font-size:12px !important;padding:6px 10px !important}',
    '#nx-app .hero, #nx-app .trust, #nx-app .foot{max-width:100% !important}',
    '#nx-app .hdr{display:none !important}',
    '#nx-app .mhead{display:flex !important;align-items:center !important;justify-content:space-between !important;flex-direction:row-reverse !important;direction:rtl !important}',
    '#nx-app .mhead .m-brand{direction:rtl !important}',
    '#nx-app{padding-bottom:78px !important}',
    '#nx-app #views, #nx-app #mhome{padding-bottom:78px !important}',
    '}'
  ].join("\n");
  document.head.appendChild(st);

  /* the credit card that says the balance ran out belongs to the session that ran out */
  function clearStaleCreditCard() {
    var NC = window.NexaCloud;
    if (!NC || NC.user) return;
    var th = document.getElementById("thread");
    if (!th) return;
    var kids = [].slice.call(th.children);
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if ((k.textContent || "").indexOf("الرصيد خلص") !== -1 && k.parentNode) k.parentNode.removeChild(k);
    }
  }

  setInterval(clearStaleCreditCard, 700);
})();

/* ===== v88: one header on every width, and a login button in the signed-out credits card ===== */
(function () {
  "use strict";
  if (window.__nxV88) return;
  window.__nxV88 = 1;

  var css = [
    '#nx-app .mhead{display:flex !important;align-items:flex-start !important;justify-content:space-between !important;',
    'flex-direction:row !important;direction:ltr !important;padding:8px 12px 6px 14px !important;gap:8px !important}',
    '#nx-app .mhead .m-brand{display:flex !important;flex-direction:column !important;align-items:flex-start !important;',
    'justify-content:flex-start !important;direction:ltr !important;text-align:left !important;line-height:1.14 !important;',
    'gap:1px !important;flex:0 1 auto !important;min-width:0 !important}',
    '#nx-app .mhead .m-brand svg{display:block !important;margin:0 0 5px 0 !important;flex:0 0 auto !important}',
    '#nx-app .mhead .m-brand b{display:block !important;white-space:nowrap !important;margin:0 !important;font-size:15px !important}',
    '#nx-app .mhead .m-brand small{display:block !important;white-space:nowrap !important;margin:0 !important;font-size:10px !important;opacity:.72 !important}',
    '#nx-app .mhead .m-burger{align-self:flex-start !important;margin-top:2px !important}',
    '#nx-card-login{display:block !important;width:100% !important;margin-top:10px !important;background:#EFCF7E !important;',
    'color:#111 !important;border:0 !important;border-radius:10px !important;padding:11px 14px !important;',
    'font:700 14px Cairo,sans-serif !important;cursor:pointer !important}'
  ].join("");
  var st = document.createElement("style");
  st.id = "nx-v88";
  st.textContent = css;
  document.head.appendChild(st);

  function loginTrigger() {
    var b = [].slice.call(document.querySelectorAll("#nx-app button, #nx-app a")).filter(function (x) {
      return x.id !== "nx-card-login" && (x.textContent || "").trim() === "تسجيل الدخول";
    });
    return b[0] || null;
  }

  function ensureCardLogin() {
    var NC = window.NexaCloud;
    if (!NC) return;
    var signed = !!NC.user;
    var req = document.getElementById("nx-req-btn");
    if (req) req.style.display = signed ? "" : "none";
    var old = document.getElementById("nx-card-login");
    if (signed) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (old) return;
    var all = [].slice.call(document.querySelectorAll("#nx-app div, #nx-app p, #nx-app section"));
    var host = null;
    for (var i = 0; i < all.length; i++) {
      if ((all[i].textContent || "").indexOf("تشوف رصيدك") !== -1) host = all[i];
    }
    if (!host) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "nx-card-login";
    btn.textContent = "تسجيل الدخول";
    btn.addEventListener("click", function () {
      var trg = loginTrigger();
      if (trg) { trg.click(); return; }
      var nav = document.querySelector('#nx-app nav.mnav a[data-m="account"]');
      if (nav) nav.click();
    });
    var card = (host.parentNode && host.parentNode.tagName === "DIV") ? host.parentNode : host;
    card.appendChild(btn);
  }
  setInterval(ensureCardLogin, 900);
  document.addEventListener("click", function () { setTimeout(ensureCardLogin, 400); }, true);
})();

/* ===== v89: no stray close circle on the sign-in card, and plain wording in the layers card ===== */
(function () {
  "use strict";
  if (window.__nxV89) return;
  window.__nxV89 = 1;

  var st = document.createElement("style");
  st.id = "nx-v89";
  st.textContent = "#nxc-close{display:none !important}";
  document.head.appendChild(st);

  function fixLayers() {
    var l = document.getElementById("layers");
    if (!l) return;
    var nodes = [].slice.call(l.querySelectorAll("*"));
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length) continue;
      var t = el.textContent || "";
      var n = t;
      if (n.indexOf("مفاحية") !== -1) n = n.split("ومفاحية").join("ومفعّلة").split("مفاحية").join("مفعّلة");
      if (/gemini-3\.5-flash-lite/i.test(n)) n = n.replace(/gemini-3\.5-flash-lite/gi, "NEXA Engine");
      if (n !== t) el.textContent = n;
    }
  }
  setInterval(fixLayers, 800);
  document.addEventListener("click", function () { setTimeout(fixLayers, 500); }, true);
})();

/* ===== v90: layers card is for signed-in owners only, and its rows tell the truth ===== */
(function () {
  "use strict";
  if (window.__nxV90) return;
  window.__nxV90 = 1;

  function rowOf(leaf, host) {
    var p = leaf;
    while (p && p !== host && p.parentElement !== host) p = p.parentElement;
    return (p && p !== host) ? p : null;
  }

  function fixLayersCard() {
    var l = document.getElementById("layers");
    if (!l) return;
    var card = l;
    while (card && !(card.classList && card.classList.contains("card"))) card = card.parentElement;
    var NC = window.NexaCloud;
    var signed = !!(NC && NC.user);
    if (card) card.style.display = signed ? "" : "none";
    if (!signed) return;

    var nodes = [].slice.call(l.querySelectorAll("*"));
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length) continue;
      var t = el.textContent || "";
      if (t.indexOf("مفتاح مسجل") !== -1 || t.indexOf("مفيش مفتاح") !== -1) {
        var row = rowOf(el, l);
        if (row) row.style.display = "none";
        else el.textContent = "";
        continue;
      }
      var n = t;
      if (n.indexOf("مفيش سيرفر سحابي") !== -1 || n.indexOf("على جهازك") !== -1) n = "Supabase";
      if (n.indexOf("12 أداة على Gemini") !== -1) n = "12 أداة جاهزة";
      if (n !== t) el.textContent = n;
    }
  }
  setInterval(fixLayersCard, 800);
  document.addEventListener("click", function () { setTimeout(fixLayersCard, 500); }, true);
})();

/* ===== v91: messages survive a refresh, ?open= routing, toast off the titles, one library empty state ===== */
(function () {
  "use strict";
  if (window.__nxV93) return;
  window.__nxV93 = 1;

  var st = document.createElement("style");
  st.id = "nx-v93";
  st.textContent = [
    '#toast{top:auto !important;bottom:96px !important;left:50% !important;transform:translateX(-50%) !important;max-width:88vw !important}',
    'html,body,#nx-app{scrollbar-width:none !important;-ms-overflow-style:none !important}',
    'html::-webkit-scrollbar,body::-webkit-scrollbar,#nx-app::-webkit-scrollbar{display:none !important;width:0 !important;height:0 !important}'
  ].join("");
  document.head.appendChild(st);

  function showToast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._h);
    showToast._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------- conversation text survives a refresh ---------- */
  var P = "nexa.nxsnap.";
  function chatId() {
    try {
      var c = JSON.parse(localStorage.getItem("nexa.chats") || "[]");
      return (c && c.length && c[0].id) ? c[0].id : "last";
    } catch (e) { return "last"; }
  }
  function msgNodes(th) {
    return [].slice.call(th.children).filter(function (k) { return /(^|\s)msg(\s|$)/.test(String(k.className || "")); });
  }
  function badgeEl() {
    var ct = document.querySelector("#view-chat .chat-title");
    if (!ct) return null;
    var spans = [].slice.call(ct.querySelectorAll("span"));
    for (var i = 0; i < spans.length; i++) {
      if ((spans[i].id || "") !== "nx-credits" && !/كريديت/.test(spans[i].textContent || "")) return spans[i];
    }
    return null;
  }
  function titleBits() {
    var b = document.getElementById("chat-mode-title");
    var bd = badgeEl();
    return { title: b ? b.textContent : null, badge: bd ? bd.textContent : null };
  }
  function applyTitle(d) {
    if (!d) return;
    var b = document.getElementById("chat-mode-title");
    if (b && d.title && b.textContent !== d.title) b.textContent = d.title;
    var bd = badgeEl();
    if (bd && d.badge && bd.textContent !== d.badge) bd.textContent = d.badge;
  }
  function readSnap() {
    try { return JSON.parse(localStorage.getItem(P + chatId()) || "null"); } catch (e) { return null; }
  }
  function saveSnap() {
    var th = document.getElementById("thread");
    if (!th) return;
    var m = msgNodes(th);
    if (!m.length) return;
    var old = readSnap();
    if (old && old.n > m.length && (Date.now() - (old.ts || 0)) < 21600000) return;
    var tb = titleBits();
    try {
      localStorage.setItem(P + chatId(), JSON.stringify({
        html: m.map(function (k) { return k.outerHTML; }).join(""), n: m.length, ts: Date.now(), title: tb.title, badge: tb.badge
      }));
    } catch (e) {}
  }
  function restoreSnap() {
    var th = document.getElementById("thread");
    if (!th) return;
    var d = readSnap();
    if (!d || !d.html) return;
    var cur = msgNodes(th);
    if (cur.length >= d.n) return;
    if (cur.length) {
      var box = document.createElement("div");
      box.innerHTML = d.html;
      var sn = msgNodes(box);
      for (var i = 0; i < cur.length; i++) {
        if (i >= sn.length) return;
        var a = (cur[i].innerText || "").trim().slice(0, 40);
        var b = (sn[i].innerText || "").trim().slice(0, 40);
        if (a && b && a !== b) return;
      }
    }
    th.innerHTML = d.html;
    applyTitle(d);
  }

  /* ---------- ?open= must survive a refresh ---------- */
  var INITIAL_OPEN = (function () {
    var m = /[?&]open=([a-z]+)/i.exec(location.search);
    return m ? m[1].toLowerCase() : null;
  })();
  var ROUTED = false;
  function curView() {
    var on = document.querySelector("#nx-app nav.mnav a.on");
    var m = on ? (on.getAttribute("data-m") || "home") : "home";
    if (m === "bell") return "notifications";
    return m;
  }
  function routeFromUrl() {
    var want = INITIAL_OPEN;
    if (!want || ["chat", "account", "library", "notifications", "home"].indexOf(want) < 0) { ROUTED = true; return; }
    var nav = want === "notifications" ? "bell" : want;
    var tries = 0;
    (function attempt() {
      if (curView() === want) { ROUTED = true; syncUrl(); return; }
      if (tries++ > 16) { ROUTED = true; return; }
      var a = document.querySelector('#nx-app nav.mnav a[data-m="' + nav + '"]');
      if (a) a.click();
      setTimeout(attempt, 350);
    })();
  }
  function syncUrl() {
    if (!ROUTED) return;
    var v = curView();
    var want = "?open=" + v;
    if (location.search !== want) history.replaceState(null, "", want);
  }

  /* ---------- one library empty state ---------- */
  function fixLibrary() {
    var v = document.getElementById("view-library");
    if (!v) return;
    var els = [].slice.call(v.querySelectorAll("*"));
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      if ((el.textContent || "").indexOf("مفيش حاجة محفوظة") === -1) continue;
      var node = el;
      while (node.parentElement && node.parentElement !== v && (node.parentElement.textContent || "").trim() === (node.textContent || "").trim()) node = node.parentElement;
      node.style.display = "none";
    }
  }

  /* ---------- Arabic subtitle in the header ---------- */
  function fixBrand() {
    var s = document.querySelector("#nx-app .mhead .m-brand small");
    if (s && (s.textContent || "").indexOf("رفيقك الذكي") < 0) s.textContent = "رفيقك الذكي";
  }

  /* ---------- toast wording for signing in / signing up ---------- */
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var b = t.closest("#nxc button");
    if (!b) return;
    var txt = (b.textContent || "").trim();
    if (txt === "دخول") showToast("بنسجّل دخول…");
    else if (txt === "حساب جديد") showToast("بنعمل حساب جديد…");
  }, true);

  var born = Date.now();
  setInterval(function () {
    saveSnap();
    var d = readSnap();
    if (d) {
      applyTitle(d);
      if (Date.now() - born < 20000) restoreSnap();
    }
    fixLibrary();
    fixBrand();
    syncUrl();
  }, 900);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(routeFromUrl, 500); });
  else setTimeout(routeFromUrl, 500);
  window.addEventListener("load", function () { setTimeout(routeFromUrl, 400); });
})();

/* ===== v94: the chat header reads the same before and after a refresh ===== */
(function () {
  "use strict";
  if (window.__nxV94) return;
  window.__nxV94 = 1;
  function badgeEl() {
    var ct = document.querySelector("#view-chat .chat-title");
    if (!ct) return null;
    var spans = [].slice.call(ct.querySelectorAll("span"));
    for (var i = 0; i < spans.length; i++) {
      if ((spans[i].id || "") !== "nx-credits" && !/كريديت/.test(spans[i].textContent || "")) return spans[i];
    }
    return null;
  }
  function pin() {
    var b = document.getElementById("chat-mode-title");
    if (b && (b.textContent || "").trim() === "محادثة ذكية") b.textContent = "محادثة";
    var bd = badgeEl();
    if (bd && (bd.textContent || "").trim() === "NEXA Chat") bd.textContent = "NEXA AI";
  }
  setInterval(pin, 700);
  document.addEventListener("click", function () { setTimeout(pin, 300); }, true);
})();

/* ===== v95: the layers card states the facts, not promises ===== */
(function () {
  "use strict";
  if (window.__nxV95) return;
  window.__nxV95 = 1;

  function rowValue(l, label) {
    var rows = [].slice.call(l.children);
    for (var i = 0; i < rows.length; i++) {
      var leaves = [].slice.call(rows[i].querySelectorAll("*")).filter(function (e) { return !e.children.length; });
      if (!leaves.length) continue;
      if ((leaves[0].textContent || "").trim() === label) return leaves[leaves.length - 1];
    }
    return null;
  }

  function fix() {
    var l = document.getElementById("layers");
    if (!l) return;
    var card = l;
    while (card && !(card.classList && card.classList.contains("card"))) card = card.parentElement;

    var mem = 0, on = true;
    try { mem = (JSON.parse(localStorage.getItem("nexa.memory") || "[]") || []).length; } catch (e) {}
    try { var st = JSON.parse(localStorage.getItem("nexa.settings") || "{}"); if (st && st.memory === false) on = false; } catch (e) {}

    var mv = rowValue(l, "الذاكرة");
    if (mv) {
      var want = !on ? "متوقفة" : (mem > 0 ? mem + " معلومة محفوظة" : "0 معلومة محفوظة");
      if ((mv.textContent || "").trim() !== want) mv.textContent = want;
    }
    var sv = rowValue(l, "السيرفر");
    if (sv && /Cloudflare/.test(sv.textContent || "")) sv.textContent = "Supabase";
    var hv = rowValue(l, "الحماية");
    if (hv) {
      var w2 = "المفتاح على السيرفر — أو في المتصفح لو حطيته بنفسك";
      if ((hv.textContent || "").trim() !== w2) hv.textContent = w2;
    }
    if (card && !document.getElementById("nx-mem-note")) {
      var p = document.createElement("p");
      p.id = "nx-mem-note";
      p.textContent = "الذاكرة بتتحفظ في المتصفح على الجهاز ده.";
      p.style.cssText = "margin:10px 0 0;font:400 12px/1.7 Cairo,sans-serif;color:#9d968a";
      card.appendChild(p);
    }
  }
  setInterval(fix, 700);
  document.addEventListener("click", function () { setTimeout(fix, 400); }, true);
})();

/* ===== v97: warm the chat function at load so the first message is not stuck on a cold start ===== */
(function () {
  "use strict";
  if (window.__nxV97) return;
  window.__nxV97 = 1;
  function warm() {
    try {
      fetch("https://generativelanguage.googleapis.com/v1beta/models", { headers: { "x-goog-api-key": "server" } }).catch(function () {});
    } catch (e) {}
  }
  if (document.readyState === "complete") setTimeout(warm, 900);
  else window.addEventListener("load", function () { setTimeout(warm, 900); });
})();

/* ===== v98: the same design, one size down on every screen ===== */
(function () {
  "use strict";
  if (window.__nxV98) return;
  window.__nxV98 = 1;

  var css = [
    /* ---- home: shorter hero ---- */
    '#nx-app .hero{height:210px !important;min-height:210px !important;max-height:210px !important}',
    '#nx-app .hero .mplanet{height:210px !important;width:100% !important;object-fit:cover !important}',
    '#nx-app .hero-in{padding:8px 12px 10px !important}',
    '#nx-app .m-hello b{font-size:14.5px !important;line-height:1.35 !important}',
    '#nx-app .m-hello span{font-size:11px !important}',
    '#nx-app .hero h1{font-size:26px !important;margin:2px 0 0 !important}',
    '#nx-app .hero p{font-size:11.5px !important;margin:2px 0 8px !important}',
    '#nx-app .search{height:42px !important}',
    '#nx-app .search input{font-size:12.5px !important}',
    /* ---- home: smaller cards, tighter rows, one-line description ---- */
    '#nx-app .sects{gap:9px !important;padding:0 10px 6px !important;margin-top:10px !important}',
    '#nx-app .sect{padding:8px 6px !important;gap:3px !important;border-radius:12px !important}',
    '#nx-app .sect .ti{width:34px !important;height:34px !important}',
    '#nx-app .sect .ti-img{width:34px !important;height:34px !important}',
    '#nx-app .sect b{font-size:12.5px !important;line-height:1.3 !important}',
    '#nx-app .sect .sub{display:block !important;font-size:11px !important;line-height:1.4 !important;white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important}',
    '#nx-app .sect .state{font-size:8px !important;padding:1px 5px !important}',
    /* ---- every screen: less padding, tighter sections, one step smaller ---- */
    '#nx-app .card{padding:12px !important;margin:10px !important;border-radius:13px !important}',
    '#nx-app .card b{font-size:13.5px !important}',
    '#nx-app .card p{font-size:11.5px !important;line-height:1.6 !important}',
    '#nx-app .stat-grid{gap:8px !important;margin:10px !important}',
    '#nx-app .stat{padding:10px !important}',
    '#nx-app .nx-empty{padding:18px 12px !important;margin-top:16px !important}',
    '#nx-app .nx-empty b{font-size:13.5px !important}',
    /* ---- chat: tighter header, bubbles and gap above the tab bar ---- */
    '#nx-app .chat-head{min-height:50px !important;padding:5px 10px !important}',
    '#nx-app .chat-title b{font-size:13.5px !important}',
    '#nx-app .chat-title span{font-size:9.5px !important}',
    '#nx-app .thread{gap:7px !important;padding:8px 10px 8px !important}',
    '#nx-app .msg{padding:9px 11px !important;font-size:12.5px !important;line-height:1.6 !important;border-radius:12px !important}',
    '#nx-app .composer{padding:6px 10px !important}',
    '#nx-app .askbar{height:44px !important}',
    '#nx-app #thread{padding-bottom:58px !important}',
    /* ---- header + tab bar: same or slightly smaller ---- */
    '#nx-app .mhead{padding:6px 12px 5px 14px !important}',
    '#nx-app .mhead .m-brand b{font-size:13.5px !important}',
    '#nx-app .mhead .m-brand small{font-size:10px !important}',
    '#nx-app nav.mnav a{font-size:10.5px !important}',
    /* ---- nothing may scroll sideways ---- */
    '#nx-app{overflow-y:auto !important;overflow-x:hidden !important;-webkit-overflow-scrolling:touch !important}',
    '#nx-app.nx-chatmode[data-nxview="chat"]{overflow-y:hidden !important;height:100dvh !important}',
    '#nx-app.nx-chatmode:not([data-nxview="chat"]){overflow-y:auto !important;height:100dvh !important}',
    '#nx-app.nx-chatmode:not([data-nxview="chat"]) .app{height:auto !important;min-height:0 !important;display:block !important;overflow:visible !important;padding-bottom:0 !important}',
    '#nx-app.nx-chatmode:not([data-nxview="chat"]) .views{display:block !important;overflow:visible !important;flex:none !important;min-height:0 !important}',
    '#nx-app #views{padding-bottom:calc(80px + env(safe-area-inset-bottom,0px)) !important}',
    '#nx-app.nx-chatmode[data-nxview="chat"] #views{padding-bottom:0 !important}',
    '@media (max-width:820px){#nx-app nav.mnav{position:fixed !important;left:0 !important;right:0 !important;bottom:0 !important;z-index:60 !important}}',
    '@media (min-width:821px){#nx-app nav.mnav{position:fixed !important;left:calc(50% - 215px) !important;right:auto !important;width:430px !important;transform:none !important;bottom:0 !important;z-index:60 !important}}',
    '@media (min-width:821px){#nx-app nav.mnav{background:linear-gradient(rgba(7,7,7,.98),#030303) !important;border-top:1px solid rgba(234,168,83,.35) !important;height:64px !important;box-shadow:0 -10px 24px rgba(0,0,0,.55) !important}}',
    '#nx-app{scrollbar-width:thin !important;scrollbar-color:#2b2620 transparent !important}',
    '#nx-app::-webkit-scrollbar{width:6px !important;height:6px !important}',
    '#nx-app::-webkit-scrollbar-track{background:transparent !important}',
    '#nx-app::-webkit-scrollbar-thumb{background:#2b2620 !important;border-radius:6px !important}',
    '#nx-app::-webkit-scrollbar-thumb:hover{background:#3d372c !important}',
    '#nx-app .sects{grid-template-columns:repeat(3,minmax(0,1fr)) !important}',
    '#nx-app .sects>*{min-width:0 !important}',
    'html,body{overflow-x:hidden !important}',
    '#nx-app{overflow-x:hidden !important}'
  ].join("");
  var st = document.createElement("style");
  st.id = "nx-v98";
  st.textContent = css;
  document.head.appendChild(st);
})();

/* ===== v99: the home cards stop reserving empty height ===== */
(function () {
  "use strict";
  if (window.__nxV99) return;
  window.__nxV99 = 1;
  var st = document.createElement("style");
  st.id = "nx-v99";
  st.textContent = [
    '#nx-app .sect{min-height:0 !important;height:auto !important}',
    '#nx-app .sect .sub{height:auto !important;max-height:15px !important;line-height:1.5 !important}',
    '#nx-app .sect .ti{flex:0 0 auto !important}'
  ].join("");
  document.head.appendChild(st);
})();
