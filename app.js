// Демо HUD: макет в браузере. Разработано gDev.
const EN = document.documentElement.lang === 'en';
const LG = EN ? { loc: 'en-US', mb: ' MB', dot: '.', dl: /^Download( from GitHub| for Windows)?$/, dlw: 'Download ', gh: ' from GitHub', win: ' for Windows', last: 'Latest release: ', last2: '. The FragFX.exe file is in the Assets section of the release page.', cmp: 'Compare the value with the command result. They must match completely.', copy: 'Copy', copied: 'Copied', nohash: 'not given in this release', fail: 'could not load, see the release page', rel: 'Release ' }
  : { loc: 'ru-RU', mb: ' МБ', dot: ',', dl: /^Скачать( с GitHub| для Windows)?$/, dlw: 'Скачать ', gh: ' с GitHub', win: ' для Windows', last: 'Последний релиз: ', last2: '. Файл FragFX.exe находится в разделе Assets страницы релиза.', cmp: 'Сравните значение с результатом команды. Они должны совпасть полностью.', copy: 'Копировать', copied: 'Скопировано', nohash: 'не указана в этом релизе', fail: 'не удалось загрузить, смотрите страницу релиза', rel: 'Релиз ' };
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
      if (!j || !j.tag_name) { failVerify(); return; }
      document.querySelectorAll('.btn-main[data-dl]').forEach(a => { a.textContent = a.textContent.replace(LG.dl, LG.dlw + j.tag_name + (/GitHub/.test(a.textContent) ? LG.gh : LG.win)); });
      const v = document.getElementById('dlver'); if (v) v.textContent = LG.last + j.tag_name + LG.last2;
      const vt = document.getElementById('vnowTag'); if (vt) vt.textContent = j.tag_name;
      if (document.getElementById('vf')) fillVerify(j);
    }).catch(() => { failVerify(); });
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

// проверка файла: данные из последнего релиза GitHub
function failVerify() { const h = document.getElementById('vfHash'); if (h) h.textContent = LG.fail; }
function fillVerify(j) {
  const $ = id => document.getElementById(id);
  const a = (j.assets || []).find(x => /\.exe$/i.test(x.name)) || (j.assets || [])[0];
  $('vfVer').textContent = j.tag_name || '—';
  if (j.published_at) $('vfDate').textContent = new Date(j.published_at).toLocaleDateString(LG.loc, { day: 'numeric', month: 'long', year: 'numeric' });
  if (a && a.size) $('vfSize').textContent = (a.size / 1048576).toFixed(1).replace('.', LG.dot) + LG.mb;
  const h = a && a.digest && /^sha256:/i.test(a.digest) ? a.digest.slice(7).toUpperCase() : '';
  if (h) {
    $('vfHash').textContent = h; $('vfNote').textContent = LG.cmp;
    $('vfVt').href = 'https://www.virustotal.com/gui/file/' + h.toLowerCase();
    const b = $('vfCopy'); b.hidden = false;
    b.onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(h) : Promise.reject()).then(() => { b.textContent = LG.copied; setTimeout(() => b.textContent = LG.copy, 1600); }).catch(() => {}); };
  } else $('vfHash').textContent = LG.nohash;
}

// страница «Версии»: даты и ссылки из релизов GitHub
(function () {
  const kf = document.getElementById('kf'); if (!kf) return;
  fetch('https://api.github.com/repos/gdev49df/fragfx/releases?per_page=40', { headers: { Accept: 'application/vnd.github+json' } })
    .then(r => r.ok ? r.json() : null).then(list => {
      if (!list) return;
      kf.querySelectorAll('.kf-row').forEach(row => {
        const v = row.dataset.v, rel = list.find(r => r.tag_name && r.tag_name.replace(/^v/, '').indexOf(v) === 0);
        if (!rel) return;
        const m = row.querySelector('.kf-meta');
        const d = rel.published_at ? new Date(rel.published_at).toLocaleDateString(LG.loc, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
        const a = document.createElement('a'); a.href = rel.html_url; a.rel = 'noopener'; a.textContent = LG.rel + rel.tag_name;
        m.textContent = d ? d + ' · ' : ''; m.append(a);
      });
    }).catch(() => {});
})();

// схема пути данных: пакет пробегает один раз при появлении
(function () {
  const f = document.querySelector('.flow'); if (!f) return;
  if (!('IntersectionObserver' in window)) { f.classList.add('go'); return; }
  new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { f.classList.add('go'); ob.disconnect(); } }, { threshold: 0.4 }).observe(f);
})();

(function () {
  var s = document.getElementById('fqS'); if (!s) return;
  var none = document.getElementById('fqNone');
  s.addEventListener('input', function () {
    var q = s.value.trim().toLowerCase(), any = false;
    document.querySelectorAll('.fqg').forEach(function (g) {
      var shown = 0;
      g.querySelectorAll('details').forEach(function (d) {
        var ok = !q || d.textContent.toLowerCase().indexOf(q) > -1;
        d.hidden = !ok; if (ok) { shown++; d.open = !!q && shown < 4; }
      });
      g.hidden = !shown; if (shown) any = true;
    });
    none.hidden = any;
  });
})();

// переключатель тем над демо меню
(function () {
  const box = document.getElementById('tsw'); if (!box) return;
  const fr = document.querySelector('#dm iframe');
  const send = id => { try { fr.contentWindow.postMessage({ fxPreset: id }, location.origin); } catch (_) {} };
  box.addEventListener('click', e => {
    const b = e.target.closest('.tsw-b'); if (!b) return;
    box.querySelectorAll('.tsw-b').forEach(x => x.classList.toggle('on', x === b));
    send(b.dataset.p);
  });
})();

// видео на сайте (.fxv): играет, пока видно на экране; пауза по кнопке
(function () {
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('.fxv'), function (fig) {
    var v = fig.querySelector('video'), b = fig.querySelector('.fxv-btn'), box = fig.querySelector('.fxv-box');
    if (!v) return;
    var user = false;
    function st() { if (box) box.classList.toggle('paused', v.paused); }
    function play() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    v.addEventListener('play', st); v.addEventListener('pause', st);
    if (b) b.addEventListener("click", function () { user = true; if (v.paused) play(); else v.pause(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { if (!rm && !user) play(); } else if (!v.paused) v.pause(); }); }, { threshold: 0.35 }).observe(v);
    } else if (!rm) play();
    st();
  });
})();

// глобальные анимации: появление блоков при прокрутке и полоса прогресса
(function () {
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rm || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var sel = 'main h2, main .sub, main .lead, main .h-sub, main .fgrp, main .fqg, main .lk, main .tl li, main .info, main .dl-card, main .vt, main .fxv, main .vnow, main .shot, main .steps li, main .split > *, main table, main .faq-i, main details';
  var els = Array.prototype.filter.call(document.querySelectorAll(sel), function (e) { return !e.closest('.hero') && !e.closest('#demo'); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) {
    var sib = e.parentElement ? Array.prototype.indexOf.call(e.parentElement.children, e) : 0;
    e.style.setProperty('--d', Math.min(sib, 5) * 70 + 'ms'); e.classList.add('rv'); io.observe(e);
  });
  var bar = document.createElement('div'); bar.id = 'sp'; document.body.appendChild(bar);
  var tk = 0;
  function upd() { tk = 0; var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; }
  addEventListener('scroll', function () { if (!tk) tk = requestAnimationFrame(upd); }, { passive: true }); upd();
})();
