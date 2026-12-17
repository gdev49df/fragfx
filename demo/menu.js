// Меню FragFX. Разработано gDev.
let S = null;
let cat = 'visuals';
let mode = 'cat'; // cat | fav | search
let query = '';
let STATS = null;
const status = { discord: { ok: false, text: '—' }, obs: { ok: false, text: '—' } };
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const txt = (tag, cls, t) => { const e = el(tag, cls); e.textContent = t; return e; };

// ---------------- Иконки ----------------
const I = {
  sparkles: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.3 6.3 2.1 2.1M15.6 15.6l2.1 2.1M6.3 17.7l2.1-2.1M15.6 8.4l2.1-2.1"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M9 20V9"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0Z"/><path d="M12 17v4"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  half: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/>',
  key: '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7 14h10"/>',
  star: '<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8Z"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  play: '<path d="M7 5v14l11-7Z"/>',
  x: '<path d="m7 7 10 10M17 7 7 17"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>',
  skull: '<path d="M12 3a8 8 0 0 0-5 14.2V20h10v-2.8A8 8 0 0 0 12 3Z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10 20v-2M14 20v-2"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  bomb: '<circle cx="11" cy="14" r="7"/><path d="m16 9 2-2M18 3v2M21 6h-2"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="M14.5 9.5c-.5-1-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.1-.5-2.6-1.5M12 6.5V8M12 16v1.5"/>',
  flash: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  gun: '<path d="M3 9h15l3-2v4h-6l-1 2h-3l-1 5H6l1-5H3Z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
  history: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6"/><path d="M4 4v4.6h4.6M12 8v4l3 2"/>',
  discord: '<path d="M8 7.5a14 14 0 0 1 8 0M7 16.5a14 14 0 0 0 10 0"/><path d="M7.5 7.5 6 6c-2 1.5-3.5 5-3.5 9.5 1.6 1.8 3.6 2.6 5 2.8l1-2M16.5 7.5 18 6c2 1.5 3.5 5 3.5 9.5-1.6 1.8-3.6 2.6-5 2.8l-1-2"/><circle cx="9.5" cy="12.5" r="1.2"/><circle cx="14.5" cy="12.5" r="1.2"/>',
  rec: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10 5-3v10l-5-3"/><circle cx="9.5" cy="12" r="2"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.7-1 1.2-2-.6-1.2.1-2.5 1.5-2.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  pipette: '<path d="m14 6 4 4M16 4a2.1 2.1 0 0 1 3 3l-2 2-3-3ZM13 7 5 15l-1 4 4-1 8-8"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'
};
const ico = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24">${I[n] || I.half}</svg>`;

// ---------------- Клавиши ----------------
const KEY_OK = new Set([
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(c => 'Key' + c),
  ...Array.from({ length: 10 }, (_, i) => 'Digit' + i), ...Array.from({ length: 10 }, (_, i) => 'Numpad' + i),
  ...Array.from({ length: 24 }, (_, i) => 'F' + (i + 1)),
  'ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'Insert', 'Delete', 'Home', 'End', 'PageUp', 'PageDown',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Backquote', 'Minus', 'Equal', 'BracketLeft', 'BracketRight', 'Backslash', 'Semicolon', 'Quote',
  'Comma', 'Period', 'Slash', 'NumpadAdd', 'NumpadSubtract', 'NumpadMultiply', 'NumpadDivide', 'ScrollLock', 'Pause', 'CapsLock', 'Tab'
]);
function keyName(code) {
  if (!code) return 'None';
  const map = { ShiftRight: 'RShift', ShiftLeft: 'LShift', ControlLeft: 'LCtrl', ControlRight: 'RCtrl', AltLeft: 'LAlt', AltRight: 'RAlt', Insert: 'Ins', Delete: 'Del',
    PageUp: 'PgUp', PageDown: 'PgDn', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Backquote: '~', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']',
    Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', NumpadAdd: 'Num+', NumpadSubtract: 'Num-', NumpadMultiply: 'Num*', NumpadDivide: 'Num/',
    ScrollLock: 'ScrLk', CapsLock: 'Caps' };
  if (map[code]) return map[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num' + code.slice(6);
  return code;
}
let bindCancel = null;
function bindChip(get, set, title = 'Назначить клавишу. Esc — отмена, Backspace — сбросить') {
  const b = el('button', 'bind'); b.title = title;
  const render = () => { b.innerHTML = ico('key') + `<span>${keyName(get())}</span>`; b.classList.toggle('set', !!get()); };
  render();
  b.onclick = e => {
    e.stopPropagation();
    if (bindCancel) bindCancel();
    b.classList.add('wait'); b.innerHTML = ico('key') + '<span>…</span>';
    window.fx.binding(true);
    const onKey = ev => {
      ev.preventDefault(); ev.stopPropagation();
      if (ev.code === 'Escape') return done();
      if (ev.code === 'Backspace') { set(''); return done(); }
      if (KEY_OK.has(ev.code)) { set(ev.code); done(); }
    };
    const onClick = () => done();
    function done() {
      removeEventListener('keydown', onKey, true); removeEventListener('mousedown', onClick, true);
      b.classList.remove('wait'); render(); window.fx.binding(false); bindCancel = null; updateHint();
    }
    bindCancel = done;
    addEventListener('keydown', onKey, true);
    setTimeout(() => addEventListener('mousedown', onClick, true), 0);
  };
  return b;
}

let saveT = null;
function save() { clearTimeout(saveT); saveT = setTimeout(() => window.fx.setSettings(S), 140); }

// ---------------- Цвет: палитра по нажатию ----------------
const isHex = v => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v || '');
const fullHex = v => v.length === 4 ? '#' + v.slice(1).split('').map(c => c + c).join('') : v;
function hexToHsv(hex) {
  hex = fullHex(hex);
  const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) { if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
  return { h, s: max ? d / max : 0, v: max };
}
function hsvToHex(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
  let r, g, b;
  if (h < 60) [r, g, b] = [c, x, 0]; else if (h < 120) [r, g, b] = [x, c, 0]; else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c]; else if (h < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
  const t = n => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  return ('#' + t(r) + t(g) + t(b)).toUpperCase();
}
const QUICK = ['#FF3B3B', '#FF9A3B', '#FFD23B', '#3BFFA0', '#3BD8FF', '#3B8BFF', '#7B83FF', '#B86BFF', '#FF3BD2', '#FFFFFF'];
let pop = null, popCleanup = null;
function closePop() { if (popCleanup) { popCleanup(); popCleanup = null; } if (pop) { pop.remove(); pop = null; } }

function openColorPop(anchor, value, apply) {
  closePop();
  let { h, s, v } = hexToHsv(isHex(value) ? value : '#FFFFFF');
  const p = el('div', 'cpop'); pop = p; p._anchor = anchor;
  const sv = el('div', 'sv'), knob = el('div', 'knob'); sv.append(knob);
  const hue = window.FXSlider({ min: 0, max: 360, step: 1, value: h, cls: 'hue' });
  const prev = el('div', 'prev'), hex = el('input', 'hexin'); hex.maxLength = 7; hex.spellcheck = false;
  const row = el('div', 'rowx'); row.append(prev, hex);
  let eyeBusy = false;
  const paint = (skipHex = false) => {
    const hx = hsvToHex(h, s, v);
    sv.style.backgroundColor = `hsl(${h} 100% 50%)`;
    knob.style.left = (s * 100) + '%'; knob.style.top = ((1 - v) * 100) + '%';
    hue.value = h; prev.style.background = hx;
    if (!skipHex) { hex.value = hx; hex.classList.remove('bad'); }
    apply(hx);
  };
  const setHex = hx => { ({ h, s, v } = hexToHsv(hx)); paint(); };
  if (window.EyeDropper) {
    const eye = el('button', 'eye', ico('pipette')); eye.title = 'Пипетка: взять цвет с экрана';
    eye.onclick = async () => { eyeBusy = true; try { const r = await new EyeDropper().open(); setHex(r.sRGBHex.toUpperCase()); } catch {} eyeBusy = false; };
    row.append(eye);
  }
  const quick = el('div', 'quick');
  for (const c of QUICK) { const b = el('b'); b.style.background = c; b.title = c; b.onclick = () => setHex(c); quick.append(b); }
  p.append(sv, hue, row, quick);
  document.body.append(p);

  const move = e => { const r = sv.getBoundingClientRect(); s = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); v = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); paint(); };
  sv.onpointerdown = e => { sv.setPointerCapture(e.pointerId); move(e); sv.onpointermove = move; };
  sv.onpointerup = () => { sv.onpointermove = null; };
  hue.oninput = () => { h = +hue.value; paint(); };
  hex.oninput = () => { let t = hex.value.trim(); if (!t.startsWith('#')) t = '#' + t; if (isHex(t)) { hex.classList.remove('bad'); ({ h, s, v } = hexToHsv(t)); paint(true); } else hex.classList.add('bad'); };
  paint();

  const r = anchor.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight;
  let y = r.bottom + 6; if (y + ph > innerHeight - 10) y = Math.max(10, r.top - ph - 6);
  p.style.left = Math.min(innerWidth - pw - 10, Math.max(10, r.left)) + 'px'; p.style.top = y + 'px';
  anchor.classList.add('open');

  const onDown = e => { if (eyeBusy) return; if (!p.contains(e.target) && !anchor.contains(e.target)) closePop(); };
  const onKey = e => { if (e.code === 'Escape') { e.stopPropagation(); closePop(); } };
  const view = $('#view');
  document.addEventListener('mousedown', onDown, true); addEventListener('keydown', onKey, true); view.addEventListener('scroll', closePop);
  popCleanup = () => { document.removeEventListener('mousedown', onDown, true); removeEventListener('keydown', onKey, true); view.removeEventListener('scroll', closePop); anchor.classList.remove('open'); };
}

function colorCtl(value, onChange, { mini = false } = {}) {
  const chip = el('button', 'cchip' + (mini ? ' mini' : ''));
  const sw = el('i'), lab = el('span');
  chip.append(sw, lab);
  const show = v => { sw.style.background = v; lab.textContent = v; chip.title = (mini ? v + ' • ' : '') + 'Выбрать цвет'; };
  show((value || '#FFFFFF').toUpperCase());
  chip.onclick = e => {
    e.stopPropagation();
    if (pop && pop._anchor === chip) return closePop();
    openColorPop(chip, lab.textContent, hx => { show(hx); onChange(hx); });
  };
  return chip;
}

// ---------------- Поля ----------------
let openMenu = null;
function closeMenu() { if (openMenu) { openMenu.menu.remove(); openMenu.wrap.classList.remove('open'); openMenu = null; } }
function selectCtl(options, value, onChange) {
  const wrap = el('div', 'sel'), btn = el('button');
  let cur = options.find(o => String(o[0]) === String(value)) || options[0];
  btn.innerHTML = `<span class="val"></span><span class="ch">${ico('chev')}</span>`;
  const val = btn.querySelector('.val'); val.textContent = cur ? cur[1] : '';
  btn.onclick = e => {
    e.stopPropagation();
    if (openMenu && openMenu.wrap === wrap) return closeMenu();
    closeMenu(); closePop();
    const m = el('div', 'menu float');
    for (const [v, l] of options) {
      const it = txt('div', cur && String(v) === String(cur[0]) ? 'cur' : '', l);
      it.onclick = ev => { ev.stopPropagation(); cur = [v, l]; val.textContent = l; closeMenu(); onChange(v); };
      m.append(it);
    }
    document.body.append(m);
    const r = btn.getBoundingClientRect(), mh = Math.min(m.scrollHeight, 250);
    const below = innerHeight - r.bottom - 10, above = r.top - 10;
    const up = below < mh && above > below;
    m.style.width = Math.max(r.width, 150) + 'px'; m.style.maxHeight = Math.max(120, Math.min(250, up ? above : below)) + 'px';
    m.style.left = Math.min(innerWidth - m.offsetWidth - 10, r.left) + 'px';
    m.style.top = up ? Math.max(10, r.top - m.offsetHeight - 4) + 'px' : (r.bottom + 4) + 'px';
    wrap.classList.add('open'); openMenu = { wrap, menu: m };
  };
  wrap.append(btn);
  return wrap;
}
document.addEventListener('mousedown', e => { if (openMenu && !openMenu.menu.contains(e.target) && !openMenu.wrap.contains(e.target)) closeMenu(); }, true);
addEventListener('keydown', e => { if (e.code === 'Escape' && openMenu) { e.stopPropagation(); closeMenu(); } }, true);
addEventListener('blur', closeMenu); document.addEventListener('DOMContentLoaded', () => document.getElementById('view').addEventListener('scroll', closeMenu));

function sliderInput(f, value, onChange, valueEl) {
  const r = window.FXSlider({ min: f.min, max: f.max, step: f.step, value });
  const upd = () => { valueEl.textContent = f.fmt ? f.fmt(+r.value) : r.value; };
  r.oninput = () => { upd(); onChange(parseFloat(r.value)); };
  upd();
  return r;
}
function fileCtl(value, onChange, picker) {
  const w = el('div', 'file'), b = el('button', 'btn'), clr = el('button', 'x', ico('x')); clr.title = 'Убрать';
  const render = v => {
    b.innerHTML = ico('music'); const s = el('span'); s.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px';
    s.textContent = v ? v.split(/[\\/]/).pop() : 'Выбрать файл'; b.append(s); b.title = v || ''; clr.style.display = v ? '' : 'none';
  };
  b.onclick = async () => { const f = await (picker || window.fx.pickSound)(); if (f) { onChange(f); render(f); } };
  clr.onclick = () => { onChange(''); render(''); };
  render(value); w.append(b, clr);
  return w;
}
function textInput(f, value, onChange) {
  const i = el('input', 'txt'); i.type = f.password ? 'password' : 'text'; i.value = value ?? ''; i.placeholder = f.placeholder || ''; i.spellcheck = false;
  i.oninput = () => onChange(f.number ? (parseInt(i.value, 10) || 0) : i.value.trim());
  return i;
}
function row(label, desc, ctl, cls = '') {
  const f = el('div', 'field ' + cls), tx = el('div', 'tx');
  tx.append(txt('div', 'lab', label)); if (desc) { tx.append(document.createTextNode(' '), txt('div', 'desc', desc)); }
  f.append(tx); if (ctl) f.append(ctl);
  return f;
}

function renderField(f, obj, rerender) {
  const val = obj[f.key];
  const set = v => { obj[f.key] = v; if (f.live) f.live(); save(); if (f.rerender) rerender(); };
  switch (f.t) {
    case 'select': return row(f.label, f.desc, selectCtl(f.options, val, set));
    case 'color': return row(f.label, f.desc, colorCtl(val, set));
    case 'file': return row(f.label, f.desc, fileCtl(val, set));
    case 'text': return (() => { const r = row(f.label, f.desc); r.append(textInput(f, val, set)); return r; })();
    case 'check': {
      const c = el('button', 'chk' + (val ? ' on' : ''), ico('check'));
      const r = row(f.label, f.desc, c, 'click');
      r.onclick = () => { c.classList.toggle('on'); set(c.classList.contains('on')); };
      return r;
    }
    case 'slider': {
      const r = el('div', 'field stack'), top = el('div', 'top2'), v = el('span', 'v');
      top.append(txt('div', 'lab', f.label), v); r.append(top);
      if (f.desc) r.append(txt('div', 'desc', f.desc));
      r.append(sliderInput(f, val, set, v));
      return r;
    }
    case 'note': { const n = el('div', f.cls || 'note'); n.innerHTML = f.html; n.querySelectorAll('[data-ext]').forEach(a => a.onclick = () => window.fx.openExternal(a.dataset.ext)); return n; }
  }
  return el('div');
}

// ---------------- Модули ----------------
const pct = v => Math.round(v * 100) + '%';
const SOUND = [['synth', 'Встроенный'], ['custom', 'Свои файлы'], ['off', 'Выключен']];
const KILL_STYLES = [['marker', 'Маркер попадания'], ['edges', 'Виньетка по краям'], ['ring', 'Кольцо'], ['flash', 'Засветка экрана']];
const WEAPONS = {
  weapon_awp: 'AWP', weapon_ssg08: 'SSG 08', weapon_scar20: 'SCAR-20', weapon_g3sg1: 'G3SG1', weapon_ak47: 'AK-47', weapon_m4a1: 'M4A4', weapon_m4a1_silencer: 'M4A1-S',
  weapon_famas: 'FAMAS', weapon_galilar: 'Galil AR', weapon_aug: 'AUG', weapon_sg556: 'SG 553', weapon_mp9: 'MP9', weapon_mac10: 'MAC-10', weapon_mp7: 'MP7',
  weapon_mp5sd: 'MP5-SD', weapon_ump45: 'UMP-45', weapon_p90: 'P90', weapon_bizon: 'PP-Bizon', weapon_nova: 'Nova', weapon_xm1014: 'XM1014', weapon_sawedoff: 'Sawed-Off',
  weapon_mag7: 'MAG-7', weapon_m249: 'M249', weapon_negev: 'Negev', weapon_glock: 'Glock-18', weapon_hkp2000: 'P2000', weapon_usp_silencer: 'USP-S', weapon_p250: 'P250',
  weapon_elite: 'Dual Berettas', weapon_fiveseven: 'Five-SeveN', weapon_tec9: 'Tec-9', weapon_cz75a: 'CZ75-Auto', weapon_deagle: 'Desert Eagle', weapon_revolver: 'R8 Revolver',
  weapon_taser: 'Zeus x27', weapon_hegrenade: 'HE-граната', weapon_molotov: 'Молотов', weapon_incgrenade: 'Зажигательная'
};
const WEAPON_CLASSES = [['sniper', 'Снайперские', 'AWP, SSG 08, SCAR-20, G3SG1'], ['rifle', 'Винтовки', 'AK-47, M4, FAMAS, Galil, AUG, SG 553'], ['smg', 'SMG', 'Пистолеты-пулемёты'],
  ['heavy', 'Тяжёлое', 'Дробовики и пулемёты'], ['pistol', 'Пистолеты', 'Все пистолеты, включая Desert Eagle'], ['knife', 'Нож', 'Любой нож'], ['grenade', 'Гранаты', 'Гранаты и Zeus']];

const PROFILE_OPTS = [['none', 'Не менять'], ['min', 'Минимум'], ['full', 'Всё включено'], ['fx', 'Только эффекты']];
const CATS = [
  { id: 'visuals', name: 'Визуалы', icon: 'sparkles' },
  { id: 'hud', name: 'HUD', icon: 'layout' },
  { id: 'stats', name: 'Статистика', icon: 'chart' },
  { id: 'integr', name: 'Интеграции', icon: 'plug' },
  { id: 'sound', name: 'Звук', icon: 'music' },
  { id: 'themes', name: 'Темы', icon: 'palette' },
  { id: 'config', name: 'Настройки', icon: 'sliders' }
];

const MODULES = [
  { id: 'killfx', cat: 'visuals', title: 'Kill Effect', icon: 'target', keys: 'убийство эффект хедшот цвет звук',
    fields: [
      { t: 'select', key: 'style', label: 'Эффект', desc: 'Визуальный отклик при убийстве', options: KILL_STYLES },
      { t: 'color', key: 'color', label: 'Цвет убийства', desc: 'При включённом Weapon Colors берётся цвет оружия' },
      { t: 'slider', key: 'opacity', label: 'Яркость', desc: 'Насколько заметен эффект', min: 0.1, max: 1, step: 0.05, fmt: pct },
      { t: 'slider', key: 'duration', label: 'Длительность', desc: 'Сколько эффект остаётся на экране', min: 200, max: 2000, step: 50, fmt: v => v + ' мс' },
      { t: 'slider', key: 'intensity', label: 'Размер эффекта', desc: 'Размер маркера и кольца, ширина виньетки. В серии убийств эффект растёт', min: 0.3, max: 2.5, step: 0.1, fmt: v => v.toFixed(1) + '×' },
      { t: 'note', html: 'Звук убийства настраивается в карточке <b>Звуки событий</b>.' }
    ],
    tests: [['Убийство', { type: 'kill', headshot: false }]] },

  { id: 'ace', cat: 'visuals', title: 'Метка эйса', icon: 'target', keys: 'эйс ace пять убийств раунд золотой',
    fields: [
      { t: 'color', key: 'color', label: 'Цвет', desc: 'Пять колец и подсветка краёв при пятом убийстве за раунд' },
      { t: 'slider', key: 'opacity', label: 'Яркость', min: 0.2, max: 1, step: 0.05, fmt: pct },
      { t: 'check', key: 'toast', label: 'Короткая надпись', desc: 'Небольшое уведомление «Эйс» рядом с эффектом' },
      { t: 'note', html: 'Каждый эйс записывается в историю матча. Звук настраивается в карточке <b>Звуки событий</b>.' }
    ],
    tests: [['Эйс', { type: 'ace' }]] },

  { id: 'tone', cat: 'visuals', title: 'Color Tone', icon: 'palette', keys: 'тон цвет холодный тёплый теплый температура режим фильтр',
    fields: [
      { t: 'note', html: 'Накладывает на игру полупрозрачный цветной слой: тёплый (оранжевый) или холодный (синий). Это слой оверлея, настройки видеокарты и игры не меняются. На больших значениях контраст падает.' },
      { t: 'select', key: 'mode', label: 'Режим', options: [['warm', 'Тёплый'], ['cold', 'Холодный'], ['custom', 'Свой цвет']], rerender: true },
      { t: 'color', key: 'warmColor', label: 'Тёплый цвет', show: m => m.mode === 'warm' },
      { t: 'color', key: 'coldColor', label: 'Холодный цвет', show: m => m.mode === 'cold' },
      { t: 'color', key: 'customColor', label: 'Цвет слоя', show: m => m.mode === 'custom' },
      { t: 'slider', key: 'strength', label: 'Сила', desc: 'Насколько заметен цветной слой', min: 0.02, max: 0.4, step: 0.01, fmt: pct },
      { t: 'select', key: 'area', label: 'Область', desc: 'Весь экран или только края', options: [['full', 'Весь экран'], ['edges', 'Только края']] },
      { t: 'slider', key: 'fade', label: 'Плавность включения', min: 0, max: 2000, step: 50, fmt: v => v ? v + ' мс' : 'сразу' }
    ] },
  { id: 'weapons', cat: 'visuals', title: 'Weapon Colors', icon: 'gun', keys: 'оружие цвета awp винтовки снайперки', custom: 'weapons', fields: [],
    tests: [['AWP', { type: 'kill', headshot: false, weapon: 'weapon_awp' }]] },


  { id: 'deathscreen', cat: 'hud', title: 'Death Screen', icon: 'skull', keys: 'смерть экран итог раунда',
    fields: [
      { t: 'color', key: 'color', label: 'Цвет затемнения', desc: 'Тёмный цвет по краям экрана' },
      { t: 'color', key: 'tint', label: 'Цвет акцента', desc: 'Подсветка краёв и заголовок' },
      { t: 'slider', key: 'opacity', label: 'Сила затемнения', min: 0.1, max: 1, step: 0.05, fmt: pct },
      { t: 'select', key: 'position', label: 'Положение карточки', desc: 'Где показывать итог раунда после смерти', options: [['bottom', 'Снизу по центру'], ['top', 'Сверху по центру'], ['center', 'По центру'], ['left', 'Слева'], ['right', 'Справа'], ['top-left', 'Слева сверху'], ['top-right', 'Справа сверху']] },
      { t: 'check', key: 'summary', label: 'Итог раунда', desc: 'Карточка: убийства, хедшоты и урон за раунд' },
      { t: 'slider', key: 'hideAfter', label: 'Скрыть через', desc: '0 — показывать до следующего раунда', min: 0, max: 15, step: 1, fmt: v => v ? v + ' с' : 'до раунда' }
    ],
    tests: [['Показать', { type: 'death', kills: 2, hs: 1, dmg: 187, match: { kills: 14, deaths: 9, assists: 3 } }], ['Скрыть', { type: 'death-hide' }]] },

  { id: 'hpbar', cat: 'hud', title: 'Health & Armor', icon: 'target', keys: 'здоровье броня хп hp armor индикатор',
    fields: [
      { t: 'note', html: 'Тонкий индикатор здоровья и брони поверх игры. Здоровье показано сегментами, при потере урона за полоской тянется светлый след. До 50 жёлтый, при 30 и меньше красный.' },
      { t: 'select', key: 'position', label: 'Положение', options: [['crosshair', 'Под прицелом'], ['bottom', 'Снизу по центру'], ['left', 'Слева снизу'], ['right', 'Справа снизу']] },
      { t: 'check', key: 'dimWhenFull', label: 'Приглушать при полном здоровье', desc: 'Индикатор почти не виден, пока здоровье и броня по 100' }
    ],
    tests: [['Показать', { type: 'vitals', show: true, health: 64, armor: 100, kills: 0 }], ['Скрыть', { type: 'vitals', show: false }]] },

  { id: 'killcount', cat: 'hud', title: 'Kill Counter', icon: 'skull', keys: 'счётчик убийств серия раунд',
    fields: [
      { t: 'note', html: 'Показывает число убийств в текущем раунде. Появляется после первого убийства и сбрасывается в начале следующего раунда.' },
      { t: 'select', key: 'position', label: 'Положение', options: [['top-right', 'Справа сверху'], ['bottom-right', 'Справа снизу'], ['left', 'Слева'], ['top-center', 'Сверху по центру']] }
    ],
    tests: [['Показать 3', { type: 'vitals', show: true, health: 100, armor: 100, kills: 3 }], ['Скрыть', { type: 'vitals', show: false }]] },

  { id: 'bomb', cat: 'hud', title: 'Bomb Timer', icon: 'bomb', keys: 'бомба таймер обезвреживание дефуз',
    fields: [
      { t: 'note', cls: 'warn', html: 'Сторонние таймеры бомбы запрещены на ряде платформ (FACEIT, ESEA) и на турнирах. Перед такими матчами модуль лучше выключать.' },
      { t: 'color', key: 'color', label: 'Цвет шкалы' },
      { t: 'select', key: 'position', label: 'Положение', options: [['top', 'Сверху'], ['bottom', 'Снизу']] }
    ],
    tests: [['Бомба заложена', () => ({ type: 'bomb', end: Date.now() + 40000 })], ['Обезврежена', { type: 'bomb-stop', result: 'defused' }]] },

  { id: 'economy', cat: 'hud', title: 'Economy', icon: 'coin', keys: 'деньги экономика эко форс закупка',
    fields: [
      { t: 'note', html: 'Во время закупки показывает деньги, совет (эко, форс или полная закупка) и бонус за проигрыш по правилам MR12.' },
      { t: 'select', key: 'position', label: 'Положение', options: [['bottom-left', 'Слева снизу'], ['bottom-right', 'Справа снизу'], ['top-left', 'Слева сверху']] },
      { t: 'check', key: 'ai', label: 'Совет от ИИ', desc: 'Один короткий совет за раунд. Ключ не нужен, запрос идёт через сервер FragFX в Groq. Уходят только ваши деньги, оружие, счёт и раунд' },
    ], custom: 'econai',
    tests: [['Показать', { type: 'econ', show: true, money: 3150, side: 'T', advice: 'Эко, потом фулл-бай', hint: 'Сейчас только броня или гранаты', tone: 'warn', full: 4000, nextLoss: 2400, round: 7 }], ['Пример ИИ', { type: 'econ-ai', round: 7, text: 'Денег на фулл-бай не хватает: возьмите Glock с броней и копите, в следующем раунде будет полный закуп.' }], ['Скрыть', { type: 'econ', show: false }]] },

  { id: 'tips', cat: 'hud', title: 'Подсказки раунда', icon: 'flag', keys: 'подсказки совет раунд броня перезарядка время бомба сохранить',
    fields: [
      { t: 'note', html: 'Короткие напоминания по вашим данным: закупка, патроны, время раунда. Сведений о противниках здесь нет.' },
      { t: 'select', key: 'position', label: 'Положение', options: [['bottom', 'Снизу по центру'], ['center', 'Под прицелом'], ['top', 'Сверху по центру']] },
      { t: 'slider', key: 'duration', label: 'Сколько показывать', min: 2, max: 6, step: 0.5, fmt: v => v + ' с' },
      { t: 'check', key: 'buy', label: 'Закупка', desc: 'Нет брони, шлема или набора сапёра' },
      { t: 'check', key: 'reload', label: 'Патроны', desc: 'Магазин почти пуст, а запас есть' },
      { t: 'check', key: 'time', label: 'Время раунда', desc: 'Осталось 20 и 10 секунд' },
      { t: 'check', key: 'save', label: 'Сохранить оружие', desc: 'За защитников: бомбу уже не обезвредить' },
      { t: 'check', key: 'aiOn', label: 'ИИ-подсказка на закупке', desc: 'Отдельная подсказка в панели подсказок, нужен свой ключ Groq. Совет по экономике от ИИ включается в модуле Economy и ключа не требует', rerender: true },
      { t: 'text', key: 'aiKey', label: 'Ключ Groq', password: true, placeholder: 'Бесплатный, console.groq.com. Хранится только на этом компьютере', show: m => m.aiOn },
      { t: 'text', key: 'aiModel', label: 'Модель', placeholder: 'Пусто: выберется сама', show: m => m.aiOn }
    ], custom: 'tipsai',
    tests: [['Пример', { type: 'tip', text: 'Нет брони. Бронежилет со шлемом стоит $1000', kind: 'info' }], ['Предупреждение', { type: 'tip', text: 'Осталось 10 секунд', kind: 'warn' }]] },

  { id: 'sounds', cat: 'sound', title: 'Звуки событий', icon: 'music', keys: 'звук убийство смерть победа бомба тихий режим mute громкость', custom: 'sounds', fields: [] },
  { id: 'soundmain', cat: 'sound', title: 'Общий звук', icon: 'music', noToggle: true, keys: 'тихий режим mute громкость клавиша звук', custom: 'soundmain', fields: [] },

  { id: 'scorechange', cat: 'hud', title: 'Счёт раундов', icon: 'flag', keys: 'счёт раунд победа поражение анимация табло',
    fields: [
      { t: 'note', html: 'После каждого раунда на несколько секунд появляется компактный счёт. Изменившаяся цифра прокручивается: зелёная при победе, красная при поражении. Без баннеров.' },
      { t: 'select', key: 'position', label: 'Положение', options: [['top', 'Сверху по центру'], ['top-left', 'Слева сверху'], ['top-right', 'Справа сверху']] },
      { t: 'slider', key: 'duration', label: 'Сколько показывать', min: 2, max: 8, step: 1, fmt: v => v + ' с' }
    ],
    tests: [['Победа', { type: 'score', my: 8, enemy: 5, result: 'win' }], ['Поражение', { type: 'score', my: 7, enemy: 6, result: 'loss' }]] },

  { id: 'goals', cat: 'stats', title: 'Цели сессии', icon: 'target', keys: 'цели сессия убийства хедшоты kd план прогресс',
    fields: [
      { t: 'note', html: 'Задайте цели на сегодняшнюю тренировку. Панель в игре показывает прогресс по данным текущей сессии. <b>0</b> отключает цель.' },
      { t: 'slider', key: 'kills', label: 'Убийства', min: 0, max: 100, step: 1, fmt: v => v ? String(v) : 'выкл' },
      { t: 'slider', key: 'hsp', label: 'Доля хедшотов', min: 0, max: 100, step: 5, fmt: v => v ? v + '%' : 'выкл' },
      { t: 'slider', key: 'kd', label: 'K/D', min: 0, max: 5, step: 0.1, fmt: v => v ? v.toFixed(1) : 'выкл' },
      { t: 'select', key: 'position', label: 'Положение', options: [['left', 'Слева'], ['right', 'Справа'], ['top-left', 'Слева сверху'], ['top-right', 'Справа сверху']] },
      { t: 'select', key: 'show', label: 'Когда показывать', options: [['always', 'Всегда в матче'], ['freeze', 'Только в начале раунда']] }
    ],
    tests: [['Показать', { type: 'demo', what: 'goals' }]] },

  { id: 'localsrv', cat: 'stats', title: 'Локальный сервер', icon: 'play', noToggle: true, keys: 'сервер тренировка боты карта практика локальный cs2', custom: 'localsrv',
    fields: [
      { t: 'note', html: 'Запускает ваш собственный сервер CS2 на этом компьютере без VAC: тренировка с ботами на выбранной карте. Для игры на нём подключитесь кнопкой ниже. Сервер закроется вместе с FragFX.' },
      { t: 'select', key: 'map', label: 'Карта', options: [['de_dust2', 'Dust II'], ['de_mirage', 'Mirage'], ['de_inferno', 'Inferno'], ['de_nuke', 'Nuke'], ['de_ancient', 'Ancient'], ['de_anubis', 'Anubis'], ['de_vertigo', 'Vertigo'], ['de_overpass', 'Overpass'], ['de_train', 'Train']] },
      { t: 'select', key: 'mode', label: 'Режим', options: [['comp', 'Соревновательный'], ['casual', 'Обычный'], ['wingman', 'Напарники'], ['dm', 'Бой насмерть'], ['arms', 'Гонка вооружений']] },
      { t: 'select', key: 'bots', label: 'Боты', desc: 'Сколько ботов добавить', options: [['0', 'Без ботов'], ['3', '3'], ['5', '5'], ['7', '7'], ['9', '9']] },
      { t: 'select', key: 'diff', label: 'Сложность ботов', options: [['0', 'Лёгкие'], ['1', 'Обычные'], ['2', 'Сложные'], ['3', 'Эксперт']] },
      { t: 'check', key: 'cheats', label: 'Тренировочные команды', desc: 'Включает sv_cheats на вашем сервере: можно менять деньги, бесконечные патроны и т. д. Только для сервера на этом ПК' },
      { t: 'text', key: 'port', label: 'Порт', placeholder: '27015' },
      { t: 'text', key: 'extra', label: 'Свои параметры', desc: 'Необязательно. Например: +mp_roundtime 60', placeholder: '+mp_roundtime 60' }
    ] },
  { id: 'timer', cat: 'stats', title: 'Таймер тренировки', icon: 'clock', keys: 'таймер время тренировка перерыв отдых сессия', custom: 'timer',
    fields: [
      { t: 'note', html: 'Показывает, сколько вы уже играете. Время идёт, пока вы в матче; если не играть больше 10 минут, отсчёт начинается заново.' },
      { t: 'select', key: 'position', label: 'Положение', options: [['top-left', 'Слева сверху'], ['top-right', 'Справа сверху'], ['top', 'Сверху по центру'], ['bottom-left', 'Слева снизу'], ['bottom-right', 'Справа снизу']] },
      { t: 'slider', key: 'breakEvery', label: 'Напоминать о перерыве', desc: 'Раз в указанное время появится уведомление', min: 0, max: 180, step: 15, fmt: v => v ? 'каждые ' + v + ' мин' : 'выкл' },
      { t: 'slider', key: 'lossStreak', label: 'Перерыв после поражений', desc: 'Напоминание, когда вы проиграли несколько матчей подряд', min: 0, max: 6, step: 1, fmt: v => v ? v + ' подряд' : 'выкл' },
      { t: 'slider', key: 'dayLimit', label: 'Лимит игры за день', desc: 'Напоминание после матча, когда за сегодня набралось столько часов', min: 0, max: 8, step: 1, fmt: v => v ? v + ' ч' : 'выкл' }
    ],
    tests: [['Показать', { type: 'demo', what: 'timer' }]] },

  { id: 'session', cat: 'stats', title: 'Session', icon: 'clock', keys: 'сессия kd хедшоты mvp статистика', custom: 'session', fields: [] },

  { id: 'history', cat: 'stats', title: 'Match History', icon: 'history', noToggle: true, keys: 'история матчей графики', custom: 'history',
    fields: [
      { t: 'slider', key: 'minRounds', label: 'Минимум раундов', desc: 'Более короткие матчи в историю не попадают', min: 0, max: 10, step: 1, fmt: v => String(v) },
      { t: 'check', key: 'saveDeathmatch', label: 'Режимы без рейтинга', desc: 'Сохранять Deathmatch и Arms Race' }
    ] },

  { id: 'obs', cat: 'integr', title: 'OBS Auto Clip', icon: 'rec', keys: 'obs клип запись 4k ace буфер повтора',
    fields: [
      { t: 'note', html: 'После серии убийств сохраняет клип из буфера повтора OBS. Нужен OBS 28 или новее: включите сервер WebSocket (<b>Сервис → Настройки сервера WebSocket</b>) и буфер повтора (<b>Настройки → Вывод</b>).' },
      { t: 'check', key: 'on3k', label: 'Клип на 3K', desc: '3 убийства за раунд' },
      { t: 'check', key: 'on4k', label: 'Клип на 4K', desc: '4 убийства за раунд' },
      { t: 'check', key: 'onAce', label: 'Клип на ACE', desc: '5 убийств за раунд' },
      { t: 'slider', key: 'delay', label: 'Задержка сохранения', desc: 'Пауза после последнего убийства, чтобы захватить конец серии', min: 1, max: 10, step: 1, fmt: v => v + ' с' },
      { t: 'check', key: 'startBuffer', label: 'Запускать буфер повтора', desc: 'Включать буфер автоматически при подключении' },
      { t: 'check', key: 'toast', label: 'Уведомление', desc: 'Показывать сообщение, когда клип сохранён' },
      { t: 'text', key: 'host', label: 'Адрес', placeholder: '127.0.0.1' },
      { t: 'text', key: 'port', label: 'Порт', placeholder: '4455', number: true },
      { t: 'text', key: 'password', label: 'Пароль', password: true, placeholder: 'Из настроек WebSocket' }
    ],
    custom: 'obs' },

  { id: 'discord', cat: 'integr', title: 'Discord Status', icon: 'discord', keys: 'discord статус rich presence карта счёт',
    fields: [
      { t: 'text', key: 'clientId', label: 'Application ID', desc: 'Создаётся один раз на портале Discord', placeholder: '18–19 цифр' },
      { t: 'check', key: 'showKda', label: 'Показывать K/D/A' },
      { t: 'note', html: '<ol class="steps"><li>Откройте <a data-ext="https://discord.com/developers/applications">Discord Developer Portal</a> и нажмите <b>New Application</b>.</li><li>Назовите приложение <b>Counter-Strike 2</b>: это название появится в статусе.</li><li>Скопируйте <b>Application ID</b> и вставьте выше.</li><li>По желанию загрузите картинку с ключом <code>cs2</code> в разделе Rich Presence → Art Assets.</li></ol>' }
    ],
    custom: 'discord' },

  { id: 'themes', cat: 'themes', title: 'Темы', icon: 'palette', noToggle: true, keys: 'тема цвета оформление пресет акцент фон светлая тёмная скругление', custom: 'themes', fields: [] },
  { id: 'glass', cat: 'themes', title: 'Liquid Glass', icon: 'sparkles', noToggle: true, keys: 'стекло liquid glass размытие прозрачность блик', custom: 'glass', fields: [] },
  { id: 'wall', cat: 'themes', title: 'Обои', icon: 'layout', noToggle: true, keys: 'обои фон видео youtube ютуб mp4 картинка гифка', custom: 'wall', fields: [] },
  { id: 'share', cat: 'config', title: 'Share Config', icon: 'share', noToggle: true, keys: 'импорт экспорт код поделиться конфиг настройки', custom: 'share', fields: [] },
  { id: 'theme', cat: 'config', title: 'Interface', icon: 'palette', noToggle: true, keys: 'тема цвет акцент шрифт меню клавиша громкость монитор оформление', custom: 'theme', fields: [] },
  { id: 'autoexec', cat: 'config', title: 'Автоконфиг', icon: 'sliders', noToggle: true, keys: 'автоконфиг autoexec fps лимит музыка телеметрия задержка cfg настройки игры', custom: 'autoexec',
    fields: [
      { t: 'note', html: 'Записывает в <b>autoexec.cfg</b> игры отдельный блок с безопасными командами. Ваши строки в файле не трогаются, а исходный файл сохраняется как <b>autoexec.cfg.fragfx.bak</b>. Никаких команд, которые дают преимущество, здесь нет.' },
      { t: 'slider', key: 'fpsMax', label: 'Лимит FPS', desc: 'Ограничение кадров в игре. Нулевое значение снимает лимит', min: 0, max: 1000, step: 10, fmt: v => v ? String(v) : 'без лимита' },
      { t: 'check', key: 'showFps', label: 'Счётчик FPS', desc: 'Показывает FPS в углу экрана' },
      { t: 'check', key: 'telemetry', label: 'Телеметрия', desc: 'Время кадра и пинг в углу экрана' },
      { t: 'check', key: 'lowLatency', label: 'Низкая задержка', desc: 'Движок ждёт кадр позже, чтобы уменьшить задержку ввода' },
      { t: 'check', key: 'music', label: 'Отключить музыку', desc: 'Меню, начало и конец раунда, MVP и предупреждение за 10 секунд' }
    ] },

  { id: 'profiles', cat: 'config', title: 'Профили по режиму', icon: 'sliders', keys: 'профили режим соревновательный закрытый обычный бой насмерть стрим минимум', fields: [
      { t: 'note', html: 'Когда начинается матч, программа сама включает нужный набор панелей и эффектов для его режима, а после матча возвращает ваши настройки. Если вы вручную переключите модуль во время матча, после матча он вернётся к прежнему значению.' },
      { t: 'select', key: 'comp', label: 'Соревновательный', options: PROFILE_OPTS },
      { t: 'select', key: 'wingman', label: 'Закрытый (2 на 2)', options: PROFILE_OPTS },
      { t: 'select', key: 'casual', label: 'Обычный', options: PROFILE_OPTS },
      { t: 'select', key: 'dm', label: 'Бой насмерть и гонка вооружений', options: PROFILE_OPTS },
      { t: 'select', key: 'other', label: 'Остальные режимы и локальный сервер', options: PROFILE_OPTS },
      { t: 'note', html: '<b>Минимум</b>: выключает эффекты, подсказки, счёт, цели и таймер. <b>Всё включено</b>: включает панели, эффекты и звуки. <b>Только эффекты</b>: эффекты убийств, метка эйса, счётчик, счёт и звуки.' }
    ] },

  { id: 'boost', cat: 'config', title: 'Boost CS2', icon: 'sliders', noToggle: true, keys: 'буст boost fps приоритет производительность питание xbox game bar dvr запись лаги слабый пк', custom: 'boost',
    fields: [
      { t: 'note', html: 'Только настройки Windows: приоритет процесса игры, план питания и игровая запись. В игру ничего не внедряется, память не читается. Каждое изменение можно откатить кнопкой ниже.' },
      { t: 'check', key: 'prio', label: 'Высокий приоритет CS2', desc: 'Windows чаще отдаёт процессор игре. На мощном ПК разница почти незаметна, а на загруженном ПК может мешать OBS, Discord и стриму' },
      { t: 'check', key: 'plan', label: 'План питания «Высокая производительность»', desc: 'Процессор не сбрасывает частоту. Вырастут нагрев, шум и расход энергии, на ноутбуке батарея сядет быстрее. После игры прежний план вернётся' },
      { t: 'check', key: 'dvr', label: 'Выключить игровую запись Windows', desc: 'Отключает фоновую запись Xbox Game Bar. Клавиша Win+G и клипы Xbox перестанут работать до отката' },
      { t: 'check', key: 'auto', label: 'Применять сам при запуске CS2', desc: 'Через 15 секунд после запуска игры, а план питания вернётся при её закрытии' }
    ] },
  { id: 'setup', cat: 'config', title: 'Connect CS2', icon: 'link', noToggle: true, keys: 'подключение gsi конфиг cs2 игра', custom: 'setup', fields: [] },
  { id: 'support', cat: 'config', title: 'Поддержка и о программе', icon: 'link', noToggle: true, keys: 'поддержка помощь telegram телеграм проблема баг обновление версия о программе', custom: 'support', fields: [] }
];

// ---------------- Особые блоки ----------------
const statsHooks = new Set();
const THEME_PRESETS = [
  { id: 'graphite', name: 'Графит', bg: '#0E0F12', card: '#17191E', field: '#101216', text: '#ECECEF', muted: '#8B8F98', acc: '#8E9BFF' },
  { id: 'light', name: 'Светлая', bg: '#EEF1F6', card: '#FFFFFF', field: '#F1F4F9', text: '#1A2233', muted: '#6B778C', acc: '#4C5BFF' }
];
const CUSTOM = {
  themes(pad) {
    const T = S.theme;
    const pr = el('div', 'btns'); pr.style.margin = '0';
    for (const p of THEME_PRESETS) {
      const b = el('button', 'btn' + (T.preset === p.id ? ' acc' : ' ghost'), p.name);
      b.onclick = () => { Object.assign(T, { bg: p.bg, card: p.card, field: p.field, text: p.text, muted: p.muted, preset: p.id }); S.accent = p.acc; applyTheme(); save(); render(); };
      pr.append(b);
    }
    pad.append(row('Тема', 'Готовая цветовая схема. Ниже цвета можно менять по одному', pr));
    pad.append(row('Свои цвета', null));
    const set = (key, v) => { if (key === 'acc') S.accent = v; else T[key] = v; T.preset = 'custom'; applyTheme(); save(); };
    for (const [key, label, desc] of [['bg', 'Фон', 'Цвет окна'], ['card', 'Карточки', 'Цвет панелей модулей'], ['field', 'Поля', 'Фон списков и полей ввода'], ['text', 'Текст', 'Основной цвет текста'], ['muted', 'Второстепенный текст', 'Описания и подписи'], ['acc', 'Акцент', 'Переключатели, ползунки, выделение. Тот же цвет используется в HUD']])
      pad.append(row(label, desc, colorCtl(key === 'acc' ? S.accent : T[key], v => set(key, v))));
    pad.append(renderField({ t: 'slider', key: 'radius', label: 'Скругление', desc: 'Углы карточек', min: 4, max: 26, step: 1, fmt: v => v + ' px', live: applyTheme }, T, render));
    const btns = el('div', 'btns'), r = el('button', 'btn ghost', ico('reset') + 'Сбросить тему');
    r.onclick = async () => { const d = await window.fx.getDefaults(); S.theme = d.theme; S.accent = d.accent; applyTheme(); save(); render(); };
    btns.append(r); pad.append(btns);
  },
  glass(pad) {
    const T = S.theme;
    const c = el('button', 'chk' + (T.glass ? ' on' : ''), ico('check'));
    const g = row('Liquid Glass', 'Полупрозрачные карточки с размытием фона и бликом по краю. Лучше всего смотрится с обоями', c, 'click');
    g.onclick = () => { c.classList.toggle('on'); T.glass = c.classList.contains('on'); applyTheme(); save(); };
    pad.append(g);
    for (const [key, label, desc, min, max, step, fmt] of [
      ['gBlur', 'Размытие', 'Насколько размыт фон за стеклом', 0, 60, 1, v => v + ' px'],
      ['gAlpha', 'Плотность стекла', 'Чем меньше, тем прозрачнее карточки', 0.1, 0.9, 0.02, v => Math.round(v * 100) + '%'],
      ['gShine', 'Блик', 'Светлая кромка и отражение на карточках', 0, 1, 0.05, v => Math.round(v * 100) + '%'],
      ['gSat', 'Насыщенность', 'Яркость цветов, которые видны сквозь стекло', 1, 2, 0.05, v => Math.round(v * 100) + '%']])
      pad.append(renderField({ t: 'slider', key, label, desc, min, max, step, fmt, live: applyTheme }, T, render));
  },
  wall(pad) {
    const W = S.theme.wall;
    pad.append(txt('div', 'note', 'Вставьте ссылку на видео YouTube, на файл mp4 или на картинку, либо выберите файл на компьютере. Видео идёт без звука. Для короткого ролика процессору проще: чем меньше разрешение, тем меньше нагрузка.'));
    const st = el('div', 'wallstat'); st.id = 'wallStatus'; pad.append(st);
    const fld = el('div', 'field stack'), inp = el('input', 'txt'); inp.placeholder = 'https://www.youtube.com/watch?v=…'; inp.spellcheck = false; inp.value = /^https?:/i.test(W.src) ? W.src : '';
    inp.onchange = () => {
      const r = normWallLink(inp.value);
      if (r.bad) { setWallStatus(r.bad, true); return; }
      inp.value = r.src; W.src = r.src; applyTheme(); save(); if (r.note) setTimeout(() => setWallStatus(r.note), 50);
    };
    inp.onpaste = () => setTimeout(() => inp.onchange(), 0);
    inp.onkeydown = e => { if (e.key === 'Enter') inp.onchange(); };
    fld.append(txt('div', 'lab', 'Ссылка'), txt('div', 'desc', 'YouTube, видео mp4 или webm, картинка'), inp);
    const fc = fileCtl(/^https?:/i.test(W.src) ? '' : W.src, v => { W.src = v; inp.value = ''; applyTheme(); save(); }, window.fx.pickMedia);
    pad.append(fld, row('Файл на компьютере', 'Видео, gif или картинка', fc));
    pad.append(renderField({ t: 'slider', key: 'dim', label: 'Затемнение', desc: 'Чтобы текст оставался читаемым', min: 0, max: 0.9, step: 0.02, fmt: v => Math.round(v * 100) + '%', live: applyTheme }, W, render));
    pad.append(renderField({ t: 'slider', key: 'blur', label: 'Размытие обоев', min: 0, max: 30, step: 1, fmt: v => v + ' px', live: applyTheme }, W, render));
    const btns = el('div', 'btns'), r = el('button', 'btn ghost', ico('x') + 'Убрать обои');
    r.onclick = () => { W.src = ''; applyTheme(); save(); render(); };
    btns.append(r); pad.append(btns); setWallStatus();
  },
  weapons(pad, m, rerender) {
    pad.append(txt('div', 'note', 'Цвет эффектов подстраивается под оружие в руках. Для отдельных моделей можно задать свой цвет.'));
    pad.append(txt('div', 'group-t', 'Классы оружия'));
    const grid = el('div', 'wgrid');
    for (const [k, l, d] of WEAPON_CLASSES) {
      const c = el('div', 'wcell'); c.title = d;
      c.append(txt('span', '', l), colorCtl(m.colors[k], v => { m.colors[k] = v; save(); }, { mini: true }));
      grid.append(c);
    }
    pad.append(grid);
    pad.append(txt('div', 'group-t', 'Отдельные модели'));
    const chips = el('div', 'ochips');
    const keys = Object.keys(m.overrides);
    if (!keys.length) chips.append(txt('div', 'ochip none', 'Нет исключений'));
    for (const w of keys) {
      const c = el('div', 'ochip');
      c.append(colorCtl(m.overrides[w], v => { m.overrides[w] = v; save(); }, { mini: true }), txt('span', '', WEAPONS[w] || w));
      const x = el('button', 'x', ico('x')); x.title = 'Убрать'; x.onclick = () => { delete m.overrides[w]; save(); rerender(); };
      c.append(x); chips.append(c);
    }
    pad.append(chips);
    const opts = Object.entries(WEAPONS).filter(([k]) => !m.overrides[k]);
    if (opts.length) { const s = selectCtl([['', 'Добавить модель…'], ...opts], '', v => { if (v) { m.overrides[v] = S.modules.killfx.color; save(); rerender(); } }); s.style.width = '100%'; pad.append(s); }
  },
  session(pad) {
    let selM = 0, selR = null;
    const box = el('div'); box.style.cssText = 'display:flex;flex-direction:column;gap:10px';
    pad.append(box);
    const draw = () => {
      box.innerHTML = '';
      const s = STATS?.session;
      if (!s) { box.append(txt('div', 'note', 'Загрузка…')); return; }
      const since = new Date(s.since).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      box.append(txt('div', 'note', `Сессия с ${since} • матчей: ${s.matches}`));
      const tiles = el('div', 'tiles');
      const t = (v, l, acc) => { const d = el('div', 'tile' + (acc ? ' acc' : '')); d.append(txt('b', '', v), txt('span', '', l)); tiles.append(d); };
      t(s.kd.toFixed(2), 'K/D', true); t(Math.round(s.hsp) + '%', 'Хедшоты'); t(s.adr != null ? Math.round(s.adr) : '—', 'ADR');
      t(`${s.wins}–${s.losses}`, 'Победы'); t(s.mvps, 'MVP'); t(`${s.kills}/${s.deaths}/${s.assists}`, 'K / D / A');
      box.append(tiles);
      // по раундам: нажмите на столбик, чтобы увидеть статистику этого раунда
      const ml = [...(STATS.current ? [STATS.current] : []), ...(STATS.history || []).filter(m => m.startedAt >= s.since)].filter(m => (m.rl || []).length);
      if (ml.length) {
        if (selM >= ml.length) selM = 0;
        const m = ml[selM], rl = m.rl.slice().sort((a, b) => a.n - b.n);
        if (ml.length > 1) {
          const chips = el('div', 'rchips');
          ml.forEach((x, i) => { const c = el('button', 'rchip' + (i === selM ? ' on' : ''), `${mapName(x.map)} ${x.my}:${x.enemy}`); c.onclick = () => { selM = i; selR = null; draw(); }; chips.append(c); });
          box.append(chips);
        }
        const maxD = Math.max(100, ...rl.map(r => r.dmg || 0)), bars = el('div', 'rbars');
        let bi = 0;
        for (const r of rl) {
          const b = el('button', 'rbar ' + (r.res || '') + (selR === r.n ? ' sel' : '')); b.title = 'Раунд ' + r.n;
          const fill = el('i'); fill.style.height = Math.max(6, Math.round((r.dmg || 0) / maxD * 100)) + '%'; if (barsDone) fill.style.animation = 'none'; else fill.style.animationDelay = Math.min(bi++, 40) * 14 + 'ms';
          b.append(fill, txt('em', '', r.n)); if (r.dead) b.append(el('u'));
          b.onclick = () => { selR = selR === r.n ? null : r.n; draw(); };
          bars.append(b);
        }
        barsDone = true;
        box.append(txt('div', 'rnote', 'Зелёный: победа, красный: поражение. Высота столбика: урон. Точка сверху: вы погибли'));
        box.append(bars);
        const ecoRows = rl.filter(x => x.eq != null);
        if (ecoRows.length >= 2) {
          const maxE = Math.max(5000, ...ecoRows.map(x => x.eq)), eco = el('div', 'reco');
          for (const r of rl) {
            const d = el('button', 'rdot ' + (r.res || '') + (selR === r.n ? ' sel' : '')); d.title = r.eq != null ? 'Раунд ' + r.n + ': снаряжение $' + r.eq : 'Раунд ' + r.n;
            if (r.eq != null) { const h = Math.max(4, Math.round(r.eq / maxE * 100)); d.style.setProperty('--h', h + '%'); d.append(el('i')); }
            d.onclick = () => { selR = selR === r.n ? null : r.n; draw(); };
            eco.append(d);
          }
          box.append(txt('div', 'rnote', 'Снаряжение по раундам: чем выше точка, тем богаче закуп'), eco);
        }
        const r = rl.find(x => x.n === selR);
        if (r) {
          const d = el('div', 'rdetail');
          d.append(txt('div', 'rtitle', `Раунд ${r.n} • ${r.res === 'win' ? 'победа' : r.res === 'loss' ? 'поражение' : 'итог неизвестен'}${r.side ? ' • ' + (r.side === 'CT' ? 'защита' : 'атака') : ''}`));
          const g = el('div', 'tiles');
          const tt = (v, l, acc) => { const q = el('div', 'tile' + (acc ? ' acc' : '')); q.append(txt('b', '', v), txt('span', '', l)); g.append(q); };
          tt(r.k, r.k >= 5 ? 'Убийства: эйс' : 'Убийства', true); tt(r.hs, 'В голову'); tt(r.dmg || '—', 'Урон'); tt(r.dead ? 'Погиб' : 'Выжил', 'Исход');
          d.append(g);
          if (r.eq != null || r.m0 != null || r.why) {
            const g2 = el('div', 'tiles sm'), t2 = (v, l) => { const q = el('div', 'tile'); q.append(txt('b', '', v), txt('span', '', l)); g2.append(q); };
            const eqv = r.eq, kind = eqv == null ? '—' : (r.n === 1 || r.n === 13) ? 'Пистолетный' : eqv < 1000 ? 'Эко' : eqv < 3000 ? 'Частичный' : 'Полный';
            const WHY = { elimination: 'Все убиты', defuse: 'Бомба обезврежена', bomb: 'Бомба взорвана', time: 'Время вышло' };
            t2(r.m0 != null ? '$' + r.m0 : '—', 'Деньги на закупе'); t2(eqv != null ? '$' + eqv : '—', 'Снаряжение'); t2(kind, 'Закуп'); t2(WHY[r.why] || '—', 'Как закончился');
            d.append(g2);
          }
          box.append(d);
        } else box.append(txt('div', 'note', 'Нажмите на столбик раунда, чтобы посмотреть его статистику'));
      }
      const c = STATS.current;
      if (c) box.append(txt('div', 'cur-match', `Сейчас: ${mapName(c.map)} • ${c.my}:${c.enemy} • ${c.kills}/${c.deaths}/${c.assists} • HS ${Math.round(c.hsp)}%`));
      const btns = el('div', 'btns'); btns.style.marginTop = '0';
      const b = el('button', 'btn ghost', ico('reset') + 'Начать новую сессию');
      b.onclick = async () => { STATS = await window.fx.resetSession(); statsHooks.forEach(f => f()); };
      btns.append(b); box.append(btns);
    };
    draw(); statsHooks.add(draw);
  },
  history(pad) {
    const box = el('div'); box.style.cssText = 'display:flex;flex-direction:column;gap:12px;margin-bottom:6px';
    pad.prepend(box);
    const draw = () => {
      box.innerHTML = '';
      const list = STATS?.history || [];
      if (!list.length) { box.append(txt('div', 'note', 'История пуста. После первого сыгранного матча здесь появятся график K/D, хедшотов и список матчей.')); return; }
      box.append(el('div', 'legend', `<span><i style="background:var(--acc)"></i>K/D</span><span><i style="background:rgba(59,216,255,.55)"></i>Хедшоты, %</span><span><i style="background:rgba(255,255,255,.35)"></i>K/D = 1</span>`));
      const wrap = el('div', 'chart-wrap'), cv = el('canvas'), tip = el('div', 'tip'); wrap.append(cv, tip); box.append(wrap);
      requestAnimationFrame(() => drawChart(cv, tip, list.slice(0, 20).reverse()));
      const ml = el('div', 'matches');
      ml.append(el('div', 'mrow mhead', '<span></span><span>Карта</span><span>Счёт</span><span>K / D / A</span><span>HS</span><span>ADR</span><span></span>'));
      for (const x of list) {
        const r = el('div', 'mrow ' + (x.result || ''));
        const date = new Date(x.startedAt).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        r.append(el('div', 'bar'));
        const mp = el('div', 'map'); mp.append(txt('b', '', mapName(x.map)), txt('span', '', `${date} • ${modeName(x.mode)}${x.aces ? ' • эйс ×' + x.aces : ''}${x.result === 'abandoned' ? ' • не доигран' : ''}`)); r.append(mp);
        r.append(txt('div', 'score', `${x.my}:${x.enemy}`));
        const kda = el('div', 'num'); kda.append(document.createTextNode(`${x.kills}/${x.deaths}/${x.assists}`), txt('span', '', 'K/D ' + x.kd.toFixed(2))); r.append(kda);
        r.append(txt('div', 'num', Math.round(x.hsp) + '%'));
        r.append(txt('div', 'num', x.adr != null ? Math.round(x.adr) : '—'));
        const del = el('button', 'x', ico('x')); del.title = 'Удалить матч';
        del.onclick = async () => { STATS = await window.fx.deleteMatch(x.id); statsHooks.forEach(f => f()); };
        r.append(del); ml.append(r);
      }
      box.append(ml);
      const btns = el('div', 'btns'); btns.style.marginTop = '0';
      const clr = el('button', 'btn ghost danger', ico('trash') + 'Очистить историю');
      clr.onclick = async () => { STATS = await window.fx.clearHistory(); statsHooks.forEach(f => f()); };
      btns.append(clr); box.append(btns);
    };
    draw(); statsHooks.add(draw);
  },
  obs(pad) {
    const st = el('div', 'status'); st.id = 'obsStatus'; pad.prepend(st);
    const btns = el('div', 'btns'); const t = el('button', 'btn', ico('rec') + 'Сохранить тестовый клип'); t.onclick = () => window.fx.testClip();
    btns.append(t); pad.append(btns); paintStatus();
  },
  discord(pad) { const st = el('div', 'status'); st.id = 'discordStatus'; pad.prepend(st); paintStatus(); },
  share(pad) {
    pad.append(txt('div', 'note', 'Код содержит настройки эффектов и интерфейса. Пароли, ID, клавиши и пути к файлам в него не входят.'));
    pad.append(row('Экспорт', null));
    const out = el('textarea', 'txt'); out.readOnly = true; out.placeholder = 'Нажмите «Скопировать код»';
    const b1 = el('button', 'btn acc', ico('copy') + 'Скопировать код');
    b1.onclick = async () => { out.value = await window.fx.exportCode(); b1.innerHTML = ico('check') + 'Скопировано'; setTimeout(() => b1.innerHTML = ico('copy') + 'Скопировать код', 1600); };
    const r1 = el('div', 'btns'); r1.append(b1);
    pad.append(out, r1, row('Импорт', 'Вставьте код вида FRAG-XXXX-XXXX-XXXX или FFX2-…'));
    const inp = el('textarea', 'txt'); inp.placeholder = 'FRAG-XXXX-XXXX-XXXX';
    const res = el('div', 'note');
    const b2 = el('button', 'btn', ico('down') + 'Применить');
    b2.onclick = async () => {
      const r = await window.fx.importCode(inp.value);
      res.textContent = r.ok ? 'Настройки применены.' : r.error; res.style.color = r.ok ? '#3bdc75' : '#ff8a8a';
      if (r.ok) { S = await window.fx.getSettings(); applyTheme(); setTimeout(render, 700); }
    };
    const r2 = el('div', 'btns'); r2.append(b2);
    pad.append(inp, r2, res);
  },
  soundmain(pad) {
    const c = el('button', 'chk' + (S.mute ? ' on' : ''), ico('check'));
    const r = row('Тихий режим', 'Выключает все звуки программы сразу', c, 'click'); r.onclick = () => { c.classList.toggle('on'); S.mute = c.classList.contains('on'); save(); }; pad.append(r);
    pad.append(row('Клавиша тихого режима', 'Включает и выключает звук прямо в игре', bindChip(() => S.muteKey, v => { S.muteKey = v; save(); })));
    { const v = el('span', 'v'), f = el('div', 'field stack'), t = el('div', 'top2'); t.append(txt('div', 'lab', 'Общая громкость'), v);
      f.append(t, txt('div', 'desc', 'Для всех звуков программы. У каждого события есть ещё своя громкость'), sliderInput({ min: 0, max: 1, step: 0.05, fmt: pct }, S.volume, x => { S.volume = x; save(); }, v)); pad.append(f); }
  },
  sounds(pad, m, rerender) {
    // список событий: прослушать, выбрать звук, подстроить громкость
    pad.append(txt('div', 'snd-title', 'События'));
    const EVS = [['kill', 'Убийство', 'Вы убили противника'], ['k1', 'First Blood', 'Первое убийство за раунд'], ['k2', 'Double Kill', 'Второе убийство за раунд'], ['k3', 'Triple Kill', 'Третье убийство за раунд'], ['k4', 'Killing Spree', 'Четвёртое убийство за раунд'], ['k5', 'Rampage', 'Пятое убийство за раунд'], ['hs', 'Убийство в голову', 'Играет вместе со звуком убийства'], ['death', 'Смерть', 'Вас убили'], ['win', 'Победа в раунде', 'Ваша команда выиграла раунд'], ['loss', 'Поражение в раунде', 'Ваша команда проиграла раунд'], ['plant', 'Бомба заложена', 'Начался отсчёт бомбы'], ['ace', 'Эйс', 'Пять убийств за раунд']];
    const stopBtn = {};
    for (const [k, label, desc] of EVS) {
      const box = el('div', 'snd');
      const isK = /^k[1-5]$/.test(k);
      const opts = [...(isK ? Array.from({ length: 13 }, (_, i) => ['c' + (i + 1), 'Озвучка ' + (i + 1)]) : window.FXSounds.list(k)), ['custom', 'Свой файл'], ['off', 'Выключен']];
      const cur = () => m[k + 'Mode'] === 'synth' ? m[k + 'Preset'] : m[k + 'Mode'] === 'clip' ? 'c' + (m[k + 'Clip'] || 1) : m[k + 'Mode'];
      const clipUrl = () => 'sounds/c' + String(m[k + 'Clip'] || 1).padStart(2, '0') + '.mp3';
      const play = el('button', 'play', ico('play')); play.title = 'Прослушать';
      const preview = () => {
        const mode = m[k + 'Mode'], vol = (S.volume ?? 0.7) * (m[k + 'Vol'] ?? 1);
        if (mode === 'synth') window.FXSounds.play(k, m[k + 'Preset'], vol);
        else if (mode === 'clip') { const au = new Audio(clipUrl()); au.volume = Math.min(1, vol); au.play().catch(() => {}); }
        else if (mode === 'custom' && m[k + 'File']) window.fx.fileUrl(m[k + 'File']).then(u => { if (!u) return; const au = new Audio(u); au.volume = Math.min(1, vol); au.play().catch(() => {}); });
      };
      play.onclick = preview;
      const sel = selectCtl(opts, cur(), v => {
        if (/^c\d+$/.test(v) && isK) { m[k + 'Mode'] = 'clip'; m[k + 'Clip'] = +v.slice(1); } else if (v === 'custom' || v === 'off') m[k + 'Mode'] = v; else { m[k + 'Mode'] = 'synth'; m[k + 'Preset'] = v; }
        save(); if (v === 'custom' || v === 'off') rerender(); else preview();
      });
      const l1 = el('div', 'l1'), tx = el('div', 'tx'); tx.append(txt('div', 'lab', label), txt('div', 'desc', desc));
      const on = el('button', 'chk' + (m[k + 'On'] !== false ? ' on' : ''), ico('check')); on.title = 'Включить или выключить этот звук';
      on.onclick = () => { m[k + 'On'] = !(m[k + 'On'] !== false); on.classList.toggle('on', m[k + 'On']); box.classList.toggle('dis', !m[k + 'On']); save(); };
      if (m[k + 'On'] === false) box.classList.add('dis');
      l1.append(on, play, tx, sel); box.append(l1);
      if (m[k + 'Mode'] === 'custom') box.append(renderField({ t: 'file', key: k + 'File', label: 'Файл' }, m, rerender));
      if (m[k + 'Mode'] !== 'off') {
        const vv = el('span', 'v'), l2 = el('div', 'l2'); l2.append(txt('span', 'vl', 'Громкость'), sliderInput({ min: 0, max: 1, step: 0.05, fmt: pct }, m[k + 'Vol'] ?? 1, x => { m[k + 'Vol'] = x; save(); }, vv), vv);
        const rng = l2.querySelector('.rng'); rng.onchange = preview; box.append(l2);
      }
      pad.append(box);
    }
    const all = el('div', 'btns'), pa = el('button', 'btn', ico('play') + 'Прослушать все');
    pa.onclick = () => { let i = 0; for (const [k] of EVS) { if (m[k + 'Mode'] === 'off') continue; setTimeout(() => { const mode = m[k + 'Mode']; if (mode === 'synth') window.FXSounds.play(k, m[k + 'Preset'], (S.volume ?? 0.7) * (m[k + 'Vol'] ?? 1)); }, i++ * 1100); } };
    all.append(pa); pad.append(all);
  },

  econai(pad, m) {
    if (m.ai === false) return;
    const say = el('div', 'note'); say.style.display = 'none';
    const b = el('button', 'btn ghost', ico('play') + 'Проверить ИИ');
    b.onclick = async () => { b.disabled = true; say.style.display = ''; say.style.color = ''; say.textContent = 'Запрос…'; const r = await window.fx.aiTest(); b.disabled = false; say.style.color = r.ok ? '#3bdc75' : '#ff8a8a'; say.textContent = r.ok ? r.text : r.error; };
    const w = el('div', 'btns'); w.append(b); pad.append(w, say);
  },
  tipsai(pad, m) {
    if (!m.aiOn) return;
    const say = el('div', 'note'); say.style.display = 'none';
    const b = el('button', 'btn ghost', ico('play') + 'Проверить Groq');
    b.onclick = async () => { b.disabled = true; say.style.display = ''; say.style.color = ''; say.textContent = 'Запрос…'; const r = await window.fx.aiTest(); b.disabled = false; say.style.color = r.ok ? '#3bdc75' : '#ff8a8a'; say.textContent = r.ok ? r.text : r.error; };
    const w = el('div', 'btns'); w.append(b); pad.append(w, say);
  },
  localsrv(pad) {
    const st = el('div', 'note'), say = el('div', 'note'); say.style.display = 'none';
    const go = el('button', 'btn', ico('play') + 'Запустить сервер'), rs = el('button', 'btn ghost', ico('reset') + 'Применить настройки'), stop = el('button', 'btn ghost', ico('x') + 'Остановить'), con = el('button', 'btn ghost', 'Подключиться');
    const paint = on => { st.textContent = on ? 'Сервер запущен. Подождите около минуты, пока загрузится карта, и нажмите «Подключиться». Если поменяли настройки, нажмите «Применить настройки»' : 'Сервер остановлен'; st.style.color = on ? '#3bdc75' : ''; go.style.display = on ? 'none' : ''; rs.style.display = on ? '' : 'none'; stop.style.display = on ? '' : 'none'; con.style.display = on ? '' : 'none'; };
    const msg = (t, bad) => { say.style.display = ''; say.style.color = bad ? '#ff8a8a' : ''; say.textContent = t; };
    go.onclick = async () => { go.disabled = true; msg('Запуск…'); const r = await window.fx.srvStart({ ...S.modules.localsrv }); go.disabled = false; if (!r.ok) return msg(r.error, true); say.style.display = 'none'; paint(true); };
    rs.onclick = async () => { rs.disabled = true; msg('Перезапускаю сервер с новыми настройками…'); const r = await window.fx.srvRestart({ ...S.modules.localsrv }); rs.disabled = false; if (!r.ok) return msg(r.error, true); say.style.display = 'none'; paint(true); };
    stop.onclick = async () => { await window.fx.srvStop(); paint(false); say.style.display = 'none'; };
    con.onclick = async () => { const r = await window.fx.srvConnect(); msg('Если игра не подключилась сама, откройте консоль CS2 и вставьте: ' + r.cmd + ' (команда уже скопирована)'); };
    window.fx.on('srv-state', s => { paint(s.running); if (s.error) msg(s.error, true); else if (s.exited != null && !s.running) msg('Сервер закрылся (код ' + s.exited + ')'); });
    const w = el('div', 'btns'); w.append(go, rs, stop, con); pad.append(st, w, say); paint(false); window.fx.srvStatus().then(s => paint(s.running));
  },
  boost(pad) {
    const info = el('div', 'note'), warn = el('div', 'warn'); warn.style.display = 'none';
    const say = el('div', 'note'); say.style.display = 'none';
    const show = (t, bad) => { say.style.display = ''; say.style.color = bad ? '#ff8a8a' : '#3bdc75'; say.textContent = t; };
    const refresh = async () => {
      const s = await window.fx.boostStatus();
      if (!s.supported) { info.textContent = 'Boost работает только в Windows'; return; }
      info.textContent = 'CS2: ' + (s.running ? 'запущена' + (s.priority ? ', приоритет ' + s.priority : '') : 'не запущена') + '. План питания: ' + (s.planName || 'неизвестно') + '. Игровая запись Windows: ' + (s.dvr == null ? 'неизвестно' : s.dvr ? 'включена' : 'выключена') + '.';
      const strong = s.cores >= 8 && s.ramGb >= 16;
      warn.style.display = strong ? '' : 'none';
      warn.textContent = strong ? 'У вас мощный компьютер (' + s.cores + ' потоков, ' + s.ramGb + ' ГБ памяти). Выигрыш от этих пунктов будет небольшим, а минусы остаются: нагрев, шум, энергопотребление и возможные помехи стриму. Включайте только то, что действительно нужно.' : '';
    };
    const b1 = el('button', 'btn acc', ico('check') + 'Применить сейчас'), b2 = el('button', 'btn ghost', ico('reset') + 'Вернуть как было'), b3 = el('button', 'btn ghost', ico('play') + 'Проверить состояние');
    b1.onclick = async () => { b1.disabled = true; const r = await window.fx.boostApply(); b1.disabled = false; show(r.error || [...(r.done || []), ...(r.fail || [])].join('. '), !r.ok); refresh(); };
    b2.onclick = async () => { const r = await window.fx.boostRevert(); show(r.error || (r.done && r.done.length ? r.done.join('. ') : 'Возвращать нечего'), !r.ok); refresh(); };
    b3.onclick = refresh;
    window.fx.boostWatch(); refresh();
    const w = el('div', 'btns'); w.append(b1, b2, b3); pad.append(warn, info, w, say);
  },
  autoexec(pad) {
    const say = el('div', 'note'); say.style.display = 'none';
    const show = (t, bad) => { say.style.display = ''; say.style.color = bad ? '#ff8a8a' : '#3bdc75'; say.textContent = t; };
    const b1 = el('button', 'btn acc', ico('check') + 'Записать в autoexec.cfg'), b2 = el('button', 'btn ghost', ico('trash') + 'Убрать блок');
    b1.onclick = async () => { const r = await window.fx.autoexecApply(); r.ok ? show('Записано: ' + r.path + '. Настройки применятся при следующем запуске игры') : show(r.error, true); };
    b2.onclick = async () => { const r = await window.fx.autoexecRemove(); r.ok ? show(r.none ? 'Блока FragFX в файле нет' : 'Блок FragFX удалён из autoexec.cfg') : show(r.error, true); };
    const w = el('div', 'btns'); w.append(b1, b2); pad.append(w, say);
  },
  timer(pad) {
    const b = el('button', 'btn ghost', ico('reset') + 'Сбросить таймер'); b.onclick = () => window.fx.resetTimer();
    const w = el('div', 'btns'); w.append(b); pad.append(w);
  },
  theme(pad, m, rerender) {
    pad.append(row('Акцентный цвет', 'Переключатели, ползунки и значки', colorCtl(S.accent, v => { S.accent = v; applyTheme(); save(); })));
    pad.append(row('Шрифт', 'Применяется к меню и к эффектам в игре', selectCtl(window.FONT_CHOICES, S.font, v => { S.font = v; window.applyFont(S); save(); rerender(); })));
    if (S.font === 'custom') pad.append(row('Файл шрифта', 'TTF, OTF, WOFF или WOFF2', fileCtl(S.fontFile, v => { S.fontFile = v; window.applyFont(S); save(); }, window.fx.pickFont)));
    const c = el('button', 'chk' + (S.blur ? ' on' : ''), ico('check'));
    const g = row('Стеклянная панель', 'Размытие верхней панели при прокрутке', c, 'click'); g.onclick = () => { c.classList.toggle('on'); S.blur = c.classList.contains('on'); applyTheme(); save(); }; pad.append(g);
    { const c2 = el('button', 'chk' + (S.autostart ? ' on' : ''), ico('check')); const g2 = row('Запускать вместе с Windows', 'Программа стартует свёрнутой в трей', c2, 'click'); g2.onclick = () => { c2.classList.toggle('on'); S.autostart = c2.classList.contains('on'); save(); }; pad.append(g2); }
    { const v0 = el('span', 'v'); const s0 = el('div', 'field stack'), t0 = el('div', 'top2'); t0.append(txt('div', 'lab', 'Размер HUD'), v0);
      const d0 = txt('div', 'desc', 'Масштаб всех панелей в игре. Эффекты по центру экрана настраиваются в Kill Effect');
      s0.append(t0, d0, sliderInput({ min: 0.4, max: 1.5, step: 0.05, fmt: v => Math.round(v * 100) + '%' }, S.hudScale ?? 0.65, x => { S.hudScale = x; save(); }, v0)); pad.append(s0); }
    { const eb = el('button', 'btn acc', 'Открыть редактор'); const er = row('Расположение HUD', 'Панели можно перетащить мышью прямо на экране. Меню закроется, пока идёт правка', eb);
      eb.onclick = async () => { const r = await window.fx.editorStart(); if (!r.ok) { eb.textContent = r.error; setTimeout(() => eb.textContent = 'Открыть редактор', 3000); } };
      pad.append(er); }
    pad.append(row('Уровень компьютера', 'Слабый: без анимаций и теней, эффекты в низком разрешении. Средний: эффекты чуть упрощены. Мощный: максимум. Авто выбирает по процессору и экрану', selectCtl([['auto', 'Авто'], ['low', 'Слабый'], ['mid', 'Средний'], ['high', 'Мощный']], S.perf || 'auto', v => { S.perf = v; save(); })));
    { const c3 = el('button', 'chk' + (S.autoHide ? ' on' : ''), ico('check')); const g3 = row('Экономия ресурсов', 'Скрывать окно оверлея, когда на нём ничего не показано', c3, 'click'); g3.onclick = () => { c3.classList.toggle('on'); S.autoHide = c3.classList.contains('on'); save(); }; pad.append(g3); }
    pad.append(row('Открыть меню', 'Работает в том числе в игре', bindChip(() => S.menuKey, v => { S.menuKey = v || 'ShiftRight'; save(); updateHint(); })));
    pad.append(row('Оверлей вкл/выкл', 'Быстро скрыть или показать все эффекты', bindChip(() => S.overlayKey, v => { S.overlayKey = v; save(); updateHint(); })));
    const v = el('span', 'v'); const sl = el('div', 'field stack'), top = el('div', 'top2'); top.append(txt('div', 'lab', 'Громкость'), v); sl.append(top, sliderInput({ min: 0, max: 1, step: 0.05, fmt: pct }, S.volume, x => { S.volume = x; save(); }, v)); pad.append(sl);
    const dsel = el('div'); dsel.style.cssText = 'flex:none'; const dr = row('Монитор с игрой', 'На нём отображаются эффекты', dsel); pad.append(dr);
    window.fx.displays().then(ds => { const s = selectCtl(ds.map(d => [d.i, d.label]), S.display, x => { S.display = parseInt(x, 10); save(); }); s.style.width = '176px'; dsel.append(s); });
  },
  setup(pad) {
    const st = el('div', 'status bad'); st.innerHTML = '<i></i>'; const stt = document.createTextNode('Ищу CS2…'); st.append(stt); pad.append(st);
    pad.append(el('ol', 'steps', '<li>Выберите установку CS2 в списке ниже (если она одна, она уже выбрана).</li><li>Запустите CS2 заново: конфиг игра читает только при запуске.</li><li>Зайдите на любую карту или в тренировку: индикатор CS2 вверху меню станет зелёным.</li>'));
    const list = el('div'); list.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin:10px 0';
    const res = el('div', 'note'); res.style.cssText = 'font-size:11px;white-space:pre-line';
    const draw = async () => {
      const L = await window.fx.cfgList(); list.innerHTML = '';
      const real = L.filter(x => x.exe), any = (real.length ? real : L).some(x => x.installed);
      st.className = 'status ' + (any ? 'ok' : 'bad'); stt.textContent = any ? 'Конфиг установлен' : (L.length ? 'Выберите установку CS2 ниже' : 'Папка CS2 не найдена. Укажите её вручную');
      for (const x of L) {
        const r = el('div', 'field'); r.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid rgba(var(--ink-rgb),.1);border-radius:10px';
        const t = el('div'); t.style.cssText = 'flex:1;min-width:0;font-size:12px;line-height:1.4;overflow-wrap:anywhere';
        t.innerHTML = `<div>${x.dir.replace(/\\game\\csgo\\cfg$/i, '')}</div><div style="opacity:.6;font-size:11px">${x.exe ? 'игра установлена' : 'cs2.exe не найден: возможно, остатки старой установки'} · ${x.installed ? 'конфиг есть' : x.outdated ? 'конфиг устарел' : 'конфига нет'}</div>`;
        const b = el('button', 'btn' + (x.installed ? '' : ' acc'), x.installed ? 'Убрать' : (x.outdated ? 'Обновить' : 'Установить'));
        b.onclick = async () => { b.disabled = true; const r2 = await window.fx.cfgPut(x.dir, !x.installed); res.textContent = r2.ok ? '' : 'Не получилось: ' + r2.error; res.style.color = '#ff8a8a'; draw(); };
        r.append(t, b); list.append(r);
      }
    };
    draw();
    const b2 = el('button', 'btn', 'Указать папку вручную');
    b2.onclick = async () => { const r = await window.fx.installCfg(true); res.style.whiteSpace = 'pre-line'; res.textContent = r.ok ? `Готово: ${r.path}` : `Не получилось: ${r.error}`; res.style.color = r.ok ? '#3bdc75' : '#ff8a8a'; draw(); };
    const b3 = el('button', 'btn', 'Проверить подключение'), dg = el('div', 'note'); dg.style.cssText = 'line-height:1.7;font-size:12px';
    b3.onclick = async () => { b3.disabled = true; dg.textContent = 'Проверяю…'; const r = await window.fx.gsiDiag(); b3.disabled = false; dg.innerHTML = ''; for (const x of r) { const d = el('div'); d.style.color = x.ok ? '#3bdc75' : '#ff8a8a'; d.textContent = (x.ok ? '✓ ' : '✗ ') + x.t; dg.append(d); } draw(); };
    const b4 = el('button', 'btn ghost', 'Запустить мастер заново'); b4.onclick = () => window.showWizard && window.showWizard();
    const btns = el('div', 'btns'); btns.append(b2, b3, b4);
    pad.append(list, btns, res, dg, txt('div', 'note', 'FragFX использует официальный Game State Integration от Valve. Память игры не читается, в игру ничего не внедряется.'));
  }
};
CUSTOM.support = function (pad) {
  const TG = 'https://t.me/ssllxxxas';
  const info = el('div', 'note'); info.textContent = 'Версия: …'; window.fx.version().then(v => info.textContent = `FragFX ${v} · разработано gDev`);
  const say = el('div', 'note'); say.style.cssText = 'font-size:12px;line-height:1.6;white-space:pre-line';
  const msg = (t, c) => { say.textContent = t; say.style.color = c || ''; };
  const b1 = el('button', 'btn acc', ico('link') + 'Написать в Telegram'), b2 = el('button', 'btn', 'Сообщить о проблеме'), b3 = el('button', 'btn ghost', 'Проверить обновления'), b4 = el('button', 'btn ghost', 'Обновить из файла');
  b4.onclick = async () => { const x = await window.fx.updateFile(); if (!x.ok) msg(x.error, '#ff8a8a'); else msg('Перезапуск…'); };
  b1.onclick = () => window.fx.openExternal(TG);
  b2.onclick = async () => {
    b2.disabled = true; msg('Собираю отчёт…');
    try {
      const v = await window.fx.version(), d = await window.fx.gsiDiag(), mods = Object.entries(S.modules).filter(([, m]) => m.enabled).map(([k]) => k).join(', ');
      const win = (/Windows NT ([\d.]+)/.exec(navigator.userAgent) || [])[1] || '?';
      const txt = ['FragFX ' + v, 'Windows NT ' + win, 'Оверлей: ' + (S.overlayEnabled ? 'вкл' : 'выкл'), 'Модули: ' + mods, '', ...d.map(x => (x.ok ? '[ok] ' : '[!!] ') + x.t)].join('\n');
      await navigator.clipboard.writeText(txt);
      msg('Отчёт скопирован. Вставьте его в сообщение разработчику в Telegram и опишите, что не так. В нём нет паролей, ключей и личных файлов.', '#3bdc75');
      setTimeout(() => window.fx.openExternal(TG), 600);
    } catch (e) { msg('Не удалось собрать отчёт: ' + (e.message || e), '#ff8a8a'); }
    b2.disabled = false;
  };
  b3.onclick = async () => {
    msg('Проверяю…'); const r = await window.fx.updateCheck();
    if (!r.ok) return msg(r.error, '#ff8a8a');
    if (!r.newer) return msg(`Установлена последняя версия (${r.current})`, '#3bdc75');
    msg(`Доступна версия ${r.latest}. Сейчас ${r.current}`); b3.className = 'btn acc'; b3.textContent = `Обновить до ${r.latest}`;
    b3.onclick = async () => { msg('Скачиваю. Программа перезапустится сама…'); const x = await window.fx.updateInstall(r.url); if (!x.ok) msg(x.error, '#ff8a8a'); };
  };
  const bt = el('div', 'btns'); bt.append(b1, b2, b3, b4);
  pad.append(info, bt, say, txt('div', 'note', 'FragFX независимая программа и не связана с Valve. Она получает данные только через официальный Game State Integration, ничего не читает из памяти игры и не вмешивается в неё. Читов в ней нет.'));
};
const MAPS = { de_mirage: 'Mirage', de_inferno: 'Inferno', de_dust2: 'Dust II', de_nuke: 'Nuke', de_ancient: 'Ancient', de_anubis: 'Anubis', de_vertigo: 'Vertigo', de_overpass: 'Overpass', de_train: 'Train', cs_office: 'Office', cs_italy: 'Italy' };
const mapName = m => MAPS[m] || (m || '—').replace(/^(de|cs|ar|dm)_/, '').replace(/^\w/, c => c.toUpperCase());
const modeName = m => ({ competitive: 'Соревновательный', premier: 'Премьер', casual: 'Обычный', wingman: 'Напарники', deathmatch: 'Бой насмерть', gungameprogressive: 'Arms Race' })[m] || m || '';

function paintStatus() {
  for (const [id, key] of [['obsStatus', 'obs'], ['discordStatus', 'discord']]) {
    const e = document.getElementById(id); if (!e) continue;
    const s = status[key], enabled = S.modules[key].enabled;
    e.className = 'status ' + (s.ok ? 'ok' : enabled ? 'bad' : '');
    e.innerHTML = '<i></i>'; e.append(enabled ? s.text : 'Модуль выключен');
  }
}

// ---------------- График ----------------
function drawChart(cv, tip, data) {
  const d = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (!W) return;
  cv.width = W * d; cv.height = H * d;
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  const pl = 30, pr = 34, pt = 10, pb = 22, w = W - pl - pr, h = H - pt - pb;
  const maxKd = Math.max(2, Math.ceil(Math.max(...data.map(x => x.kd)) * 2) / 2);
  const acc = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#7B83FF';
  const n = data.length, step = w / Math.max(n, 1);
  const X = i => pl + step * i + step / 2, Y = v => pt + h - (v / maxKd) * h;
  c.font = '11px "Manrope Variable", Segoe UI'; c.fillStyle = 'rgba(220,232,255,.45)'; c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1;
  for (let k = 0; k <= 4; k++) {
    const v = maxKd * k / 4, y = Y(v);
    c.beginPath(); c.moveTo(pl, y); c.lineTo(W - pr, y); c.stroke();
    c.textAlign = 'right'; c.fillText(v.toFixed(1), pl - 6, y + 4);
    c.textAlign = 'left'; c.fillText(Math.round(100 * k / 4) + '%', W - pr + 6, y + 4);
  }
  const bw = Math.min(26, step * 0.55);
  data.forEach((x, i) => { const bh = (x.hsp / 100) * h; c.fillStyle = 'rgba(59,216,255,.28)'; roundRect(c, X(i) - bw / 2, pt + h - bh, bw, bh, 4); c.fill(); });
  c.setLineDash([4, 4]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(pl, Y(1)); c.lineTo(W - pr, Y(1)); c.stroke(); c.setLineDash([]);
  const g = c.createLinearGradient(0, pt, 0, pt + h); g.addColorStop(0, acc + '55'); g.addColorStop(1, acc + '00');
  c.beginPath(); data.forEach((x, i) => i ? c.lineTo(X(i), Y(x.kd)) : c.moveTo(X(i), Y(x.kd)));
  c.lineTo(X(n - 1), pt + h); c.lineTo(X(0), pt + h); c.closePath(); c.fillStyle = g; c.fill();
  c.beginPath(); data.forEach((x, i) => i ? c.lineTo(X(i), Y(x.kd)) : c.moveTo(X(i), Y(x.kd)));
  c.strokeStyle = acc; c.lineWidth = 2.2; c.lineJoin = 'round'; c.stroke();
  data.forEach((x, i) => { c.beginPath(); c.arc(X(i), Y(x.kd), 3.4, 0, Math.PI * 2); c.fillStyle = x.result === 'win' ? '#3BFFA0' : x.result === 'loss' ? '#FF4D5E' : '#FFD23B'; c.fill(); c.strokeStyle = 'rgba(10,22,38,.9)'; c.lineWidth = 1.5; c.stroke(); });
  c.fillStyle = 'rgba(220,232,255,.45)'; c.textAlign = 'center';
  const every = Math.ceil(n / 10);
  data.forEach((x, i) => { if (i % every === 0) c.fillText(mapName(x.map).slice(0, 7), X(i), H - 6); });
  cv.onmousemove = e => {
    const r = cv.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.floor((e.clientX - r.left - pl) / step))), x = data[i]; if (!x) return;
    tip.style.display = 'block'; tip.textContent = `${mapName(x.map)} ${x.my}:${x.enemy} • K/D ${x.kd.toFixed(2)} • HS ${Math.round(x.hsp)}%`;
    tip.style.left = Math.min(W - tip.offsetWidth - 4, Math.max(4, X(i) - tip.offsetWidth / 2)) + 'px'; tip.style.top = Math.max(0, Y(x.kd) - 34) + 'px';
  };
  cv.onmouseleave = () => tip.style.display = 'none';
}
function roundRect(c, x, y, w, h, r) { r = Math.min(r, h / 2, w / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

// ---------------- Карточка ----------------
function weaponColor(w) {
  const m = S.modules.weapons; if (!m.enabled) return null;
  if (m.overrides[w]) return m.overrides[w];
  return w === 'weapon_awp' ? m.colors.sniper : null;
}
function card(def) {
  const m = S.modules[def.id];
  const isOn = def.noToggle ? true : !!m.enabled;
  const c = el('div', 'card' + (isOn ? ' on' : '')); c.dataset.id = def.id;
  const head = el('div', 'head');
  head.append(el('span', 'mi', ico(def.icon)), txt('h3', '', def.title));
  const star = el('button', 'star' + (S.favorites.includes(def.id) ? ' on' : ''), ico('star')); star.title = 'В избранное';
  star.onclick = e => { e.stopPropagation(); const i = S.favorites.indexOf(def.id); if (i >= 0) S.favorites.splice(i, 1); else S.favorites.push(def.id); star.classList.toggle('on'); save(); if (mode === 'fav') render(); };
  head.append(star);
  if (!def.noToggle) {
    head.append(bindChip(() => m.bind, v => { m.bind = v; save(); }));
    const tog = el('button', 'tog' + (isOn ? ' on' : '')); tog.title = 'Включить или выключить модуль';
    tog.onclick = e => { e.stopPropagation(); m.enabled = !m.enabled; tog.classList.toggle('on', m.enabled); c.classList.toggle('on', m.enabled); save(); paintStatus(); closePop(); };
    head.append(tog); head.style.cursor = 'pointer';
    head.onclick = e => { if (e.target === head || e.target.tagName === 'H3') tog.click(); };
  }
  c.append(head);
  const body = el('div', 'body'), inner = el('div', 'inner'), pad = el('div', 'pad');
  inner.append(pad); body.append(inner); c.append(body);
  const fill = () => {
    closePop(); pad.innerHTML = '';
    for (const f of def.fields) {
      if (f.show && !f.show(m)) continue;
      pad.append(renderField(f, m, fill));
    }
    if (def.custom) CUSTOM[def.custom](pad, m, fill);
    if (def.tests) {
      const btns = el('div', 'btns');
      for (const [label, ev] of def.tests) {
        const b = el('button', 'btn ghost', ico('play') + label);
        b.onclick = () => { const e = typeof ev === 'function' ? ev() : { ...ev }; if (e.type === 'kill') { e.roundKills = 1; e.color = e.weapon ? weaponColor(e.weapon) : null; } window.fx.test(e); };
        btns.append(b);
      }
      if (!def.noToggle) { const r = el('button', 'btn ghost', ico('reset') + 'Сбросить'); r.title = 'Вернуть настройки модуля по умолчанию'; r.onclick = async () => { S = await window.fx.resetModule(def.id); render(); }; btns.append(r); }
      pad.append(btns);
    }
  };
  fill();
  return c;
}

// ---------------- Отрисовка ----------------
let colsNow = 0;
const colCount = () => Math.max(1, Math.min(3, Math.floor(($('#view').clientWidth + 12) / 312)));
let animNext = false, barsDone = false;
function render() {
  const anim = animNext; animNext = false; barsDone = false;
  closePop(); closeMenu(); statsHooks.clear();
  const view = $('#view'), scroll = view.scrollTop; view.innerHTML = ''; view.classList.remove('enter');
  document.querySelectorAll('.cats button').forEach(b => b.classList.toggle('active', mode === 'cat' && b.dataset.cat === cat));
  $('#favBtn').classList.toggle('active', mode === 'fav');
  let defs, title = null;
  if (mode === 'search') {
    const q = query.toLowerCase();
    defs = MODULES.filter(d => (d.title + ' ' + d.keys + ' ' + d.fields.map(f => f.label || '').join(' ')).toLowerCase().includes(q));
    title = `Результаты поиска: ${query}`;
  } else if (mode === 'fav') { defs = MODULES.filter(d => S.favorites.includes(d.id)); title = 'Избранное'; }
  else defs = MODULES.filter(d => d.cat === cat);
  if (title) view.append(txt('div', 'view-title', title));
  if (!defs.length) { view.append(txt('div', 'empty', mode === 'fav' ? 'Нажмите ★ на карточке модуля, чтобы добавить его сюда.' : 'Ничего не найдено. Попробуйте другое слово.')); return; }
  const stats = mode === 'cat' && cat === 'stats';
  const wrap = el('div', stats ? 'grid2' : 'cols'); let fullCard = null;
  if (stats) {
    // две независимые колонки: узкие карточки лежат рядом друг с другом, не разъезжаясь по строкам
    const L = el('div', 'col'), R = el('div', 'col');
    defs.forEach(d => (['goals', 'timer'].includes(d.id) ? L : R).append(card(d)));
    wrap.append(L, R);
  }
  else {
    // Колонки заданы заранее: при включении и выключении модуля карточки не переезжают между ними
    const n = colCount(); colsNow = n;
    const columns = Array.from({ length: n }, () => el('div', 'col'));
    defs.forEach((d, i) => columns[i % n].append(card(d)));
    columns.forEach(c => wrap.append(c));
  }
  view.append(wrap);
  if (anim) { view.classList.add('enter'); view.querySelectorAll('.card').forEach((c, i) => c.style.setProperty('--i', Math.min(i, 8))); }
  view.scrollTop = mode === 'cat' ? 0 : scroll;
}

function buildCats() {
  const nav = $('#cats');
  for (const c of CATS) {
    const b = el('button', '', ico(c.icon)); b.dataset.cat = c.id; b.title = c.name; b.append(txt('span', '', c.name));
    b.onclick = () => { if (mode === 'cat' && cat === c.id) return; animNext = true; mode = 'cat'; cat = c.id; query = ''; $('#search').value = ''; $('#searchBox').classList.remove('open'); render(); };
    nav.append(b);
  }
}
function hexRgb(h) { h = fullHex(h); return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', '); }
const mixHex = (a, b, t) => { const x = hexRgb(a).split(', ').map(Number), y = hexRgb(b).split(', ').map(Number); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
let wallKey = '', wallMsg = '';
function setWallStatus(msg, bad) { if (msg !== undefined) wallMsg = msg ? [msg, !!bad] : ''; const e = document.getElementById('wallStatus'); if (!e) return; e.textContent = wallMsg ? wallMsg[0] : ''; e.classList.toggle('bad', !!(wallMsg && wallMsg[1])); }
const YT = /(?:(?:youtube(?:-nocookie)?\.com|music\.youtube\.com)\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/i;
// приводит ссылку к виду, который понимает программа: YouTube в любом написании, прямая ссылка на файл или картинку
function normWallLink(v) {
  v = (v || '').trim().replace(/^["'<]+|[>"']+$/g, '');
  if (!v) return { src: '' };
  if (/^[\w-]{11}$/.test(v) && /\d|[A-Z_-]/.test(v)) return { src: 'https://www.youtube.com/watch?v=' + v, note: 'Принял как ID видео YouTube' };
  if (!/^[a-z][\w+.-]*:\/\//i.test(v) && /^(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be)\//i.test(v)) v = 'https://' + v;
  const m = YT.exec(v); if (m) return { src: 'https://www.youtube.com/watch?v=' + m[1] };
  if (/^https?:\/\//i.test(v)) {
    if (/youtube\.com|youtu\.be/i.test(v)) return { src: '', bad: 'В ссылке YouTube не нашёл видео. Нужна ссылка на конкретный ролик, не на канал или плейлист' };
    return { src: v };
  }
  return { src: '', bad: 'Это не ссылка. Вставьте адрес, который начинается с https://' };
}
// Видео-обои рисуются в маленький canvas с ограничением кадров: программа работает без GPU,
// и полноразмерное видео с размытием в окне просто тормозило бы
let wallRaf = 0, wallVid = null;
function stopWallLoop() { if (wallRaf) { cancelAnimationFrame(wallRaf); wallRaf = 0; } if (wallVid) wallVid.pause(); }
function startWallLoop() {
  if (!wallVid || document.hidden) return;
  wallVid.play().catch(() => {});
  if (wallRaf) return;
  const cv = $('#wall canvas'); if (!cv) return;
  const ctx = cv.getContext('2d', { alpha: false }), STEP = 1000 / 30; let last = 0; ctx.imageSmoothingQuality = 'high';
  const tick = t => {
    wallRaf = requestAnimationFrame(tick);
    if (t - last < STEP || wallVid.readyState < 2) return; last = t;
    const vw = wallVid.videoWidth || 16, vh = wallVid.videoHeight || 9, bl = S.theme.wall.blur || 0, k = Math.min(1, 1280 / Math.max(vw, vh) / (1 + bl / 10)); // качество близко к исходному; сильнее сжимаем только при явном размытии обоев
    const w = Math.max(160, Math.round(vw * k)), h = Math.max(90, Math.round(vh * k));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    ctx.drawImage(wallVid, 0, 0, w, h);
  };
  wallRaf = requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopWallLoop(); else startWallLoop(); });
async function applyWall() {
  const W = S.theme.wall, box = document.getElementById('wall'), root = document.documentElement.style;
  root.setProperty('--wd', W.dim); root.setProperty('--wb', (W.blur || 0) + 'px');
  document.body.classList.toggle('hasw', !!W.src);
  if (wallKey === W.src) return; wallKey = W.src; stopWallLoop(); wallVid = null; box.innerHTML = '';
  document.body.classList.remove('wvid');
  if (!W.src) { setWallStatus(''); return; }
  const web = /^https?:/i.test(W.src), yt = web && YT.exec(W.src);
  let node;
  const playFile = url => {
    const v = el('video'); v.className = 'src'; v.src = url; v.loop = true; v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.onerror = () => setWallStatus('Не удалось открыть видео. Попробуйте mp4 (H.264)', true);
    wallVid = v; const c = el('canvas'); box.append(v, c);
    document.body.classList.add('wvid'); setTimeout(startWallLoop, 0); return c;
  };
  if (yt) {
    setWallStatus('Скачиваю видео с YouTube… это займёт до минуты');
    const key = W.src, r = await window.fx.wallYt(yt[1]);
    if (wallKey !== key) return;
    if (!r.ok) { setWallStatus('Не удалось получить видео: ' + r.error, true); return; }
    node = playFile(await window.fx.fileUrl(r.file)); setWallStatus('Обои: видео YouTube (сохранено на компьютере, интернет не нужен)');
  } else {
    const url = web ? W.src : await window.fx.fileUrl(W.src);
    if (wallKey !== W.src) return;
    if (/\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i.test(W.src)) { node = playFile(url); setWallStatus('Обои: видео (30 кадров/с)'); }
    else { node = el('img'); node.src = url; node.onerror = () => setWallStatus('Не удалось открыть картинку', true); setWallStatus('Обои: картинка'); }
  }
  box.append(node);
  if (wallVid) startWallLoop();
}
function applyTheme() {
  { const T = S.theme, r = document.documentElement.style;
    r.setProperty('--bg', T.bg); r.setProperty('--card', T.card); r.setProperty('--field', T.field); r.setProperty('--text', T.text); r.setProperty('--muted', T.muted);
    r.setProperty('--ink-rgb', hexRgb(T.text)); r.setProperty('--card-rgb', hexRgb(T.card)); r.setProperty('--pop', mixHex(T.card, T.text, 0.06)); r.setProperty('--r', T.radius + 'px');
    r.setProperty('--gb', T.gBlur + 'px'); r.setProperty('--ga', T.gAlpha); r.setProperty('--gs', T.gShine); r.setProperty('--gsat', T.gSat);
    document.body.classList.toggle('lg', !!T.glass); applyWall(); }
  document.documentElement.style.setProperty('--acc', S.accent);
  document.documentElement.style.setProperty('--acc-rgb', hexRgb(S.accent));
  document.body.classList.toggle('glass', !!S.blur);
  $('#overlayBtn').classList.toggle('off', !S.overlayEnabled);
  $('#overlayBtn').title = S.overlayEnabled ? 'Оверлей включён. Нажмите, чтобы выключить' : 'Оверлей выключен. Нажмите, чтобы включить';
  window.applyFont(S);
}
function updateHint() { $('#hint').textContent = `Меню: ${keyName(S.menuKey)}` + (S.overlayKey ? ` • Оверлей: ${keyName(S.overlayKey)}` : ''); }

// ---------------- События ----------------
addEventListener('resize', () => { if (colsNow && colCount() !== colsNow && !bindCancel) render(); });
$('#search').addEventListener('input', e => { query = e.target.value.trim(); mode = query ? 'search' : 'cat'; render(); });
$('#searchBox').onclick = () => { $('#searchBox').classList.add('open'); $('#search').focus(); };
$('#search').addEventListener('blur', () => { if (!query) $('#searchBox').classList.remove('open'); });
$('#favBtn').onclick = () => { animNext = true; mode = mode === 'fav' ? 'cat' : 'fav'; render(); };
$('#overlayBtn').onclick = () => { S.overlayEnabled = !S.overlayEnabled; applyTheme(); save(); };
document.querySelectorAll('[data-win]').forEach(b => b.onclick = () => window.fx.win(b.dataset.win));
addEventListener('keydown', e => {
  if (e.ctrlKey && e.code === 'KeyF') { e.preventDefault(); $('#searchBox').click(); }
  if (e.code === 'Escape' && !bindCancel) { if (query) { query = ''; $('#search').value = ''; mode = 'cat'; render(); } else window.fx.win('close'); }
});
let lastGsi = 0;
window.fx.on('gsi-status', s => { lastGsi = s.at; const g = $('#gsi'); g.classList.add('on'); g.querySelector('span').textContent = s.map ? `CS2 • ${mapName(s.map)}` : 'CS2 • меню'; });
setInterval(() => { if (lastGsi && Date.now() - lastGsi > 30000) { $('#gsi').classList.remove('on'); $('#gsi span').textContent = 'CS2'; } }, 5000);
window.fx.on('settings', s => { S = s; applyTheme(); updateHint(); render(); });
window.fx.on('stats', s => { STATS = s; statsHooks.forEach(f => f()); });
window.fx.on('discord-status', s => { status.discord = s; paintStatus(); });
window.fx.on('obs-status', s => { status.obs = s; paintStatus(); });
window.fx.on('menu-hidden', stopWallLoop);
window.fx.on('wall-status', t => setWallStatus(t));
window.fx.on('menu-shown', () => { const sh = document.querySelector('.shell'); sh.classList.remove('pop'); void sh.offsetWidth; sh.classList.add('pop'); startWallLoop(); window.fx.stats().then(s => { STATS = s; statsHooks.forEach(f => f()); }); });

(async () => {
  S = await window.fx.getSettings();
  STATS = await window.fx.stats();
  const stt = await window.fx.status(); status.discord = stt.discord; status.obs = stt.obs;
  buildCats(); applyTheme(); updateHint(); render();
  if (!S.wizardDone && window.showWizard) window.showWizard();
})();

window.addEventListener('message', e => {
  if (e.origin !== location.origin || !e.data || !e.data.fxPreset) return;
  const p = THEME_PRESETS.find(x => x.id === e.data.fxPreset); if (!p || !S) return;
  Object.assign(S.theme, { bg: p.bg, card: p.card, field: p.field, text: p.text, muted: p.muted, preset: p.id });
  S.accent = p.acc; applyTheme(); try { render(); } catch (_) {}
});
