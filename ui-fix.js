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
  }
  function closeCard() {
    var c = cardEl();
    if (c) c.classList.remove("open");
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

  function boot() {
    buildHome();
    patchAuthFetch();
    wireCard();
    wireGuest();
    tick();
    setInterval(tick, 1200);
  }
  var nTries = 0;
  function lateWire() {
    nTries++;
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
