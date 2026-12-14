/*! NEXA AI — Promo Studio (cinematic clips) — 20s, 1080x1920, canvas + MediaRecorder + WebAudio */
(function (g) {
  'use strict';
  var W = 1080, H = 1920, DUR = 20, FPS = 30;
  var CLIPS = ['nexa_01_gold_particles.mp4', 'nexa_06_server_room.mp4'];
  var PLAN = [{ i: 0, t0: 0, t1: 5 }, { i: 1, t0: 5, t1: 10 }, { i: 0, t0: 10, t1: 15 }, { i: 1, t0: 15, t1: 20 }];
  var AR = '"Segoe UI","Cairo","IBM Plex Sans Arabic",Tahoma,sans-serif';
  var GOLD = '#EFCF7E', GOLD_HI = '#FFE9A8', GOLD_DEEP = '#8A6A1E';
  var V = { videos: [], ready: false, loading: false, failed: false, pct: 0 };
  var st = null, raf = 0;

  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ss(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  function loadClip(name) {
    var url = name;
    function mk(src) {
      return new Promise(function (res) {
        var v = document.createElement('video');
        v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto';
        v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.loop = true;
        var done = false; function fin(x) { if (!done) { done = true; res(x); } }
        v.addEventListener('loadeddata', function () { fin(v); }, { once: true });
        v.addEventListener('error', function () { fin(null); }, { once: true });
        setTimeout(function () { fin(v.readyState >= 2 ? v : null); }, 18000);
        v.src = src; try { v.load(); } catch (e) { fin(null); }
      });
    }
    var c = ('caches' in window) ? caches.open('nexa-clips-v2').then(function (cc) { return cc.match(url); }).then(function (h) { return h ? h.blob() : null; }).catch(function () { return null; }) : Promise.resolve(null);
    return c.then(function (b) {
      if (b) return mk(URL.createObjectURL(b));
      return fetch(url, { cache: 'force-cache' }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); }).then(function (bb) {
        if ('caches' in window) { try { caches.open('nexa-clips-v2').then(function (cc) { cc.put(url, new Response(bb.slice(0), { headers: { 'Content-Type': 'video/mp4' } })); }).catch(function () {}); } catch (e) {} }
        return mk(URL.createObjectURL(bb));
      });
    }).catch(function () { return mk(url); });
  }

  function preload(cb) {
    if (V.ready || V.loading) return; V.loading = true;
    var n = 0;
    CLIPS.forEach(function (name, i) {
      loadClip(name).then(function (v) { if (v) V.videos[i] = v; }).catch(function () {}).then(function () {
        n++; V.pct = Math.round(n / CLIPS.length * 100);
        if (cb) cb(V.pct);
        if (n === CLIPS.length) { V.loading = false; V.ready = V.videos.filter(Boolean).length >= 1; V.failed = !V.ready; if (cb) cb(100); if (st) { draw(17.6); } }
      });
    });
  }

  function drawClips(ctx, t) {
    for (var s = 0; s < PLAN.length; s++) {
      var p = PLAN[s];
      if (t < p.t0 - 0.4 || t > p.t1 + 0.4) continue;
      var v = V.videos[p.i]; if (!v) continue;
      var local = t - p.t0;
      if (v.paused) { try { v.currentTime = 0; v.play().catch(function () {}); } catch (e) {} }
      var pr = clamp(local / (p.t1 - p.t0), 0, 1);
      var zoom = 1.05 + 0.09 * pr;
      var px = (s % 2 ? -1 : 1) * 22 * pr, py = -16 * pr;
      var a = 1;
      if (local < 0.5) a = ss(-0.4, 0.5, local);
      if (t > p.t1 - 0.5) a = Math.min(a, 1 - ss(p.t1 - 0.5, p.t1 + 0.4, t));
      if (a <= 0.002) continue;
      var sw = v.videoWidth || 720, sh = v.videoHeight || 1280;
      var sc = Math.max(W / sw, H / sh) * zoom, dw = sw * sc, dh = sh * sc;
      ctx.save(); ctx.globalAlpha = a;
      try { ctx.drawImage(v, (W - dw) / 2 + px, (H - dh) / 2 + py, dw, dh); } catch (e) {}
      ctx.restore();
    }
    var gr = ctx.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, 'rgba(0,0,0,0.62)'); gr.addColorStop(0.42, 'rgba(0,0,0,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0.80)');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H);
  }

  function txt(ctx, s, x, y, size, weight, col, a) {
    ctx.save(); ctx.globalAlpha = a == null ? 1 : a;
    ctx.font = weight + ' ' + size + 'px ' + AR; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.shadowColor = 'rgba(239,207,126,0.45)'; ctx.shadowBlur = 26;
    ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }

  function drawText(ctx, t) {
    if (t < 5) {
      var a1 = ss(0.4, 1.3, t) * (1 - ss(4.2, 5, t));
      if (a1 > 0.002) { txt(ctx, 'ذكاء يعمل من أجلك', W / 2, H * 0.40, 86, 700, GOLD_HI, a1); txt(ctx, 'أربع طبقات ذكاء في تطبيق واحد', W / 2, H * 0.40 + 84, 40, 500, 'rgba(240,232,212,0.94)', a1); }
    } else if (t < 10) {
      var a2 = ss(5.4, 6.3, t) * (1 - ss(9.2, 10, t));
      if (a2 > 0.002) { txt(ctx, 'سرعة · أمان · خصوصية', W / 2, H * 0.40, 84, 700, GOLD_HI, a2); txt(ctx, 'بياناتك في مكانها، ومفتاحك على السيرفر', W / 2, H * 0.40 + 82, 38, 500, 'rgba(240,232,212,0.94)', a2); }
    } else if (t < 15) {
      var a3 = ss(10.4, 11.3, t) * (1 - ss(14.2, 15, t));
      if (a3 > 0.002) { txt(ctx, 'كل أدواتك في مكان واحد', W / 2, H * 0.40, 82, 700, GOLD_HI, a3); txt(ctx, 'محادثة · وكيل · صور · فيديو · PDF · ترجمة', W / 2, H * 0.40 + 80, 34, 500, 'rgba(240,232,212,0.94)', a3); }
    } else {
      var a4 = ss(15.2, 16.1, t);
      if (a4 > 0.002) {
        txt(ctx, 'NEXA AI', W / 2, H * 0.44, 120, 700, GOLD_HI, a4);
        txt(ctx, 'ذكاؤك... مساعدك... عالمك في مكان واحد', W / 2, H * 0.52, 42, 600, GOLD, a4);
        var a5 = ss(16.2, 17.3, t);
        txt(ctx, 'المستقبل يبدأ من هنا', W / 2, H * 0.585 + (1 - a5) * 24, 46, 500, 'rgba(240,232,212,0.96)', a4 * a5);
      }
    }
  }

  function draw(t) {
    if (!st) return;
    var ctx = st.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#04040A'; ctx.fillRect(0, 0, W, H);
    if (V.ready) { drawClips(ctx, t); drawText(ctx, t); }
    else { var a = 1 - ss(0, 0.6, t); ctx.fillStyle = '#04040A'; ctx.fillRect(0, 0, W, H); txt(ctx, 'NEXA AI', W / 2, H * 0.44, 120, 700, GOLD_HI, a); }
    var g2 = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78);
    g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
  }

  function music(ac, dest) {
    var t0 = ac.currentTime + 0.08, beat = 60 / 92, notes = [146.83, 174.61, 220, 261.63, 196, 164.81];
    var master = ac.createGain(); master.gain.value = 0.5; master.connect(dest);
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; lp.connect(master);
    for (var i = 0; i < 40; i++) {
      var at = t0 + i * beat / 2, f = notes[i % notes.length] * (i % 8 < 4 ? 1 : 2);
      var o = ac.createOscillator(), gg = ac.createGain();
      o.type = i % 4 === 0 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f, at);
      gg.gain.setValueAtTime(0.0001, at); gg.gain.exponentialRampToValueAtTime(0.22, at + 0.02);
      gg.gain.exponentialRampToValueAtTime(0.0001, at + beat * 0.9);
      o.connect(gg); gg.connect(lp); o.start(at); o.stop(at + beat);
    }
    var nb = ac.createBuffer(1, Math.floor(ac.sampleRate * 2), ac.sampleRate), d = nb.getChannelData(0);
    for (var k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * 0.35;
    var src = ac.createBufferSource(); src.buffer = nb; src.loop = true;
    var bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.7;
    var ng = ac.createGain(); ng.gain.value = 0.05;
    src.connect(bp); bp.connect(ng); ng.connect(master); src.start(t0); src.stop(t0 + DUR);
    master.gain.setValueAtTime(0.5, t0 + DUR - 1.2); master.gain.linearRampToValueAtTime(0.0001, t0 + DUR - 0.05);
  }

  function setStatus(s, bad) { if (st && st.statusEl) { st.statusEl.textContent = s; st.statusEl.className = 'nxp-status' + (bad ? ' err' : ''); } }

  function pickMime() {
    var l = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
    for (var i = 0; i < l.length; i++) if (window.MediaRecorder && MediaRecorder.isTypeSupported(l[i])) return l[i];
    return '';
  }

  function record() {
    if (!st || st.rec) return;
    if (!V.ready) { setStatus('المشاهد لسه بتتحمل (' + V.pct + '%) — استنى لحظة وجرب تاني.'); return; }
    if (!window.MediaRecorder) { setStatus('متصفحك مش بيدعم تسجيل الفيديو. جرّب Chrome.', true); return; }
    var mime = pickMime(); if (!mime) { setStatus('متصفحك مش بيدعم تسجيل الفيديو. جرّب Chrome.', true); return; }
    var stream = st.canvas.captureStream(FPS);
    var ac = null;
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      var dest = ac.createMediaStreamDestination();
      music(ac, dest);
      dest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { ac = null; }
    var chunks = [], rec;
    try { rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 9000000, audioBitsPerSecond: 128000 }); }
    catch (e) { setStatus('تعذر بدء التسجيل: ' + e.message, true); return; }
    st.rec = rec; st.recBtn.disabled = true; st.playBtn.disabled = true;
    var started = performance.now();
    rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = function () {
      st.rec = null; st.recBtn.disabled = false; st.playBtn.disabled = false;
      if (ac) { try { ac.close(); } catch (e) {} }
      stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      var blob = new Blob(chunks, { type: mime.split(';')[0] });
      if (!blob.size) { setStatus('التسجيل طلع فاضي — اضغط «سجّل الفيديو» تاني.', true); return; }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = 'NEXA-AI-Promo-20s.webm';
      document.body.appendChild(a); a.click(); a.remove();
      st.last = { size: blob.size, mime: blob.type, url: url };
      var mb = (blob.size / 1048576).toFixed(1);
      setStatus('تم التسجيل: 20 ثانية، 1080×1920، بصوت. الملف نزل على جهازك.');
      if (st.dlEl) { st.dlEl.innerHTML = ''; var l = el('a', 'nxp-btn', 'تنزيل الفيديو (' + mb + ' ميجا)'); l.href = url; l.download = 'NEXA-AI-Promo-20s.webm'; st.dlEl.appendChild(l); }
    };
    rec.start(200);
    function loop() {
      var el2 = (performance.now() - started) / 1000;
      if (el2 >= DUR) { draw(DUR - 0.02); try { rec.stop(); } catch (e) {} return; }
      draw(el2);
      if (st.barEl) st.barEl.style.width = (el2 / DUR * 100).toFixed(1) + '%';
      st.raf = requestAnimationFrame(loop);
    }
    setStatus('جاري التسجيل… 20 ثانية');
    loop();
  }

  function preview() {
    if (!st) return;
    if (st.previewing) { cancelAnimationFrame(st.raf); st.previewing = false; st.playBtn.textContent = 'معاينة'; draw(17.6); return; }
    st.previewing = true; st.playBtn.textContent = 'إيقاف المعاينة';
    var t0 = performance.now();
    (function loop() {
      if (!st || !st.previewing) return;
      var t = ((performance.now() - t0) / 1000) % DUR;
      draw(t); st.raf = requestAnimationFrame(loop);
    })();
  }

  var CSS = '#nxp-root{display:flex;flex-direction:column;gap:10px;font-family:' + AR + ';direction:rtl}'
    + '#nxp-top{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#EFCF7E;font-size:13px}'
    + '#nxp-stage{position:relative;width:100%;border-radius:16px;overflow:hidden;background:#04040A;border:1px solid rgba(239,207,126,.35)}'
    + '#nxp-stage canvas{display:block;width:100%;height:auto}'
    + '#nxp-bar{height:3px;background:rgba(239,207,126,.18)}#nxp-bar i{display:block;height:100%;width:0;background:#EFCF7E}'
    + '.nxp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 14px;border-radius:11px;border:1px solid rgba(239,207,126,.45);background:transparent;color:#EFCF7E;font:inherit;font-weight:700;font-size:14px;cursor:pointer;text-decoration:none}'
    + '.nxp-btn.primary{background:#EFCF7E;color:#0a0803;flex:1}.nxp-btn:disabled{opacity:.55}'
    + '#nxp-actions{display:flex;gap:8px}#nxp-status{font-size:12.5px;color:#bdb6a6;line-height:1.7}#nxp-status.err{color:#ff9c8a}'
    + '#nxp-dl{display:flex;gap:8px}';

  function mount(container) {
    try {
      if (!container || !container.appendChild) throw new Error('عنصر العرض غير موجود.');
      unmount();
      var doc = container.ownerDocument || document;
      if (!doc.getElementById('nxp-style')) { var s = doc.createElement('style'); s.id = 'nxp-style'; s.textContent = CSS; doc.head.appendChild(s); }
      var root = el('div'); root.id = 'nxp-root';
      var top = el('div'); top.id = 'nxp-top';
      top.appendChild(el('b', null, 'NEXA AI — استوديو الإعلان'));
      top.appendChild(el('span', null, '20 ثانية · 1080×1920'));
      var stage = el('div'); stage.id = 'nxp-stage';
      var canvas = doc.createElement('canvas'); canvas.width = W; canvas.height = H; stage.appendChild(canvas);
      var bar = el('div'); bar.id = 'nxp-bar'; var fill = doc.createElement('i'); bar.appendChild(fill);
      var actions = el('div'); actions.id = 'nxp-actions';
      var recBtn = el('button', 'nxp-btn primary', 'سجّل الفيديو (20 ثانية)'); recBtn.type = 'button';
      var playBtn = el('button', 'nxp-btn', 'معاينة'); playBtn.type = 'button';
      actions.appendChild(recBtn); actions.appendChild(playBtn);
      var statusEl = el('div', null, 'بنجهز المشاهد…'); statusEl.id = 'nxp-status';
      var dlEl = el('div'); dlEl.id = 'nxp-dl';
      root.appendChild(top); root.appendChild(stage); root.appendChild(bar); root.appendChild(actions); root.appendChild(statusEl); root.appendChild(dlEl);
      container.appendChild(root);
      st = { root: root, canvas: canvas, ctx: canvas.getContext('2d'), barEl: fill, statusEl: statusEl, dlEl: dlEl, recBtn: recBtn, playBtn: playBtn, rec: null, raf: 0, previewing: false, last: null };
      draw(17.6);
      recBtn.onclick = record; playBtn.onclick = preview;
      preload(function (pct) {
        if (!st) return;
        if (V.ready) setStatus('المشاهد جاهزة — اضغط «سجّل الفيديو» (20 ثانية).');
        else if (pct < 100) setStatus('بنحمّل المشاهد السينمائية… ' + pct + '%');
        else setStatus('تعذر تحميل المشاهد — جرّب تحديث الصفحة.', true);
      });
      return { ok: true };
    } catch (e) { container.textContent = 'تعذر تشغيل الاستوديو: ' + (e && e.message || e); return { ok: false, error: String(e && e.message || e) }; }
  }

  function unmount() {
    if (!st) return;
    if (st.rec) { try { st.rec.stop(); } catch (e) {} }
    cancelAnimationFrame(st.raf);
    if (st.root && st.root.parentNode) st.root.parentNode.removeChild(st.root);
    st = null;
  }

  g.NEXA_PROMO = {
    version: '2.0.0-cinema', duration: DUR, width: W, height: H, fps: FPS,
    mount: mount, unmount: unmount,
    render: function (t) { draw(t); },
    getCanvas: function () { return st ? st.canvas : null; },
    record: record,
    isRecording: function () { return !!(st && st.rec); },
    lastResult: function () { return st ? st.last : null; },
    clips: function () { return { ready: V.ready, pct: V.pct, loaded: V.videos.filter(Boolean).length }; }
  };
})(typeof window !== 'undefined' ? window : this);
