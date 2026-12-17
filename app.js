// Демо HUD: макет в браузере. Разработано gDev.
(function () {
  const $ = id => document.getElementById(id);
  if ($('demo')) demo_init();
  function demo_init() {
  const demo = $('demo'), xh = $('xhair'), ann = $('ann'), vig = $('vig'), hint = $('hint'), death = $('death');
  const LABELS = ['First Blood', 'Double Kill', 'Triple Kill', 'Killing Spree', 'Rampage'];
  let kills = 0, hp = 100, dead = false;

  const retrigger = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const paint = () => {
    $('hpn').textContent = hp; $('kc').textContent = kills;
    const b = $('hpbar'); b.style.width = hp + '%'; b.classList.toggle('low', hp <= 30);
    $('dsum').textContent = 'Убийств: ' + kills;
    death.classList.toggle('on', dead);
  };
  const kill = (auto) => {
    if (dead) return;
    if (auto !== true) hint.classList.add('off');
    kills = kills >= 5 ? 1 : kills + 1;
    xh.classList.remove('ace');
    retrigger(xh, 'hit'); retrigger(vig, 'on');
    ann.textContent = LABELS[kills - 1]; ann.classList.toggle('gold', kills === 5); retrigger(ann, 'on');
    if (kills === 5) { xh.classList.add('ace'); void xh.offsetWidth; }
    paint();
  };
  const dmg = () => {
    if (dead) return;
    hint.classList.add('off');
    hp = Math.max(0, hp - 35);
    if (hp === 0) dead = true;
    paint();
  };
  const round = () => { kills = 0; hp = 100; dead = false; ann.classList.remove('on'); paint(); };

  demo.addEventListener('pointerdown', e => { e.preventDefault(); kill(); });
  demo.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); kill(); } });
  // сам играет, пока на макет никто не нажимал: серия убийств, урон, новый раунд
  let lastUser = 0, step = 0, seen = true;
  const mark = () => { lastUser = Date.now(); };
  ['pointerdown', 'keydown'].forEach(t => demo.addEventListener(t, mark));
  document.querySelector('.demo-ctl').addEventListener('click', mark);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; }).observe(demo);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
    if (!seen || document.hidden || Date.now() - lastUser < 7000) return;
    const seq = ['k', 'k', 'd', 'k', 'k', 'k', 'r'];
    const a = seq[step++ % seq.length];
    if (a === 'k') kill(true); else if (a === 'd') dmg(); else round();
  }, 1700);
  $('kill').onclick = () => kill(); $('dmg').onclick = dmg; $('rnd').onclick = round;
  }

  // подпись кнопок скачивания: номер последней версии, если релиз уже опубликован
  fetch('https://api.github.com/repos/gdev49df/fragfx/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(r => r.ok ? r.json() : null).then(j => {
      if (!j || !j.tag_name) return;
      document.querySelectorAll('.btn-main[data-dl]').forEach(a => { a.textContent = a.textContent.replace(/^Скачать( с GitHub| для Windows)?$/, 'Скачать ' + j.tag_name + (/GitHub/.test(a.textContent) ? ' с GitHub' : ' для Windows')); });
      const v = document.getElementById('dlver'); if (v) v.textContent = 'Последний релиз: ' + j.tag_name + '. Файл FragFX.exe находится в разделе Assets страницы релиза.';
    }).catch(() => {});
})();

// подсветка карточек за курсором
document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));

// до и после: ползунок, один раз при появлении плавно проезжает
(function () {
  const box = document.getElementById('cmp'); if (!box) return;
  const inp = box.querySelector('.cmp-in'), set = v => { box.style.setProperty('--p', v + '%'); inp.value = v; };
  inp.addEventListener('input', () => { box.style.setProperty('--p', inp.value + '%'); touched = true; });
  let touched = false, played = false;
  ['pointerdown', 'keydown'].forEach(t => box.addEventListener(t, () => { touched = true; }));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  new IntersectionObserver((es, ob) => {
    if (!es[0].isIntersecting || played) return; played = true; ob.disconnect();
    const t0 = performance.now(), D = 1500, ease = t => 1 - Math.pow(1 - t, 3);
    const step = now => { if (touched) return; const t = Math.min(1, (now - t0) / D); set(+(96 - 34 * ease(t)).toFixed(1)); if (t < 1) requestAnimationFrame(step); };
    set(96); requestAnimationFrame(step);
  }, { threshold: 0.5 }).observe(box);
})();

// меню программы в браузере: события из iframe рисуются эффектом поверх скриншота
(function () {
  const dm = document.getElementById('dm'); if (!dm) return;
  const fr = dm.querySelector('iframe'), tip = document.getElementById('dmTip');
  let cfg = null, tm = 0, tt = 0;
  const play = (styles, color, a, d) => {
    dm.style.setProperty('--c', color); dm.style.setProperty('--a', a); dm.style.setProperty('--d', d + 'ms');
    dm.classList.remove('go'); dm.className = dm.className.replace(/\bs-\w+/g, '').trim(); void dm.offsetWidth;
    styles.forEach(s => dm.classList.add('s-' + s)); dm.classList.add('go');
    clearTimeout(tm); tm = setTimeout(() => dm.classList.remove('go'), d + 500);
  };
  const mod = id => (cfg && cfg.modules && cfg.modules[id]) || {};
  addEventListener('message', e => {
    if (e.source !== fr.contentWindow || !e.data || !e.data.fragfx) return;
    const t = e.data.fragfx, d = e.data.data;
    if (t === 'ready' || t === 'settings') { cfg = d; return; }
    if (t !== 'test' || !d) return;
    if (d.type === 'kill') { const k = mod('killfx'); if (k.enabled === false) return; play([k.style || 'marker'], d.color || k.color || '#FF3B3B', k.opacity != null ? k.opacity : .55, k.duration || 650); }
    else if (d.type === 'ace') { const k = mod('ace'); if (k.enabled === false) return; play(['edges', 'ring'], k.color || '#FFD24A', k.opacity != null ? k.opacity : .7, 1100); }
    else if (d.type === 'tip' && d.text) { tip.textContent = d.text; tip.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tip.classList.remove('on'), 3200); }
  });
  if ('IntersectionObserver' in window) new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { ob.disconnect(); setTimeout(() => { const k = mod('killfx'); play([k.style || 'marker'], k.color || '#FF3B3B', k.opacity != null ? k.opacity : .55, k.duration || 650); }, 900); } }, { threshold: 0.5 }).observe(dm);
})();

// шапка проявляется, когда страницу прокрутили
(function () {
  const h = document.querySelector('.top'); if (!h) return;
  let on = null;
  const upd = () => { const v = (window.scrollY || document.documentElement.scrollTop) > 12; if (v !== on) { on = v; h.classList.toggle('scrolled', v); } };
  addEventListener('scroll', upd, { passive: true }); upd();
})();
