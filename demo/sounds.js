// Общий синтезатор звуков событий: используется и оверлеем (в игре), и меню (прослушивание).
// Всё рисуется в WebAudio, внешних файлов нет. Каждый звук состоит из нескольких слоёв: тон, шум и короткое эхо.
(() => {
  let AC = null, bus = null, sleepT = 0;
  function ctx() {
    if (!AC) { AC = new AudioContext(); bus = AC.createDynamicsCompressor(); bus.threshold.value = -14; bus.ratio.value = 4; bus.connect(AC.destination); }
    if (AC.state === 'suspended') AC.resume();
    clearTimeout(sleepT); sleepT = setTimeout(() => AC && AC.suspend(), 5000); // аудиопоток спит, пока нет звуков
    return AC;
  }
  let noiseBuf = null;
  function noiseBuffer(a) {
    if (noiseBuf) return noiseBuf;
    noiseBuf = a.createBuffer(1, a.sampleRate, a.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noiseBuf;
  }
  // g — общая громкость звука (0..1), t0 — момент старта
  function kit(a, g, t0, dest) {
    const out = dest || bus;
    const env = (node, t, dur, vol, attack = 0.006) => {
      node.gain.setValueAtTime(0.0001, t); node.gain.exponentialRampToValueAtTime(Math.max(vol * g, 0.0002), t + attack);
      node.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    };
    return {
      // тон: тип, частота, старт, длительность, громкость, опции {to: конечная частота, lp: фильтр, atk: атака}
      osc(type, f, t, dur, vol, o = {}) {
        const s = t0 + t, os = a.createOscillator(), ga = a.createGain(); let node = ga;
        os.type = type; os.frequency.setValueAtTime(f, s); if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, s + dur);
        env(ga, s, dur, vol, o.atk);
        os.connect(ga);
        if (o.lp) { const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.lp; ga.connect(fl); node = fl; }
        node.connect(o.dest || out); os.start(s); os.stop(s + dur + 0.05);
      },
      // шум через фильтр: щелчки, удары, дуновение
      noise(t, dur, vol, o = {}) {
        const s = t0 + t, src = a.createBufferSource(), ga = a.createGain(), fl = a.createBiquadFilter();
        src.buffer = noiseBuffer(a); fl.type = o.type || 'bandpass'; fl.frequency.value = o.f || 2000; fl.Q.value = o.q || 0.8;
        env(ga, s, dur, vol, 0.002); src.connect(fl).connect(ga).connect(o.dest || out); src.start(s, Math.random() * 0.5, dur + 0.05);
      },
      // колокольчик: основной тон и обертоны
      bell(f, t, dur, vol, o = {}) {
        [[1, 1], [2.01, 0.5], [3.02, 0.28], [4.2, 0.14]].forEach(([m, v]) => this.osc('sine', f * m, t, dur / (m > 1 ? 1 + m * 0.25 : 1), vol * v, o));
      },
      // эхо: возвращает узел, в который надо слать звук, чтобы он получил повторы
      echo(time = 0.16, fb = 0.32, mix = 0.4) {
        const inp = a.createGain(), d = a.createDelay(1), f = a.createGain(), w = a.createGain(), lp = a.createBiquadFilter();
        d.delayTime.value = time; f.gain.value = fb; w.gain.value = mix; lp.type = 'lowpass'; lp.frequency.value = 3200;
        inp.connect(out); inp.connect(d); d.connect(lp).connect(f).connect(d); lp.connect(w).connect(out);
        return inp;
      }
    };
  }
  // Библиотека: у каждого события несколько звуков. Первый в списке используется по умолчанию.
  const LIB = {
    kill: [
      ['classic', 'Классика', k => { k.osc('triangle', 900, 0, .09, .35, { to: 420 }); k.osc('sine', 140, 0, .14, .42, { to: 60 }); }],
      ['tick', 'Щелчок', k => { k.noise(0, .04, .5, { type: 'highpass', f: 3500 }); k.osc('sine', 1800, 0, .06, .24, { to: 1100 }); }],
      ['coin', 'Монета', k => { k.osc('square', 988, 0, .08, .14, { lp: 3600 }); k.osc('square', 1319, .07, .22, .14, { lp: 3600 }); }],
      ['bass', 'Удар', k => { k.osc('sine', 110, 0, .24, .6, { to: 38 }); k.noise(0, .07, .28, { type: 'lowpass', f: 900 }); }],
      ['zap', 'Разряд', k => { k.osc('sawtooth', 2200, 0, .15, .2, { to: 260, lp: 3200 }); k.noise(0, .05, .18, { type: 'highpass', f: 4000 }); }]
    ],
    hs: [
      ['ding', 'Колокольчик', k => { const e = k.echo(.14, .25, .3); k.bell(1320, 0, .5, .3, { dest: e }); }],
      ['crit', 'Тройной писк', k => { [1500, 1900, 2400].forEach((f, i) => k.osc('sine', f, i * .05, .13, .22)); }],
      ['pop', 'Хлопок', k => { k.noise(0, .06, .5, { f: 2600, q: 1.2 }); k.osc('sine', 1500, 0, .09, .3, { to: 650 }); }],
      ['glass', 'Стекло', k => { const e = k.echo(.12, .3, .35); k.bell(2800, 0, .7, .16, { dest: e }); k.bell(2100, .03, .6, .1, { dest: e }); }]
    ],
    death: [
      ['fall', 'Падение', k => { k.osc('triangle', 330, 0, .34, .3, { to: 110 }); k.osc('sine', 110, .05, .42, .32, { to: 52 }); }],
      ['heart', 'Сердце', k => { k.osc('sine', 75, 0, .2, .7, { to: 42 }); k.osc('sine', 68, .24, .22, .5, { to: 40 }); }],
      ['buzz', 'Гул', k => { k.osc('sawtooth', 220, 0, .55, .2, { to: 70, lp: 900 }); k.noise(0, .3, .1, { type: 'lowpass', f: 500 }); }],
      ['soft', 'Мягкий', k => { const e = k.echo(.2, .35, .35); k.osc('sine', 440, 0, .7, .24, { to: 220, dest: e }); k.osc('sine', 330, .02, .7, .16, { to: 165, dest: e }); }]
    ],
    win: [
      ['fanfare', 'Фанфары', k => { [[523, 0, .22], [659, .09, .22], [784, .18, .5]].forEach(([f, t, d]) => k.osc('triangle', f, t, d, .26)); k.osc('triangle', 1047, .18, .5, .12); }],
      ['chime', 'Звон', k => { const e = k.echo(.15, .3, .35); k.bell(880, 0, .5, .24, { dest: e }); k.bell(1318, .11, .6, .22, { dest: e }); }],
      ['pluck', 'Щипок', k => { [660, 880, 1320].forEach((f, i) => { k.osc('triangle', f, i * .07, .16, .3, { lp: 4000 }); }); }],
      ['rise', 'Подъём', k => { k.osc('sine', 400, 0, .32, .26, { to: 1200 }); k.noise(0, .3, .1, { type: 'highpass', f: 3000 }); k.bell(1600, .28, .5, .18); }]
    ],
    loss: [
      ['down', 'Спад', k => { k.osc('triangle', 392, 0, .2, .26); k.osc('triangle', 294, .16, .36, .26); }],
      ['low', 'Низкий', k => { k.osc('sine', 220, 0, .55, .36, { to: 110 }); }],
      ['wah', 'Вау', k => { k.osc('sawtooth', 330, 0, .45, .2, { to: 165, lp: 700 }); }],
      ['sigh', 'Вздох', k => { k.noise(0, .5, .22, { type: 'lowpass', f: 700, q: 0.5 }); k.osc('sine', 260, 0, .5, .16, { to: 150 }); }]
    ],
    plant: [
      ['beeps', 'Три сигнала', k => { for (let i = 0; i < 3; i++) k.osc('square', 1000, i * .14, .07, .14); }],
      ['radar', 'Радар', k => { const e = k.echo(.22, .4, .5); k.osc('sine', 1250, 0, .5, .3, { dest: e }); }],
      ['tick', 'Тиканье', k => { for (let i = 0; i < 4; i++) k.noise(i * .12, .04, .45, { type: 'highpass', f: 2600 }); }],
      ['alarm', 'Сирена', k => { for (let i = 0; i < 4; i++) k.osc('square', i % 2 ? 640 : 860, i * .09, .09, .12, { lp: 2600 }); }]
    ],
    ace: [
      ['arp', 'Арпеджио', k => { const e = k.echo(.14, .3, .35); [523, 659, 784, 1047, 1319].forEach((f, i) => k.osc('triangle', f, i * .07, .26, .26, { dest: e })); }],
      ['sweep', 'Взлёт', k => { k.osc('sawtooth', 200, 0, .5, .16, { to: 1600, lp: 2400 }); const e = k.echo(.16, .3, .4); k.bell(1760, .46, .8, .24, { dest: e }); }],
      ['choir', 'Хор', k => { const e = k.echo(.24, .4, .45); [523, 659, 784, 1047].forEach(f => k.osc('sine', f, 0, 1.1, .12, { atk: .25, dest: e })); k.bell(2093, .3, .8, .1, { dest: e }); }],
      ['brass', 'Фанфары', k => { [[392, 0], [523, .1], [659, .2], [784, .32]].forEach(([f, t]) => k.osc('sawtooth', f, t, .32, .14, { lp: 2200 })); }]
    ]
  };
  const DEF = { kill: 'classic', hs: 'ding', death: 'fall', win: 'fanfare', loss: 'down', plant: 'beeps', ace: 'arp' };
  window.FXSounds = {
    DEFAULTS: DEF,
    list: name => (LIB[name] || []).map(([id, label]) => [id, label]),
    // gain — итоговая громкость 0..1. Возвращает true, если звук есть в библиотеке.
    play(name, preset, gain = 0.7) {
      const arr = LIB[name]; if (!arr || gain <= 0) return false;
      const p = arr.find(x => x[0] === preset) || arr.find(x => x[0] === DEF[name]) || arr[0];
      const a = ctx(); p[2](kit(a, Math.min(1, gain / 0.7), a.currentTime + 0.01)); return true;
    }
  };
})();
