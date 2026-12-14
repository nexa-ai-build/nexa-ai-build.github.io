/* ===== NEXA UI fixes v74: home view, empty states, badge, login card, dashboard labels, composer ===== */
(function () {
  "use strict";
  if (window.__nxUiFix) return;
  window.__nxUiFix = 1;

  var css = "" +
    "#nx-home{display:none}" +
    "#nx-app:not([data-nxview]) #nx-home{display:block}" +
    "#nx-home .nxh-wrap{padding:14px 14px 96px}" +
    "#nx-home .nxh-hello{font:700 20px/1.5 Cairo,system-ui,sans-serif;color:#F8F1E3;margin:2px 0 2px}" +
    "#nx-home .nxh-sub{font:400 13px/1.7 Cairo,system-ui,sans-serif;color:#bdb6a6;margin:0 0 14px}" +
    "#nx-home .nxh-cta{display:block;width:100%;border:1px solid #EFCF7E;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;font:700 15px/1 Cairo,sans-serif;padding:15px 12px;border-radius:14px;margin:0 0 14px}" +
    "#nx-home .nxh-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 16px}" +
    "#nx-home .nxh-tile{border:1px solid rgba(239,207,126,.28);background:rgba(255,255,255,.03);border-radius:14px;padding:13px 12px;color:#F8F1E3;font:600 13px/1.4 Cairo,sans-serif;text-align:right;display:flex;align-items:center;gap:8px}" +
    "#nx-home .nxh-h{font:700 14px/1 Cairo,sans-serif;color:#EFCF7E;margin:0 0 10px}" +
    "#nx-home .nxh-item{display:flex;align-items:center;gap:8px;width:100%;text-align:right;border:1px solid rgba(239,207,126,.18);background:rgba(255,255,255,.02);border-radius:12px;padding:11px 12px;margin:0 0 8px;color:#EDE6D6;font:500 13px/1.4 Cairo,sans-serif}" +
    "#nx-app .nx-empty{display:block;box-sizing:border-box;max-width:320px;margin:26px auto 0;padding:18px 14px;text-align:center;border:1px dashed rgba(239,207,126,.22);border-radius:14px;color:#bdb6a6;font:400 13px/1.9 Cairo,sans-serif;overflow-wrap:break-word;word-break:break-word;white-space:normal}" +
    "#nx-app .nx-empty b{display:block;margin:0 0 8px;color:#F8F1E3;font:700 15px/1.5 Cairo,sans-serif}" +
    "#nx-app .nx-empty .nx-empty-btn{display:block;width:-moz-fit-content;width:fit-content;margin:14px auto 0;border:1px solid #EFCF7E;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;font:700 13px/1 Cairo,sans-serif;padding:11px 18px;border-radius:12px;text-decoration:none}" +
    "#nx-home .nxh-empty{font:400 13px/1.7 Cairo,sans-serif;color:#9d968a;border:1px dashed rgba(239,207,126,.22);border-radius:12px;padding:14px}" +
    ".nx-empty{padding:26px 16px;text-align:center;color:#bdb6a6;font:400 14px/1.8 Cairo,sans-serif}" +
    ".nx-empty b{display:block;color:#F8F1E3;font:700 16px/1.6 Cairo,sans-serif;margin-bottom:6px}" +
    ".nx-empty button{margin-top:14px;border:1px solid #EFCF7E;background:transparent;color:#EFCF7E;font:700 14px/1 Cairo,sans-serif;padding:12px 20px;border-radius:12px}" +
    "#nxc-card{top:auto !important;margin-top:72px !important;max-height:76vh;overflow:auto}" +
    "@media (max-width:820px){#nx-app[data-nxview=\"chat\"] #view-chat{height:100% !important;min-height:0 !important}#view-chat .thread{overflow-y:auto !important}}";
  var st = document.createElement("style");
  st.id = "nx-ui-fix";
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function app() { return document.getElementById("nx-app"); }
  function go(view) { var a = app(); if (!a) return; a.removeAttribute("hidden"); a.setAttribute("data-nxview", view); window.scrollTo(0, 0); }

  /* ---- home view ---- */
  var home = null;
  function chats() {
    try { var raw = JSON.parse(localStorage.getItem("nexa.chats") || "[]"); return Array.isArray(raw) ? raw : []; } catch (e) { return []; }
  }
  function buildHome() {
    var views = document.getElementById("views");
    if (!views || document.getElementById("nx-home")) return;
    home = el("section", "view");
    home.id = "nx-home";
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
      if (empty) { b.textContent = ""; b.style.display = "none"; } else { b.style.display = ""; }
    });
  }

  /* ---- dashboard labels ---- */
  var LABELS = { "Brain": "العقل", "AI Model": "الموديل", "Memory": "الذاكرة", "Agent": "الوكيل", "Tools": "الأدوات", "Server": "السيرفر", "Security": "الحماية" };
  function fixLabels() {
    [].forEach.call(document.querySelectorAll("#view-dashboard .layer b"), function (b) {
      var t = (b.textContent || "").trim();
      if (LABELS[t]) b.textContent = LABELS[t];
    });
  }

  function tick() {
    buildHome();
    paintHome();
    fillEmpty("library-list", "المكتبة فاضية", "أي صورة أو فيديو أو ملف تحفظه هيظهر هنا.", "ابدأ محادثة", "chat");
    fillEmpty("notif-list", "مفيش إشعارات", "هنبلّغك هنا أول ما يحصل حاجة في حسابك.", "ابدأ محادثة", "chat");
    fixBadge();
    fixLabels();
  }
  function showHome() {
    var app = document.getElementById("nx-app");
    if (!app) return;
    app.removeAttribute("data-nxview");
    window.scrollTo(0, 0);
  }

  function bindHomeTab() {
    document.addEventListener("click", function (ev) {
      var t = ev.target;
      while (t && t !== document.body) {
        var txt = (t.textContent || "").trim();
        if (txt === "الرئيسية") {
          var box = t.closest("nav, .tabbar, .tab-bar, footer");
          if (box) { ev.preventDefault(); showHome(); return; }
        }
        t = t.parentElement;
      }
    }, true);
  }

  function boot() {
    buildHome();
    bindHomeTab();
    tick();
    setInterval(tick, 1200);
  }
  if (document.getElementById("views")) boot();
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
