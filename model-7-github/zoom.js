/* گەورەکردنی وێنە بە پەنجە: دوو پەنجە، دوو جار دەستدان، یان چەرخی ماوس.
   تەنها وێنەکە لەناو چوارچێوەکەی خۆیدا گەورە دەبێت. دوگمەکان و پەڕەکە ناجووڵێن. */
window.ZOOM = (() => {
  const st = document.createElement("style");
  st.textContent = ":where(*){touch-action:pan-x pan-y}.zm{overflow:hidden!important;overflow:clip!important;touch-action:none!important;cursor:move!important}.zmt{animation-play-state:paused!important;will-change:scale,translate}.zh1{position:absolute;z-index:9;left:50%;top:var(--zh,14px);translate:-50% 0;pointer-events:none;background:#120c08cc;color:#fff;font:600 13.5px/1.4 Vazirmatn,system-ui,sans-serif;padding:7px 15px;border-radius:17px;white-space:nowrap;animation:zh1 3.4s ease both}@keyframes zh1{0%,100%{opacity:0}12%,85%{opacity:1}}";
  document.head.append(st);
  /* لاپەڕەکە خۆی بە دوو پەنجە گەورە نابێت */
  addEventListener("gesturestart", e => e.preventDefault(), { passive: false });
  const MAX = 4, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* el = چوارچێوە. get() = وێنەکە. draw(s,x,y) = بۆ canvas */
  return (el, { get, draw, on = () => true } = {}) => {
    let s = 1, x = 0, y = 0, box = null, T = null, tap = null, dbl = null, mute = 0, raf = 0; const P = new Map(), pass = new Set(), api = { last: -1e9, get s() { return s }, reset };
    const ob = new MutationObserver(() => s > 1 && reset());
    function start() { if (s > 1 && box) return true; if (!on()) return false; const f = el.getBoundingClientRect(); if (draw) box = { cx: f.width / 2, cy: f.height / 2, w: f.width, h: f.height, f }; else { T = get(); if (!T) return false; const r = T.getBoundingClientRect(); box = { cx: r.left - f.left + r.width / 2, cy: r.top - f.top + r.height / 2, w: r.width, h: r.height, f }; ob.disconnect(); ob.observe(T, { attributes: true, attributeFilter: ["src"] }) } return true }
    function put() { api.last = performance.now(); s = clamp(s, 1, MAX); if (s < 1.02) { s = 1; x = y = 0 }
      const mx = draw ? box.w * (s - 1) / 2 : Math.max(0, (box.w * s - box.f.width) / 2 + Math.abs(box.cx - box.f.width / 2)), my = draw ? box.h * (s - 1) / 2 : Math.max(0, (box.h * s - box.f.height) / 2 + Math.abs(box.cy - box.f.height / 2)); x = clamp(x, -mx, mx); y = clamp(y, -my, my);
      el.classList.toggle("zm", s > 1); if (draw) return draw(s, x, y); T.classList.toggle("zmt", s > 1); if (s > 1) { T.style.transformOrigin = "50% 50%"; T.style.scale = s; T.style.translate = `${x}px ${y}px` } else T.style.transformOrigin = T.style.scale = T.style.translate = "" }
    function to(n, px, py) { n = clamp(n, 1, MAX); const ax = px - box.f.left - box.cx, ay = py - box.f.top - box.cy; x = ax - (ax - x) * n / s; y = ay - (ay - y) * n / s; s = n; put() }
    function glide(n, px, py) { cancelAnimationFrame(raf); const a = s, t0 = performance.now(), go = t => { const k = Math.min(1, (t - t0) / 240), e = 1 - (1 - k) ** 3; to(a + (n - a) * e, px, py); if (k < 1) raf = requestAnimationFrame(go) }; raf = requestAnimationFrame(go) }
    function reset() { cancelAnimationFrame(raf); if (s === 1) return; s = 1; x = y = 0; put(); api.last = -1e9 }
    const stop = e => { e.stopImmediatePropagation(); if (e.cancelable && e.type !== "pointerdown") e.preventDefault() }, ui = e => e.target.closest?.("button,a,input"), two = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }; let pin = null;
    el.addEventListener("pointerdown", e => { if (e._z || ui(e) || e.button) return; const n = performance.now(), near = tap && n - tap.t < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 34; cancelAnimationFrame(raf);
      P.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: n });
      if (P.size === 2 && start()) { /* پەنجەی یەکەم لە خشاندن دەوەستێنێت */ for (const id of pass) { const c = new PointerEvent("pointercancel", { pointerId: id, bubbles: true }); c._z = 1; el.dispatchEvent(c) } pass.clear(); pin = two(); dbl = tap = null; for (const id of P.keys()) try { el.setPointerCapture(id) } catch {} return stop(e) }
      if (P.size > 2) return stop(e);
      if (near && start()) { dbl = { x: e.clientX, y: e.clientY }; tap = null; return stop(e) }
      if (s > 1) { try { el.setPointerCapture(e.pointerId) } catch {} return stop(e) } pass.add(e.pointerId) }, true);
    el.addEventListener("pointermove", e => { if (e._z) return; const p = P.get(e.pointerId); if (!p) { if (s > 1) stop(e); return } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (pin && P.size === 2) { const q = two(); x += q.x - pin.x; y += q.y - pin.y; to(s * q.d / pin.d, q.x, q.y); pin = q; return stop(e) }
      if (s > 1) { x += dx; y += dy; put(); return stop(e) } if (dbl || !pass.has(e.pointerId)) stop(e) }, true);
    const end = e => { if (e._z) return; const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); const still = Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 9 && performance.now() - p.t < 320 && e.type === "pointerup";
      if (pin) { mute = performance.now() + 350; if (P.size < 2) pin = null; pass.delete(e.pointerId); return stop(e) }
      if (dbl) { const d = dbl; dbl = null; mute = performance.now() + 350; if (still) glide(s > 1 ? 1 : 2.4, d.x, d.y); return stop(e) }
      tap = still ? { t: performance.now(), x: e.clientX, y: e.clientY } : null; if (pass.delete(e.pointerId)) return; mute = performance.now() + 350; stop(e) };
    el.addEventListener("pointerup", end, true); el.addEventListener("pointercancel", end, true);
    el.addEventListener("click", e => { if (!ui(e) && performance.now() < mute) { e.stopImmediatePropagation(); e.preventDefault() } }, true);
    el.addEventListener("dblclick", e => ui(e) || e.preventDefault());
    for (const t of ["touchstart", "touchmove"]) el.addEventListener(t, e => { if (e.cancelable && !ui(e) && (e.touches.length > 1 || s > 1)) e.preventDefault() }, { passive: false });
    el.addEventListener("wheel", e => { if (!on() || (s === 1 && e.deltaY > 0 && !e.ctrlKey)) return; if (!start()) return; e.preventDefault(); e.stopImmediatePropagation(); cancelAnimationFrame(raf); to(s * Math.exp(-clamp(e.deltaY, -60, 60) * (e.ctrlKey ? .012 : .0045)), e.clientX, e.clientY) }, { passive: false, capture: true });
    addEventListener("resize", reset);
    /* یەک جار پێی دەڵێت */
    api.hint = () => { try { if (localStorage.getItem("zm_seen")) return; localStorage.setItem("zm_seen", 1) } catch { return } const h = document.createElement("div"), g = matchMedia("(hover:hover)").matches ? 1 : 0; h.className = "zh1"; h.textContent = { ar: ["كبّر الصورة بإصبعين", "كبّر الصورة بعجلة الماوس"], en: ["Pinch to zoom the picture", "Scroll to zoom the picture"] }[document.documentElement.lang]?.[g] || ["بە دوو پەنجە وێنەکە گەورە بکە", "بە چەرخی ماوس وێنەکە گەورە بکە"][g]; el.append(h); h.onanimationend = () => h.remove() };
    return api
  }
})();
