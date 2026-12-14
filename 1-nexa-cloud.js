/* NEXA cloud layer — sign-in, server-side chat, and sync with Supabase.
 * The Gemini key lives only in the Supabase Edge Function; the browser never sees it.
 * Loaded by index.html after app.js. Exposes window.NexaCloud for debugging.
 */
(function () {
  "use strict";

  var CFG = {
    url: "https://qaqntdzuizhsoylynqjv.supabase.co",
    key: "sb_publishable_mjd_4vQafTkQ5NYZ-h-UYQ_WBSXOtht",
    sessionKey: "nexa.cloud.session",
    convMapKey: "nexa.cloud.convs",
  };

  var session = null;
  var listeners = [];

  /* ---------- storage ---------- */
  function readJSON(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  /* ---------- session ---------- */
  function setSession(next) {
    session = next;
    if (next) writeJSON(CFG.sessionKey, next); else { try { localStorage.removeItem(CFG.sessionKey); } catch (e) {} }
    listeners.forEach(function (fn) { try { fn(session); } catch (e) {} });
    renderUI();
  }

  function expiresSoon() {
    if (!session || !session.expires_at) return false;
    return session.expires_at - Date.now() < 60000;
  }

  function refreshSession() {
    if (!session || !session.refresh_token) return Promise.reject(new Error("no_session"));
    return fetch(CFG.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CFG.key },
      body: JSON.stringify({ refresh_token: session.refresh_token }),
    }).then(function (r) {
      if (!r.ok) throw new Error("refresh_failed");
      return r.json();
    }).then(function (data) { setSession(normalize(data)); return session; });
  }

  function normalize(data) {
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + ((data.expires_in || 3600) * 1000),
      user: data.user || (session && session.user) || null,
    };
  }

  function pickSessionFromHash() {
    var hash = location.hash || "";
    if (hash.indexOf("access_token=") === -1) return false;
    var params = {};
    hash.replace(/^#/, "").split("&").forEach(function (pair) {
      var parts = pair.split("=");
      params[decodeURIComponent(parts[0])] = decodeURIComponent((parts[1] || "").replace(/\+/g, " "));
    });
    if (!params.access_token) return false;
    setSession({
      access_token: params.access_token,
      refresh_token: params.refresh_token,
      expires_at: Date.now() + (parseInt(params.expires_in, 10) || 3600) * 1000,
      user: null,
    });
    history.replaceState(null, "", location.pathname + location.search);
    loadUser().then(syncMemory);
    return true;
  }

  function authHeaders() {
    return { apikey: CFG.key, Authorization: "Bearer " + (session ? session.access_token : CFG.key), "Content-Type": "application/json" };
  }

  function api(path, options) {
    options = options || {};
    return ensureFresh().then(function () {
      var headers = authHeaders();
      if (options.headers) for (var k in options.headers) headers[k] = options.headers[k];
      return fetch(CFG.url + path, {
        method: options.method || "GET",
        headers: headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
      });
    }).then(function (res) {
      return res.text().then(function (text) {
        var data = null;
        try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
        if (!res.ok) {
          var err = new Error((data && (data.message || data.error_description || data.error || data.hint)) || ("http_" + res.status));
          err.status = res.status; err.data = data; throw err;
        }
        return data;
      });
    });
  }

  function ensureFresh() {
    if (!session) return Promise.reject(new Error("not_signed_in"));
    if (!expiresSoon()) return Promise.resolve(session);
    return refreshSession().catch(function () { setSession(null); throw new Error("not_signed_in"); });
  }

  function loadUser() {
    if (!session) return Promise.resolve(null);
    return fetch(CFG.url + "/auth/v1/user", { headers: authHeaders() })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (user) { if (user && session) { session.user = user; writeJSON(CFG.sessionKey, session); } return user; })
      .catch(function () { return null; });
  }

  /* ---------- auth actions ---------- */
  function signInPassword(email, password) {
    return fetch(CFG.url + "/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CFG.key },
      body: JSON.stringify({ email: email, password: password }),
    }).then(function (r) {
      return r.json().then(function (data) {
        if (!r.ok) throw new Error(data.error_description || data.msg || data.error || "sign_in_failed");
        setSession(normalize(data));
        return loadUser().then(syncMemory);
      });
    });
  }

  function signUpPassword(email, password) {
    return fetch(CFG.url + "/auth/v1/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CFG.key },
      body: JSON.stringify({ email: email, password: password }),
    }).then(function (r) {
      return r.json().then(function (data) {
        if (!r.ok) throw new Error(data.msg || data.error_description || data.error || "sign_up_failed");
        if (data.access_token) { setSession(normalize(data)); return { signedIn: true }; }
        return { signedIn: false, message: "اتعمل الحساب. افتح اللينك اللي وصلك على الإيميل عشان تفعّله." };
      });
    });
  }

  function sendMagicLink(email) {
    return fetch(CFG.url + "/auth/v1/otp", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: CFG.key },
      body: JSON.stringify({ email: email, create_user: true, gotrue_meta_security: {} }),
    }).then(function (r) {
      if (!r.ok) return r.json().then(function (d) { throw new Error(d.msg || d.error_description || d.error || "magic_link_failed"); });
      return { sent: true };
    });
  }

  function signOut() { setSession(null); }

  /* ---------- Gemini proxy ---------- */
  function isSignedIn() { return !!session; }

  function cloudModels(signal) {
    return ensureFresh().then(function () {
      return fetch(CFG.url + "/functions/v1/chat", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ method: "models" }),
        signal: signal,
      });
    });
  }

  function cloudGenerate(method, model, init) {
    var payload = {};
    try { payload = JSON.parse(init && init.body ? init.body : "{}"); } catch (e) { payload = {}; }
    var body = {
      method: method,
      model: model,
      contents: payload.contents,
      systemInstruction: payload.systemInstruction,
      tools: payload.tools,
      generationConfig: payload.generationConfig,
      safetySettings: payload.safetySettings,
    };
    return ensureFresh().then(function () {
      return fetch(CFG.url + "/functions/v1/chat", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(body),
        signal: init && init.signal,
      });
    }).then(function (res) {
      if (method !== "streamGenerateContent" || !res.body || !res.body.tee) {
        if (res.ok) syncFromContents(payload.contents, null);
        return res;
      }
      var parts = res.body.tee();
      var reply = "";
      var reader = parts[1].getReader();
      var decoder = new TextDecoder();
      var buffer = "";
      (function pump() {
        reader.read().then(function (chunk) {
          if (chunk.done) { syncFromContents(payload.contents, reply); return; }
          buffer += decoder.decode(chunk.value, { stream: true });
          var cut;
          while ((cut = buffer.indexOf("\n\n")) >= 0) {
            reply += textFromSSE(buffer.slice(0, cut));
            buffer = buffer.slice(cut + 2);
          }
          pump();
        }).catch(function () {});
      })();
      return new Response(parts[0], { status: res.status, statusText: res.statusText, headers: res.headers });
    });
  }

  function textFromSSE(block) {
    var out = "";
    block.split("\n").forEach(function (line) {
      line = line.trim();
      if (line.indexOf("data:") !== 0) return;
      var data = line.slice(5).trim();
      if (!data || data === "[DONE]") return;
      try {
        var obj = JSON.parse(data);
        var cand = (obj.candidates || [])[0];
        var parts = (cand && cand.content && cand.content.parts) || [];
        parts.forEach(function (p) { if (p.text && !p.thought) out += p.text; });
      } catch (e) {}
    });
    return out;
  }

  function installFetchShim() {
    if (window.__nexaCloudShim) return;
    window.__nexaCloudShim = true;
    var original = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        var url = typeof input === "string" ? input : (input && input.url) || "";
        if (url.indexOf("generativelanguage.googleapis.com") !== -1 && isSignedIn()) {
          var isList = /\/models(\?|$)/.test(url) && !(init && init.method && init.method !== "GET");
          if (isList) return cloudModels(init && init.signal);
          var match = url.match(/models\/([^:/?]+):(streamGenerateContent|generateContent)/);
          if (match) return cloudGenerate(match[2], match[1], init);
        }
      } catch (e) {}
      return original(input, init);
    };
  }

  /* ---------- sync ---------- */
  var convMap = readJSON(CFG.convMapKey, {});
  var syncedCounts = {};

  function saveConvMap() { writeJSON(CFG.convMapKey, convMap); }

  function convTitle(contents) {
    var first = (contents || []).filter(function (c) { return c.role === "user"; })[0];
    var text = first && first.parts ? first.parts.map(function (p) { return p.text || ""; }).join("") : "";
    return text.replace(/\s+/g, " ").trim().slice(0, 60) || "محادثة";
  }

  function rowsFromContents(contents, reply) {
    var rows = [];
    (contents || []).forEach(function (c) {
      var text = (c.parts || []).map(function (p) { return p.text || ""; }).join("").trim();
      if (!text) return;
      rows.push({ role: c.role === "model" ? "assistant" : "user", content: text });
    });
    if (reply) rows.push({ role: "assistant", content: reply });
    return rows;
  }

  function syncFromContents(contents, reply) {
    if (!session || !contents || !contents.length) return;
    var title = convTitle(contents);
    var rows = rowsFromContents(contents, reply);
    if (!rows.length) return;
    var existing = convMap[title];
    var convId = existing && existing.id;
    var start = existing ? existing.count || 0 : 0;
    var chain = Promise.resolve(convId);
    if (!convId) {
      chain = api("/rest/v1/conversations", { method: "POST", headers: { Prefer: "return=representation" }, body: { title: title } })
        .then(function (created) {
          var row = (created && created[0]) || created;
          convMap[title] = { id: row.id, count: 0 };
          saveConvMap();
          return row.id;
        });
    }
    chain.then(function (id) {
      if (!id) return;
      var fresh = rows.slice(start);
      if (!fresh.length) return;
      var payload = fresh.map(function (r) { return { conversation_id: id, role: r.role, content: r.content }; });
      return api("/rest/v1/messages", { method: "POST", body: payload }).then(function () {
        convMap[title] = { id: id, count: rows.length };
        saveConvMap();
        markSynced(rows.length);
      });
    }).catch(function () {});
  }

  function markSynced() { /* reserved for UI badge */ }

  var memorySynced = null;
  function syncMemory() {
    if (!session) return Promise.resolve();
    var items = readJSON("nexa.memory", []);
    if (!Array.isArray(items) || !items.length) return Promise.resolve();
    var texts = items.map(function (item) { return typeof item === "string" ? item : (item && (item.text || item.content)) || ""; })
      .map(function (t) { return String(t).trim(); })
      .filter(Boolean);
    if (!texts.length) return Promise.resolve();
    if (!memorySynced) memorySynced = {};
    var fresh = texts.filter(function (t) { return !memorySynced[t]; });
    if (!fresh.length) return Promise.resolve();
    return api("/rest/v1/memories", { method: "POST", body: fresh.map(function (t) { return { content: t, kind: "note" }; }) })
      .then(function () { fresh.forEach(function (t) { memorySynced[t] = true; }); })
      .catch(function () {});
  }

  function hookMemoryWrites() {
    var original = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
      var result = original(key, value);
      if (key === "nexa.memory" && session) setTimeout(syncMemory, 400);
      return result;
    };
  }

  /* ---------- UI ---------- */
  var ui = {};
  var styles = ""
    + "#nxc{position:fixed;top:14px;left:14px;z-index:99999;font-family:'Cairo',system-ui,sans-serif;direction:rtl}"
    + "#nxc *{box-sizing:border-box}"
    + "#nxc-toggle{display:flex;align-items:center;gap:8px;background:linear-gradient(160deg,#12100b,#050505);border:1px solid rgba(239,207,126,.45);color:#EFCF7E;padding:8px 14px;border-radius:999px;font-size:13px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.45)}"
    + "#nxc-toggle .dot{width:8px;height:8px;border-radius:50%;background:#8a8a8a}"
    + "#nxc-toggle.on .dot{background:#4ade80;box-shadow:0 0 8px #4ade80}"
    + "#nxc-card{display:none;margin-top:8px;width:290px;background:linear-gradient(165deg,#0b0a07,#030303);border:1px solid rgba(239,207,126,.35);border-radius:14px;padding:14px;box-shadow:0 18px 48px rgba(0,0,0,.6);color:#F8F1E3}"
    + "#nxc-card.open{display:block}"
    + "#nxc-card h4{margin:0 0 4px;font-size:15px;color:#EFCF7E;font-weight:700}"
    + "#nxc-card p{margin:0 0 10px;font-size:12px;line-height:1.6;color:#bdb6a6}"
    + "#nxc-card input{width:100%;margin-bottom:8px;padding:9px 11px;border-radius:9px;border:1px solid rgba(239,207,126,.25);background:#0a0906;color:#F8F1E3;font-size:13px;font-family:inherit}"
    + "#nxc-card input:focus{outline:none;border-color:#EFCF7E}"
    + "#nxc-actions{display:flex;gap:8px;margin-top:2px}"
    + "#nxc-card button{flex:1;padding:9px 10px;border-radius:9px;border:1px solid rgba(239,207,126,.4);background:#EFCF7E;color:#0a0803;font-weight:700;font-size:13px;cursor:pointer;font-family:inherit}"
    + "#nxc-card button.ghost{background:transparent;color:#EFCF7E}"
    + "#nxc-card button:disabled{opacity:.6;cursor:default}"
    + "#nxc-msg{margin-top:9px;font-size:12px;line-height:1.6;color:#d9cfae;min-height:16px}"
    + "#nxc-msg.err{color:#f87171}"
    + "#nxc-who{font-size:12px;color:#bdb6a6;margin-bottom:10px;word-break:break-all}";

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (text) node.textContent = text;
    return node;
  }

  function buildUI() {
    var style = el("style");
    style.textContent = styles;
    document.head.appendChild(style);

    var root = el("div", { id: "nxc" });
    var toggle = el("button", { id: "nxc-toggle", type: "button" });
    toggle.appendChild(el("span", { "class": "dot" }));
    toggle.appendChild(el("span", { id: "nxc-label" }, "الدخول السحابي"));

    var card = el("div", { id: "nxc-card" });
    card.innerHTML = ""
      + '<h4>الدخول السحابي</h4>'
      + '<p>سجّل دخولك عشان المحادثة تشتغل من سيرفر نيكسا (من غير مفتاح في المتصفح) ومحادثاتك تتزامن.</p>'
      + '<div id="nxc-who"></div>'
      + '<div id="nxc-fields">'
      + '  <input id="nxc-email" type="email" placeholder="الإيميل" autocomplete="username" />'
      + '  <input id="nxc-pass" type="password" placeholder="الباسورد" autocomplete="current-password" />'
      + '</div>'
      + '<div id="nxc-actions">'
      + '  <button id="nxc-in" type="button">دخول</button>'
      + '  <button id="nxc-up" class="ghost" type="button">حساب جديد</button>'
      + '</div>'
      + '<div id="nxc-actions2" style="display:flex;gap:8px;margin-top:8px">'
      + '  <button id="nxc-link" class="ghost" type="button">لينك على الإيميل</button>'
      + '  <button id="nxc-out" class="ghost" type="button" style="display:none">خروج</button>'
      + '</div>'
      + '<div id="nxc-msg"></div>';

    root.appendChild(toggle);
    root.appendChild(card);
    document.body.appendChild(root);

    ui = {
      root: root, toggle: toggle, card: card,
      label: card.parentNode.querySelector("#nxc-label"),
      who: card.querySelector("#nxc-who"),
      fields: card.querySelector("#nxc-fields"),
      email: card.querySelector("#nxc-email"),
      pass: card.querySelector("#nxc-pass"),
      inBtn: card.querySelector("#nxc-in"),
      upBtn: card.querySelector("#nxc-up"),
      linkBtn: card.querySelector("#nxc-link"),
      outBtn: card.querySelector("#nxc-out"),
      msg: card.querySelector("#nxc-msg"),
    };

    toggle.addEventListener("click", function () { card.classList.toggle("open"); });
    ui.inBtn.addEventListener("click", function () { authAction("in"); });
    ui.upBtn.addEventListener("click", function () { authAction("up"); });
    ui.linkBtn.addEventListener("click", function () { authAction("link"); });
    ui.outBtn.addEventListener("click", function () {
      signOut();
      say("خرجت. المحادثة هتحتاج تسجيل دخول تاني.", false);
    });
    renderUI();
  }

  function say(text, isError) {
    if (!ui.msg) return;
    ui.msg.textContent = text || "";
    ui.msg.className = isError ? "err" : "";
  }

  function busy(flag) {
    [ui.inBtn, ui.upBtn, ui.linkBtn].forEach(function (b) { if (b) b.disabled = !!flag; });
  }

  function authAction(kind) {
    var email = (ui.email.value || "").trim();
    var pass = ui.pass.value || "";
    if (!email || email.indexOf("@") === -1) { say("اكتب إيميل صحيح.", true); return; }
    if (kind !== "link" && pass.length < 6) { say("الباسورد لازم 6 حروف على الأقل.", true); return; }
    busy(true);
    say("جاري التنفيذ...", false);
    var run = kind === "in" ? signInPassword(email, pass)
      : kind === "up" ? signUpPassword(email, pass)
      : sendMagicLink(email);
    run.then(function (result) {
      busy(false);
      if (kind === "link") { say("بعتنالك لينك على الإيميل. افتحه وهترجع هنا مسجل دخول.", false); return; }
      if (result && result.signedIn === false) { say(result.message || "اتعمل الحساب. راجع الإيميل.", false); return; }
      say("تم الدخول.", false);
      ui.pass.value = "";
      ui.card.classList.remove("open");
    }).catch(function (err) {
      busy(false);
      say(friendlyError(err), true);
    });
  }

  function friendlyError(err) {
    var m = (err && err.message) || "حصل خطأ";
    if (/invalid.*grant|Invalid login credentials/i.test(m)) return "الإيميل أو الباسورد غلط.";
    if (/already registered/i.test(m)) return "الإيميل ده معمول له حساب بالفعل — استخدم دخول.";
    if (/rate limit|too many/i.test(m)) return "محاولات كتير. استنى شوية وجرب تاني.";
    return m;
  }

  function renderUI() {
    if (!ui.toggle) return;
    var signed = isSignedIn();
    ui.toggle.classList.toggle("on", signed);
    ui.label.textContent = signed ? "متصل بالسحابة" : "الدخول السحابي";
    ui.fields.style.display = signed ? "none" : "block";
    ui.inBtn.style.display = signed ? "none" : "block";
    ui.upBtn.style.display = signed ? "none" : "block";
    ui.linkBtn.style.display = signed ? "none" : "block";
    ui.outBtn.style.display = signed ? "block" : "none";
    ui.who.textContent = signed
      ? "متصل: " + ((session.user && session.user.email) || "مستخدم")
      : "";
  }

  /* ---------- boot ---------- */
  function boot() {
    buildUI();
    hookMemoryWrites();
    installFetchShim();
    var saved = readJSON(CFG.sessionKey, null);
    if (saved && saved.access_token) {
      session = saved;
      renderUI();
      loadUser().then(syncMemory);
    } else if (pickSessionFromHash()) {
      /* signed in from a magic link */
    } else {
      session = null;
      renderUI();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.NexaCloud = {
    get session() { return session; },
    get user() { return session ? session.user : null; },
    onChange: function (fn) { listeners.push(fn); },
    signIn: signInPassword,
    signUp: signUpPassword,
    magicLink: sendMagicLink,
    signOut: signOut,
    api: api,
    config: CFG,
  };
})();
