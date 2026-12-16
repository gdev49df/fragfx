// Свой ползунок на div: не зависит от родного input[type=range], который на части машин рисуется без полоски
(() => {
  window.FXSlider = function (o) {
    const min = +o.min, max = +o.max, step = +o.step || 1;
    const r = document.createElement('div'); r.className = 'rng' + (o.cls ? ' ' + o.cls : '');
    r.tabIndex = 0; r.setAttribute('role', 'slider'); r.setAttribute('aria-valuemin', min); r.setAttribute('aria-valuemax', max);
    const fill = document.createElement('i'), thumb = document.createElement('b'); r.append(fill, thumb);
    let val = min;
    const clamp = x => Math.min(max, Math.max(min, x));
    const snap = x => { const d = (String(step).split('.')[1] || '').length; return +clamp(Math.round((x - min) / step) * step + min).toFixed(d); };
    const paint = () => { const p = max > min ? (val - min) / (max - min) * 100 : 0; r.style.setProperty('--p', String(p)); r.setAttribute('aria-valuenow', val); };
    Object.defineProperty(r, 'value', { get: () => val, set: x => { const n = +x; val = Number.isFinite(n) ? snap(n) : min; paint(); } });
    r.min = min; r.max = max; r.step = step; r.value = o.value;
    const setFrom = e => {
      const b = r.getBoundingClientRect(), pad = 8, w = Math.max(1, b.width - pad * 2);
      const nv = snap(min + (e.clientX - b.left - pad) / w * (max - min));
      if (nv !== val) { val = nv; paint(); r.oninput && r.oninput(); }
    };
    let drag = false;
    r.addEventListener('pointerdown', e => { if (e.button) return; drag = true; r.setPointerCapture(e.pointerId); r.focus(); setFrom(e); e.preventDefault(); });
    r.addEventListener('pointermove', e => { if (drag) setFrom(e); });
    const end = () => { if (drag) { drag = false; r.onchange && r.onchange(); } };
    r.addEventListener('pointerup', end); r.addEventListener('pointercancel', end);
    r.addEventListener('keydown', e => {
      const k = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }[e.key];
      if (e.key === 'Home' || e.key === 'End') { val = e.key === 'Home' ? min : max; paint(); r.oninput && r.oninput(); r.onchange && r.onchange(); e.preventDefault(); return; }
      if (!k) return; e.preventDefault(); const nv = snap(val + k * step); if (nv !== val) { val = nv; paint(); r.oninput && r.oninput(); r.onchange && r.onchange(); }
    });
    r.addEventListener('wheel', e => { e.preventDefault(); const nv = snap(val + (e.deltaY < 0 ? 1 : -1) * step); if (nv !== val) { val = nv; paint(); r.oninput && r.oninput(); r.onchange && r.onchange(); } }, { passive: false });
    return r;
  };
})();
