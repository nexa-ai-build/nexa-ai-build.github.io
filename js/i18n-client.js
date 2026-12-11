/* Client-side translation: the server sends the same dictionary it renders with. */
(function () {
  const LANG = window.__LANG || 'ar';
  if (LANG !== 'en') { window.T = (s) => s; return; }
  const EN = window.__EN || {};
  const keys = Object.keys(EN).sort((a, b) => b.length - a.length);
  if (!keys.length) { window.T = (s) => s; return; }
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RE = new RegExp('(?<![\\u0600-\\u06FF])(' + keys.map(esc).join('|') + ')(?![\\u0600-\\u06FF])', 'g');
  const AR = /[\u0600-\u06FF]/;
  const T = (s) => (typeof s === 'string' ? s.replace(RE, (m) => EN[m] || m) : s);
  window.T = T;
  window.LOCALE = 'en-GB';

  const walk = (node) => {
    if (node.nodeType === 3) {
      if (AR.test(node.nodeValue)) { const v = T(node.nodeValue); if (v !== node.nodeValue) node.nodeValue = v; }
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE') return;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      for (const a of ['placeholder', 'title', 'aria-label']) {
        const v = node.getAttribute && node.getAttribute(a);
        if (v && AR.test(v)) node.setAttribute(a, T(v));
      }
      return;
    }
    for (const a of Array.from(node.attributes || [])) {
      if (a.name === 'class' || a.name === 'href' || a.name === 'src') continue;
      if (AR.test(a.value)) { const v = T(a.value); if (v !== a.value) node.setAttribute(a.name, v); }
    }
    for (const c of Array.from(node.childNodes)) walk(c);
  };

  const start = () => {
    walk(document.body);
    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === 'characterData') { walk(m.target); continue; }
        for (const n of m.addedNodes) walk(n);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
