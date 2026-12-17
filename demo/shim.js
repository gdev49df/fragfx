// Заглушка вместо связи меню с программой (Electron). Всё живёт в браузере, ничего не отправляется.
(() => {
  const DEFAULTS = {"overlayEnabled":true,"autostart":false,"wizardDone":false,"cfgPath":"","display":0,"accent":"#8E9BFF","blur":true,"font":"manrope","fontFile":"","menuKey":"ShiftRight","overlayKey":"","volume":0.7,"mute":false,"hudScale":0.65,"autoHide":true,"perf":"auto","muteKey":"","favorites":[],"hudPos":{},"hudScales":{},"hudOpacity":{},"theme":{"preset":"graphite","bg":"#0E0F12","card":"#17191E","field":"#101216","text":"#ECECEF","muted":"#8B8F98","radius":14,"glass":false,"gBlur":24,"gAlpha":0.42,"gShine":0.5,"gSat":1.5,"wall":{"src":"","dim":0.4,"blur":0}},"modules":{"killfx":{"enabled":true,"bind":"","style":"marker","color":"#FF3B3B","opacity":0.55,"duration":650,"intensity":1},"ace":{"enabled":true,"bind":"","color":"#FFD24A","opacity":0.7,"toast":true},"weapons":{"enabled":true,"bind":"","colors":{"sniper":"#3B8BFF","rifle":"#FF3B3B","smg":"#FF9A3B","heavy":"#B86BFF","pistol":"#3BFFA0","knife":"#FFFFFF","grenade":"#FFD23B"},"overrides":{"weapon_awp":"#3B8BFF","weapon_deagle":"#FFB800"}},"deathscreen":{"enabled":true,"bind":"","color":"#0A0A12","tint":"#FF3B3B","opacity":0.6,"summary":true,"position":"bottom","hideAfter":6},"bomb":{"enabled":false,"bind":"","color":"#FF3B3B","position":"top"},"economy":{"enabled":true,"bind":"","position":"bottom-left","ai":true},"tips":{"enabled":true,"bind":"","position":"bottom","duration":3.5,"buy":true,"reload":true,"time":true,"save":true,"aiOn":false,"aiKey":"","aiModel":""},"tone":{"enabled":false,"bind":"","mode":"warm","warmColor":"#FF9A3B","coldColor":"#3B8BFF","customColor":"#B86BFF","strength":0.12,"area":"full","fade":400},"hpbar":{"enabled":false,"bind":"","position":"crosshair","dimWhenFull":true},"killcount":{"enabled":false,"bind":"","position":"top-right"},"boost":{"enabled":true,"prio":true,"plan":false,"dvr":false,"auto":false,"prevPlan":"","prevDvr":null},"autoexec":{"enabled":true,"bind":"","fpsMax":0,"showFps":false,"telemetry":false,"music":false,"lowLatency":true},"sounds":{"enabled":true,"bind":"","k1Mode":"clip","k1Clip":1,"k1File":"","k1Vol":1,"k1On":true,"k2Mode":"clip","k2Clip":2,"k2File":"","k2Vol":1,"k2On":true,"k3Mode":"clip","k3Clip":3,"k3File":"","k3Vol":1,"k3On":true,"k4Mode":"clip","k4Clip":4,"k4File":"","k4Vol":1,"k4On":true,"k5Mode":"clip","k5Clip":5,"k5File":"","k5Vol":1,"k5On":true,"killOn":true,"hsOn":true,"deathOn":true,"winOn":true,"lossOn":true,"plantOn":true,"aceOn":true,"killMode":"synth","killFile":"","hsMode":"synth","hsFile":"","deathMode":"off","deathFile":"","winMode":"off","winFile":"","lossMode":"off","lossFile":"","plantMode":"off","plantFile":"","aceMode":"synth","aceFile":"","killPreset":"classic","hsPreset":"ding","deathPreset":"fall","winPreset":"fanfare","lossPreset":"down","plantPreset":"beeps","acePreset":"arp","killVol":1,"hsVol":1,"deathVol":1,"winVol":1,"lossVol":1,"plantVol":1,"aceVol":1},"scorechange":{"enabled":true,"bind":"","position":"top","duration":4},"goals":{"enabled":false,"bind":"","kills":20,"hsp":40,"kd":1.5,"position":"left","show":"always"},"timer":{"enabled":false,"bind":"","position":"top-left","breakEvery":60,"lossStreak":0,"dayLimit":0},"profiles":{"enabled":false,"bind":"","comp":"none","wingman":"none","casual":"none","dm":"none","other":"none"},"session":{"enabled":true,"bind":"","countFrom":"start"},"localsrv":{"enabled":true,"bind":"","map":"de_dust2","mode":"comp","bots":"5","diff":"2","cheats":false,"port":"27015","extra":""},"history":{"enabled":true,"bind":"","minRounds":3,"saveDeathmatch":false},"discord":{"enabled":false,"bind":"","clientId":"","showKda":true},"obs":{"enabled":false,"bind":"","host":"127.0.0.1","port":4455,"password":"","on3k":false,"on4k":true,"onAce":true,"delay":4,"startBuffer":true,"toast":true}}};
  const VERSION = '2.33.0';
  const KEY = 'fragfx-demo-settings';
  const clone = o => JSON.parse(JSON.stringify(o));
  const merge = (b, e) => { for (const k in e) { const v = e[k]; if (v && typeof v === 'object' && !Array.isArray(v) && b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) merge(b[k], v); else b[k] = v; } return b; };
  let S = clone(DEFAULTS); S.wizardDone = true;
  try { const raw = JSON.parse(localStorage.getItem(KEY) || 'null'); if (raw) merge(S, raw); } catch {}
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const post = (type, data) => { try { parent !== window && parent.postMessage({ fragfx: type, data }, '*'); } catch {} };
  const handlers = {};
  const emit = (ch, d) => (handlers[ch] || []).forEach(f => f(d));

  // ---- демо-статистика: фиксированный набор матчей, чтобы вкладки «Статистика» и «История» не были пустыми ----
  const now = Date.now(), H = 3600e3;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const maps = ['de_mirage', 'de_inferno', 'de_ancient', 'de_dust2', 'de_nuke', 'de_anubis', 'de_mirage', 'de_overpass'];
  const hist = maps.map((map, i) => {
    const win = [1, 1, 0, 1, 0, 1, 1, 0][i], my = win ? 13 : 4 + Math.floor(rnd() * 8), enemy = win ? 3 + Math.floor(rnd() * 9) : 13, rounds = my + enemy;
    let kills = 0, deaths = 0, hs = 0, dmg = 0; const rl = [];
    for (let n = 1; n <= rounds; n++) {
      const k = Math.min(5, Math.floor(rnd() * rnd() * 4.2) + (rnd() < .2 ? 1 : 0)), h = Math.min(k, Math.round(k * (.35 + rnd() * .3))), d = Math.round(k * 82 + rnd() * 60), dead = rnd() < .55, res = (n <= my + enemy && (n % 3 === 0 ? !win : win) ? 'win' : 'loss');
      kills += k; hs += h; dmg += d; if (dead) deaths++; { const pist = n === 1 || n === 13, eq = pist ? 650 + Math.round(rnd() * 400) : n % 5 === 2 ? 300 + Math.round(rnd() * 500) : n % 5 === 3 ? 1800 + Math.round(rnd() * 900) : 3800 + Math.round(rnd() * 1500), m0 = eq + 400 + Math.round(rnd() * 3000), ctWon = (n <= 12 ? 'CT' : 'T') === 'CT' ? res === 'win' : res !== 'win', pool = ctWon ? ['elimination', 'elimination', 'defuse', 'time'] : ['elimination', 'bomb', 'bomb'], why = pool[Math.floor(rnd() * pool.length)]; rl.push({ n, k, hs: h, dmg: d, dead, res, side: n <= 12 ? 'CT' : 'T', m0, eq, m: Math.max(0, m0 - eq), why }); }
    }
    const kd = deaths ? kills / deaths : kills;
    return { id: 'd' + i, map, mode: 'competitive', startedAt: now - (i * 5 + 1) * H * 0.9, my, enemy, kills, deaths, assists: Math.round(rounds * .12), mvps: Math.round(kills / 6), hs, dmg, dmgKnown: true, rounds, aces: i === 1 ? 1 : 0, result: win ? 'win' : 'loss', rl, kd, hsp: kills ? hs / kills * 100 : 0, adr: dmg / rounds };
  });
  const sinceTime = now - 8 * H;
  let sessionSince = sinceTime;
  const stats = () => {
    const list = hist.filter(m => m.startedAt >= sessionSince), s = { matches: list.length, wins: 0, losses: 0, kills: 0, deaths: 0, assists: 0, mvps: 0, hs: 0, dmg: 0, rounds: 0, dmgRounds: 0, since: sessionSince };
    for (const m of list) { m.result === 'win' ? s.wins++ : s.losses++; s.kills += m.kills; s.deaths += m.deaths; s.assists += m.assists; s.mvps += m.mvps; s.hs += m.hs; s.dmg += m.dmg; s.rounds += m.rounds; s.dmgRounds += m.rounds; }
    s.kd = s.deaths ? s.kills / s.deaths : s.kills; s.hsp = s.kills ? s.hs / s.kills * 100 : 0; s.adr = s.dmgRounds ? s.dmg / s.dmgRounds : null;
    return { session: s, current: null, history: hist.slice() };
  };

  const demoNote = t => ({ ok: false, error: t });
  const b64 = s => btoa(unescape(encodeURIComponent(s)));
  const unb64 = s => decodeURIComponent(escape(atob(s)));
  window.fx = {
    getSettings: async () => clone(S),
    getDefaults: async () => clone(DEFAULTS),
    setSettings: async s => { S = merge(clone(DEFAULTS), clone(s)); S.wizardDone = true; persist(); post('settings', clone(S)); return clone(S); },
    resetModule: async id => { S.modules[id] = clone(DEFAULTS.modules[id]); persist(); post('settings', clone(S)); return clone(S); },
    test: async ev => { post('test', ev); return true; },
    testClip: async () => true,
    installCfg: async () => demoNote('В демо файл конфигурации не создаётся'),
    gsiDiag: async () => [{ ok: true, t: 'Демо: проверка работает в программе' }], cfgList: async () => [], cfgPut: async () => ({ ok: true }), cfgText: async () => '',
    boostStatus: async () => ({ supported: true, running: false, priority: null, planGuid: null, planName: 'Сбалансированная', highPlan: false, dvr: true, cores: 8, ramGb: 16 }),
    boostApply: async () => demoNote('В демо система не меняется'), boostRevert: async () => ({ ok: true }), boostWatch: async () => true,
    displays: async () => [{ i: 0, label: 'Монитор 1 — 1920×1080 (основной)' }],
    pickSound: async () => null, pickMedia: async () => null, wallYt: async () => demoNote('В демо недоступно'), pickFont: async () => null,
    version: async () => VERSION,
    updateCheck: async () => ({ ok: true, current: VERSION, latest: VERSION, newer: false }),
    updateInstall: async () => demoNote('Это демо'), updateFile: async () => null,
    fileUrl: async () => null,
    openExternal: async u => { try { if (/^https?:/i.test(u)) window.open(u, '_blank', 'noopener'); } catch {} return true; },
    binding: async () => true,
    stats: async () => stats(),
    autoexecApply: async () => demoNote('В демо файлы не создаются'), autoexecRemove: async () => ({ ok: true }),
    overlayVisible: async () => true,
    aiTest: async () => ({ ok: true, text: 'Демо: тут был бы совет от ИИ. Деньги 3150, раунд 7: возьмите форс-бай, без брони.' }),
    srvStart: async () => demoNote('Локальный сервер запускается только в программе'), srvStop: async () => ({ ok: true }), srvRestart: async () => demoNote('Только в программе'), srvStatus: async () => ({ running: false }), srvConnect: async () => ({ ok: true, cmd: 'connect 127.0.0.1:27015' }),
    resetTimer: async () => true,
    editorStart: async () => true, editorStop: async () => true,
    hudPos: async () => true, hudReset: async () => true, hudScale: async () => true, hudOpacity: async () => true,
    resetSession: async () => { sessionSince = Date.now(); return stats(); },
    deleteMatch: async id => { const i = hist.findIndex(m => m.id === id); if (i >= 0) hist.splice(i, 1); return stats(); },
    clearHistory: async () => { hist.length = 0; return stats(); },
    exportCode: async () => 'DEMO-' + b64(JSON.stringify(S)),
    importCode: async c => { try { const j = JSON.parse(unb64(String(c).trim().replace(/^DEMO-/, ''))); S = merge(clone(DEFAULTS), j); S.wizardDone = true; persist(); post('settings', clone(S)); emit('settings', clone(S)); return { ok: true }; } catch { return { ok: false, error: 'Код не подошёл' }; } },
    status: async () => ({ discord: { ok: false, text: 'Выключено' }, obs: { ok: false, text: 'Выключено' }, gsiAt: 0, version: VERSION, hook: false }),
    win: async () => true,
    on: (ch, fn) => { (handlers[ch] = handlers[ch] || []).push(fn); }
  };
  post('ready', clone(S));
})();
