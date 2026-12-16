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
  const kill = () => {
    if (dead) return;
    hint.classList.add('off');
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
  $('kill').onclick = kill; $('dmg').onclick = dmg; $('rnd').onclick = round;
  }

  // подпись кнопок скачивания: номер последней версии, если релиз уже опубликован
  fetch('https://api.github.com/repos/gdev49df/fragfx/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(r => r.ok ? r.json() : null).then(j => {
      if (!j || !j.tag_name) return;
      document.querySelectorAll('.btn-main[data-dl]').forEach(a => { a.textContent = a.textContent.replace(/^Скачать( с GitHub| для Windows)?$/, 'Скачать ' + j.tag_name + (/GitHub/.test(a.textContent) ? ' с GitHub' : ' для Windows')); });
      const v = document.getElementById('dlver'); if (v) v.textContent = 'Последний релиз: ' + j.tag_name + '. Файл FragFX.exe находится в разделе Assets страницы релиза.';
    }).catch(() => {});
})();
