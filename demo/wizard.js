// Мастер первого запуска. Разработано gDev.
window.showWizard = function () {
  const done = () => { S.wizardDone = true; save(); ov.classList.add('out'); setTimeout(() => ov.remove(), 260); render(); };
  const ov = el('div', 'wiz'), box = el('div', 'wiz-box');
  ov.append(box); document.body.append(ov);
  const MODS = [['killfx', 'Эффекты убийств', 'Вспышка и маркер при убийстве'], ['economy', 'Экономика', 'Деньги и покупки в начале раунда'], ['hpbar', 'Здоровье и броня', 'Компактная полоса у прицела'], ['killcount', 'Счётчик убийств', 'Убийства за раунд'], ['tips', 'Подсказки раунда', 'Короткие напоминания'], ['sounds', 'Звуки событий', 'Озвучка убийств и событий']];
  let step = 0, connectMsg = null;
  const steps = [
    () => ({
      title: 'Добро пожаловать в FragFX',
      body: () => {
        const w = el('div', 'wiz-body');
        w.append(txt('p', '', 'FragFX показывает в Counter-Strike 2 свои эффекты, панели и статистику. За минуту настроим самое важное.'));
        w.append(txt('p', 'wiz-note', 'Программа независимая и не связана с Valve. Она получает данные только через официальную Game State Integration. Ничего не читает из памяти игры и не вмешивается в неё, читов в ней нет.'));
        return w;
      }
    }),
    () => ({
      title: 'Подключение к игре',
      body: () => {
        const w = el('div', 'wiz-body');
        w.append(txt('p', '', 'Чтобы игра передавала данные, нужен небольшой файл настроек в папке CS2. Программа найдёт её сама, а если у вас несколько установок, выберите нужную.'));
        const st = el('div', 'wiz-status'), list = el('div', 'wiz-inst');
        const show = (m, ok) => { st.textContent = m; st.classList.toggle('bad', !ok); connectMsg = [m, ok]; };
        const paint = async auto => {
          let L = await window.fx.cfgList(); list.innerHTML = '';
          const real = L.filter(x => x.exe), pool = real.length ? real : L;
          if (auto && pool.length === 1 && !pool[0].installed) { const r = await window.fx.cfgPut(pool[0].dir, true); if (r.ok) { L = await window.fx.cfgList(); } }
          const ok = (real.length ? L.filter(x => x.exe) : L).some(x => x.installed);
          if (!L.length) show('Папка CS2 не найдена. Нажмите «Указать папку вручную»', false);
          else if (ok) show('Готово. Перезапустите CS2, если она уже запущена', true);
          else show('Выберите установку CS2 ниже', false);
          if (L.length > 1 || (L.length === 1 && !ok)) for (const x of L) {
            const r = el('div', 'wiz-inst-row'), t = el('div', 'wiz-inst-t');
            t.innerHTML = `<div>${x.dir.replace(/\\game\\csgo\\cfg$/i, '')}</div><div class="wiz-note" style="margin:0!important">${x.exe ? 'игра установлена' : 'cs2.exe не найден, возможно старая папка'} · ${x.installed ? 'конфиг есть' : 'конфига нет'}</div>`;
            const b = el('button', 'btn' + (x.installed ? ' ghost' : ' acc'), x.installed ? 'Убрать' : 'Выбрать');
            b.onclick = async () => { b.disabled = true; await window.fx.cfgPut(x.dir, !x.installed); paint(false); };
            r.append(t, b); list.append(r);
          }
        };
        const b2 = el('button', 'btn ghost', 'Указать папку вручную');
        b2.onclick = async () => { const r = await window.fx.installCfg(true); if (r.ok) paint(false); else show(r.error || 'Не получилось', false); };
        w.append(list, st); const bt = el('div', 'btns'); bt.append(b2); w.append(bt);
        show('Ищу CS2…', true); paint(true);
        w.append(txt('p', 'wiz-note', 'Этот шаг можно пропустить и сделать позже: карточка «Connect CS2».'));
        return w;
      }
    }),
    () => ({
      title: 'Что включить',
      body: () => {
        const w = el('div', 'wiz-body'); const list = el('div', 'wiz-list');
        for (const [id, label, desc] of MODS) {
          const c = el('button', 'chk' + (S.modules[id].enabled ? ' on' : ''), ico('check')), r = row(label, desc, c, 'click');
          r.onclick = () => { c.classList.toggle('on'); S.modules[id].enabled = c.classList.contains('on'); save(); }; list.append(r);
        }
        { const c = el('button', 'chk' + (S.overlayEnabled ? ' on' : ''), ico('check')), r = row('Оверлей поверх игры', 'Без него панели в игре не видны', c, 'click'); r.onclick = () => { c.classList.toggle('on'); S.overlayEnabled = c.classList.contains('on'); applyTheme(); save(); }; list.append(r); }
        w.append(list); return w;
      }
    }),
    () => ({
      title: 'Звук и запуск',
      body: () => {
        const w = el('div', 'wiz-body');
        const vv = el('span', 'v'), vr = el('div', 'wiz-vol'); vr.append(txt('span', 'vl', 'Общая громкость'), sliderInput({ min: 0, max: 1, step: 0.05, fmt: pct }, S.volume ?? 0.7, x => { S.volume = x; save(); }, vv), vv);
        w.append(vr);
        const c = el('button', 'chk' + (S.autostart ? ' on' : ''), ico('check')), r = row('Запускать вместе с Windows', 'Программа стартует свёрнутой в трей', c, 'click'); r.onclick = () => { c.classList.toggle('on'); S.autostart = c.classList.contains('on'); save(); };
        w.append(r, txt('p', 'wiz-note', `Меню открывается клавишей ${keyName(S.menuKey)}. Положение панелей в игре можно поменять в редакторе HUD.`));
        return w;
      }
    }),
    () => ({
      title: 'Всё готово',
      body: () => {
        const w = el('div', 'wiz-body'); w.append(txt('p', '', 'Запустите CS2 и зайдите на карту или в тренировку: статус «CS2» вверху меню станет зелёным. Все настройки можно менять в любой момент.'));
        const out = el('div', 'wiz-diag'), b = el('button', 'btn ghost', 'Проверить подключение'); b.onclick = async () => { out.textContent = 'Проверяю…'; const r = await window.fx.gsiDiag(); out.innerHTML = ''; for (const x of r) { const d = el('div'); d.style.color = x.ok ? '#3bdc75' : '#ff8a8a'; d.textContent = (x.ok ? '✓ ' : '✗ ') + x.t; out.append(d); } };
        const bt = el('div', 'btns'); bt.append(b); w.append(bt, out); return w;
      }
    })
  ];
  const draw = () => {
    const s = steps[step](); box.innerHTML = '';
    const dots = el('div', 'wiz-dots'); steps.forEach((_, i) => dots.append(el('i', i === step ? 'on' : i < step ? 'past' : '')));
    const foot = el('div', 'wiz-foot'), skip = el('button', 'btn ghost', 'Пропустить'), back = el('button', 'btn ghost', 'Назад'), next = el('button', 'btn acc', step === steps.length - 1 ? 'Начать' : 'Далее');
    skip.onclick = done; back.onclick = () => { step--; draw(); }; next.onclick = () => { if (step === steps.length - 1) done(); else { step++; draw(); } };
    const left = el('div', 'wiz-l'); if (step < steps.length - 1) left.append(skip); const right = el('div', 'wiz-r'); if (step > 0) right.append(back); right.append(next);
    foot.append(left, right);
    box.append(dots, txt('h2', '', s.title), s.body(), foot);
  };
  draw();
};
