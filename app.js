/* ==========================================================================
   國小一年級上學期 數學（康軒版）主應用程式 (app.js)
   包含：首頁儀表板、Lucas 今日 5 題任務、鷹架漸撤開關與實戰鎖定、
         6 大迷思家長診斷卡、Firebase /g1_math_* 同步、PrintQRCore A4 雙軌與原卷直印
   ========================================================================== */
(function (root) {
  'use strict';

  const PUBLIC_BASE_URL = 'https://ddd8836203.github.io/math_review_1/';
  const FONT_LEVELS = [0.95, 1.05, 1.15, 1.3, 1.45];
  const FONT_LABELS = ['95%', '105%', '115%', '130%', '145%'];

  const KEY_ACTIVE_USER = 'g1_math_active_user';
  const KEY_USER_CONFIRMED = 'g1_math_user_confirmed';
  const KEY_FONT_IDX = 'g1_math_font_idx';
  const KEY_HERO_TRACKS = 'g1_math_hero_tracks';
  const KEY_HERO_BANDS = 'g1_math_hero_bands';

  const HERO_TRACK_DEFS = [
    { id: 'textbook', label: '📖 課本圖解' },
    { id: 'trap', label: '🎯 段考陷阱' },
    { id: 'morning', label: '🧠 數感邏輯' },
    { id: 'exam', label: '🏆 名校真題' }
  ];
  const HERO_BAND_DEFS = [
    { id: 'basic', label: '🟢 基礎 (L1~L2)' },
    { id: 'standard', label: '🟡 進階陷阱 (L3~L4)' },
    { id: 'challenge', label: '🔴 數感挑戰 (L5)' }
  ];

  const syncMod = root.G1AccountSync;
  const rubyMod = root.G1RubyEngine;
  const arenaMod = root.G1MathArena;
  const cloud = syncMod.createCloudClient({ subject: 'g1_math', dbUrl: syncMod.FIREBASE_DB_URL });

  const appState = {
    view: 'home', // home | arena | errors | print | export
    userId: syncMod.DEFAULT_USER_ID,
    userData: syncMod.createEmptyUserData(0),
    recentLogs: [],
    scaffolds: arenaMod.loadScaffolds(),
    fontIdx: 2, // 預設 115%
    needsUserPrompt: false,
    selectedTracks: ['textbook', 'trap', 'morning', 'exam'],
    selectedBands: ['basic', 'standard', 'challenge'],
    printState: {
      unitId: 'U6',
      schoolId: 'ALL',
      track: 'ALL',
      difficulty: 'ALL',
      count: 6,
      docMode: 'student', // student | answer_key | raw_exam
      rawSchool: '',
      rawDoc: 'question',
      showZhuyin: true,
      selectedIds: null
    }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function annotate(text, opts) {
    if (!rubyMod || typeof rubyMod.annotateText !== 'function') return esc(text);
    return rubyMod.annotateText(text, Object.assign({ alwaysShow: false }, opts || {}));
  }

  function updateScaffoldPatch(patch) {
    appState.scaffolds = Object.assign({}, appState.scaffolds, patch || {});
    arenaMod.saveScaffolds(appState.scaffolds);
    applyTopbarToggleStates();
  }

  function storageKeyForUser(uid) {
    return 'g1_math_user_' + uid;
  }

  function logKeyForUser(uid) {
    return 'g1_math_recent_answer_logs_' + uid;
  }

  function loadLocalUser(uid) {
    try {
      const raw = localStorage.getItem(storageKeyForUser(uid));
      if (!raw) return syncMod.createEmptyUserData(0);
      return Object.assign(syncMod.createEmptyUserData(0), JSON.parse(raw));
    } catch (e) {
      return syncMod.createEmptyUserData(0);
    }
  }

  function saveLocalUser(uid, data) {
    try { localStorage.setItem(storageKeyForUser(uid), JSON.stringify(data)); } catch (e) {}
  }

  function loadLocalLogs(uid) {
    try {
      const raw = localStorage.getItem(logKeyForUser(uid));
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalLogs(uid, logs) {
    try { localStorage.setItem(logKeyForUser(uid), JSON.stringify(logs.slice(-300))); } catch (e) {}
  }

  async function syncWithCloud(uid) {
    const remote = await cloud.fetchRemoteUser(uid);
    if (!remote) return;
    const merged = syncMod.mergeUserStats(appState.userData, remote);
    appState.userData = merged;
    saveLocalUser(uid, merged);
    refreshNav();
    if (appState.view === 'home') renderHome();
  }

  function applyTopbarToggleStates() {
    const on = !!appState.scaffolds.bopomofoOn;
    document.body.classList.toggle('bopomofo-off', !on);
    const zyBtn = document.getElementById('nav-bopomofo-toggle');
    if (zyBtn) {
      zyBtn.classList.toggle('is-on', on);
      zyBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      const l = zyBtn.querySelector('.nav-label');
      const s = zyBtn.querySelector('.nav-short-state');
      if (l) l.textContent = on ? '全句注音：開' : '全句注音：關';
      if (s) s.textContent = on ? '開' : '關';
    }

    const ttsOn = !!appState.scaffolds.autoTtsOn;
    const ttsBtn = document.getElementById('nav-auto-tts-toggle');
    if (ttsBtn) {
      ttsBtn.classList.toggle('is-on', ttsOn);
      ttsBtn.setAttribute('aria-pressed', ttsOn ? 'true' : 'false');
      const l = ttsBtn.querySelector('.nav-label');
      const s = ttsBtn.querySelector('.nav-short-state');
      if (l) l.textContent = ttsOn ? '自動念題：開' : '自動念題：關';
      if (s) s.textContent = ttsOn ? '開' : '關';
    }
  }

  function applyFontScale() {
    const scale = FONT_LEVELS[appState.fontIdx] || 1.15;
    document.documentElement.style.setProperty('--q-font-scale', String(scale));
    const lbl = document.getElementById('nav-font-label');
    if (lbl) lbl.textContent = FONT_LABELS[appState.fontIdx] || '115%';
  }

  function refreshNav() {
    const acc = syncMod.getAccount(appState.userId) || syncMod.ACCOUNTS[0];
    const t = typeof syncMod.applyAccountTheme === 'function' ? syncMod.applyAccountTheme(acc.id, document) : (acc.theme || {});
    const iconEl = document.getElementById('nav-user-icon');
    const nameEl = document.getElementById('nav-user-name');
    const userBtn = document.getElementById('nav-user');
    if (iconEl) iconEl.textContent = acc.icon;
    if (nameEl) nameEl.textContent = acc.name;
    if (userBtn && t.primary) {
      userBtn.style.borderColor = t.primary;
      userBtn.style.background = t.soft;
      userBtn.style.color = t.primaryDark || t.primary;
    }

    const errCount = (appState.userData.errorBook || []).length;
    const pill = document.getElementById('nav-error-count');
    if (pill) {
      pill.textContent = String(errCount);
      pill.classList.toggle('zero', errCount === 0);
    }

    const sndBtn = document.getElementById('nav-sound');
    if (sndBtn && root.G1Sound) {
      sndBtn.textContent = root.G1Sound.isEnabled() ? '🔊' : '🔇';
    }
  }

  function switchUser(newUid, confirmed) {
    const norm = syncMod.normalizeUserId(newUid);
    appState.userId = norm;
    appState.userData = loadLocalUser(norm);
    appState.recentLogs = loadLocalLogs(norm);
    try {
      localStorage.setItem(KEY_ACTIVE_USER, norm);
      if (confirmed) localStorage.setItem(KEY_USER_CONFIRMED, '1');
    } catch (e) {}
    appState.needsUserPrompt = false;
    refreshNav();
    syncWithCloud(norm);
    if (appState.view === 'home') renderHome();
    else if (appState.view === 'errors') renderErrorBook();
    else if (appState.view === 'print') renderPrintCenter();
  }

  function formatAnswerLabel(q, pickedVal) {
    const qType = q.qType || 'single';
    if (qType === 'single' && Array.isArray(q.options)) {
      const opt = q.options[pickedVal];
      return opt != null ? (typeof opt === 'string' ? opt : opt.label || '') : '';
    }
    if (typeof pickedVal === 'object') return JSON.stringify(pickedVal);
    return String(pickedVal == null ? '' : pickedVal);
  }

  function recordAnswer(q, res, pickedVal, elapsedSec) {
    const uid = appState.userId;
    const qId = q.id;
    const d = appState.userData;
    d.errorCounts = d.errorCounts || {};
    d.correctCounts = d.correctCounts || {};
    d.errorBook = Array.isArray(d.errorBook) ? d.errorBook : [];
    d.masteredIds = Array.isArray(d.masteredIds) ? d.masteredIds : [];
    d.uncertainIds = Array.isArray(d.uncertainIds) ? d.uncertainIds : [];
    d.unitProgress = d.unitProgress || {};

    if (res === 'ok') {
      d.correctCounts[qId] = (d.correctCounts[qId] || 0) + 1;
      if (!d.masteredIds.includes(qId)) d.masteredIds.push(qId);
    } else if (res === 'slow') {
      d.correctCounts[qId] = (d.correctCounts[qId] || 0) + 1;
      if (!d.uncertainIds.includes(qId)) d.uncertainIds.push(qId);
    } else {
      d.errorCounts[qId] = (d.errorCounts[qId] || 0) + 1;
      if (!d.errorBook.includes(qId)) d.errorBook.push(qId);
    }

    const uKey = q.unitId || 'U6';
    d.unitProgress[uKey] = d.unitProgress[uKey] || { doneIds: [] };
    if (!d.unitProgress[uKey].doneIds.includes(qId)) {
      d.unitProgress[uKey].doneIds.push(qId);
    }

    const nowMs = Date.now();
    d.updatedAt = nowMs;
    saveLocalUser(uid, d);
    refreshNav();
    cloud.schedulePush(uid, function () { return appState.userData; });

    if (root.AIExportCore && typeof root.AIExportCore.createSlimLogEntry === 'function') {
      const opts = Array.isArray(q.options) ? q.options.map(function (o) { return typeof o === 'string' ? o : o.label || ''; }) : [];
      const correctLabel = q.qType === 'single' && opts[q.answer] != null ? opts[q.answer] : JSON.stringify(q.answer);
      const entry = root.AIExportCore.createSlimLogEntry({
        ts: nowMs,
        subj: 'g1_math',
        qId: qId,
        unit: uKey,
        cat: q.track || 'exam',
        sch: q.schoolId || '康軒一上',
        q: q.question || '',
        opts: opts,
        correct: correctLabel,
        ans: formatAnswerLabel(q, pickedVal),
        res: res === 'bad' ? 'wrong' : res,
        sec: elapsedSec,
        trap: q.misconceptionId || '',
        concept: q.parentTip || ''
      });
      appState.recentLogs.push(entry);
      saveLocalLogs(uid, appState.recentLogs);
      cloud.pushAnswerLog(uid, nowMs + '_' + qId, entry);
    }
  }

  function openUserModal(options) {
    const opts = options || {};
    const existing = document.getElementById('g1-user-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'g1-user-modal';
    modal.className = 'modal-backdrop';

    const renderAccountRows = function (list) {
      return list.map(function (acc) {
        const isCur = acc.id === appState.userId;
        const t = (typeof syncMod.getAccountTheme === 'function' ? syncMod.getAccountTheme(acc.id) : acc.theme) || {};
        const shareUrl = PUBLIC_BASE_URL + '?user=' + encodeURIComponent(acc.id);
        const btnBg = isCur ? (t.primary || '#3a735b') : '#ffffff';
        const btnFg = isCur ? '#ffffff' : (t.primaryDark || t.primary || '#0f172a');
        const btnBd = t.primary || '#cbd5e1';
        return (
          `<div class="user-option-row ${isCur ? 'active' : ''}">` +
          `<button type="button" class="btn sm" data-pick-uid="${esc(acc.id)}" style="flex:1;justify-content:flex-start;background:${esc(btnBg)};border-color:${esc(btnBd)};color:${esc(btnFg)};">` +
          `<span class="u-theme-swatch" style="background:${esc(isCur ? '#ffffff' : (t.topbarStrip || t.primary || '#3a735b'))};"></span>` +
          `<span>${acc.icon}</span> <span>${esc(acc.name)}</span>` +
          `${t.label ? `<span class="u-theme-chip" style="background:${esc(isCur ? 'rgba(255,255,255,0.22)' : (t.soft || '#e3f0e9'))};">${esc(t.label)}</span>` : ''}` +
          `${isCur ? '<small style="margin-left:auto;font-weight:900;">✔ 使用中</small>' : ''}` +
          `</button>` +
          `<button type="button" class="btn sm" data-copy-link="${esc(shareUrl)}">🔗 連結</button>` +
          (acc.isTest ? `<button type="button" class="btn sm danger" data-reset-uid="${esc(acc.id)}">歸零</button>` : '') +
          `</div>`
        );
      }).join('');
    };

    const formalList = syncMod.ACCOUNTS.filter(function (a) { return !a.isTest; });
    const testList = syncMod.ACCOUNTS.filter(function (a) { return a.isTest; });

    modal.innerHTML =
      `<div class="modal-card">` +
      `<div style="display:flex;justify-content:space-between;align-items:center;">` +
      `<h2 style="margin:0;font-size:19px;">${opts.firstVisit ? '👋 請先點選你的動物頭像' : '👤 切換使用人員 / 保護帳號'}</h2>` +
      (!opts.firstVisit ? `<button type="button" class="btn sm" id="close-user-modal">✕</button>` : '') +
      `</div>` +
      `<p style="font-size:13px;color:#475569;margin:6px 0 0;">正式學員有保護鎖不會誤刪；測試帳號可隨時歸零！</p>` +
      `<div class="user-group-label">🎓 正式學員（保護帳號）</div>` +
      `<div class="user-option-list">${renderAccountRows(formalList)}</div>` +
      `<div class="user-group-label">🧪 測試沙盒帳號（可歸零）</div>` +
      `<div class="user-option-list">${renderAccountRows(testList)}</div>` +
      `</div>`;

    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('#close-user-modal');
    if (closeBtn) closeBtn.onclick = function () { modal.remove(); };
    if (!opts.firstVisit) modal.onclick = function (e) { if (e.target === modal) modal.remove(); };

    modal.querySelectorAll('[data-pick-uid]').forEach(function (b) {
      b.onclick = function () {
        switchUser(b.dataset.pickUid, true);
        modal.remove();
        toast('已切換至 ' + syncMod.getAccount(b.dataset.pickUid).name);
      };
    });
    modal.querySelectorAll('[data-copy-link]').forEach(function (b) {
      b.onclick = function () {
        const url = b.dataset.copyLink;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { toast('已複製專屬連結！'); }).catch(function () { toast(url); });
        } else {
          toast(url);
        }
      };
    });
    modal.querySelectorAll('[data-reset-uid]').forEach(function (b) {
      b.onclick = async function () {
        const uid = b.dataset.resetUid;
        if (!syncMod.canResetUser(uid)) return;
        const resetData = syncMod.createEmptyUserData(Date.now());
        saveLocalUser(uid, resetData);
        saveLocalLogs(uid, []);
        await cloud.pushUser(uid, resetData, { allowEmptyPush: true });
        if (appState.userId === uid) {
          appState.userData = resetData;
          appState.recentLogs = [];
          refreshNav();
          if (appState.view === 'home') renderHome();
        }
        toast('已將測試帳號歸零');
      };
    });
  }

  /* --------------------------------------------------------------------------
     首頁儀表板 (Home)
     -------------------------------------------------------------------------- */
  function renderHome() {
    appState.view = 'home';
    document.body.classList.remove('print-hide-zhuyin');
    const app = document.getElementById('app');
    const bank = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    const units = typeof MATH_UNITS !== 'undefined' ? MATH_UNITS : [];
    const rawPapers = typeof EXAM_RAW_PAPERS !== 'undefined' ? EXAM_RAW_PAPERS : [];
    const acc = syncMod.getAccount(appState.userId) || syncMod.ACCOUNTS[0];
    const eff = arenaMod.computeEffectiveScaffolds(appState.scaffolds);
    const doneTotal = (appState.userData.masteredIds || []).length;
    const errTotal = (appState.userData.errorBook || []).length;

    const unitCardsHtml = units.map(function (u) {
      const uBank = bank.filter(function (q) {
        return q.unitId === u.id || (Array.isArray(q.unitRefs) && q.unitRefs.includes(u.id));
      });
      const uDone = ((appState.userData.unitProgress || {})[u.id] || {}).doneIds || [];
      const pct = uBank.length ? Math.min(100, Math.round((uDone.length / uBank.length) * 100)) : 0;
      return (
        `<div class="unit-card" style="--u-color:${esc(u.color)};">` +
        `<div class="unit-card-head"><span class="unit-icon">${u.icon}</span><span class="unit-badge">${esc(u.badge)}</span></div>` +
        `<h3>${esc(u.id)} ${esc(u.title)}</h3>` +
        `<p>${annotate(u.subtitle)}</p>` +
        `<div class="unit-progress-bar"><div class="unit-progress-fill" style="width:${pct}%"></div></div>` +
        `<div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;color:var(--ink-2);">` +
        `<span>題庫 ${uBank.length} 題（已練 ${uDone.length}）</span>` +
        `<button type="button" class="btn sm primary" data-go-unit="${esc(u.id)}">練 5 題 ➔</button>` +
        `</div></div>`
      );
    }).join('');

    const examBank = bank.filter(function (q) { return q.sourceType === 'exam'; });
    const examCardHtml =
      `<div class="unit-card" style="--u-color:#e11d48;">` +
      `<div class="unit-card-head"><span class="unit-icon">🏆</span><span class="unit-badge">${rawPapers.length} 校全收</span></div>` +
      `<h3>14 校康軒期末真題</h3>` +
      `<p>涵蓋 108～114 學年度（含 9 校官方解答與原卷 A4 直印）</p>` +
      `<div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;color:var(--ink-2);margin-top:auto;">` +
      `<span>互動 ${examBank.length} 題</span>` +
      `<div style="display:flex;gap:6px;">` +
      `<button type="button" class="btn sm" id="home-raw-print-btn">🖨️ 原卷</button>` +
      `<button type="button" class="btn sm primary" data-go-unit="EXAM_FINAL">刷真題 ➔</button>` +
      `</div></div></div>`;

    app.innerHTML =
      `<section class="hero-card">` +
      `<div class="hero-top">` +
      `<div>` +
      `<h2 class="hero-title">${acc.icon} ${esc(acc.name)} 的一上數學樂園</h2>` +
      `<p class="hero-sub">康軒一上 U6～U9 ＋ 14 校期末考卷，每天玩 5 題就超強！</p>` +
      `</div>` +
      `<button type="button" class="btn primary lg" id="btn-daily-5">🦕 ${esc(acc.name)} 今日 5 題小任務</button>` +
      `</div>` +
      `<div class="hero-stats">` +
      `<div class="stat-pill">📚 總題庫 <b>${bank.length}</b></div>` +
      `<div class="stat-pill">⭐ 已破關 <b>${doneTotal}</b></div>` +
      `<div class="stat-pill">🔥 待消滅錯題 <b>${errTotal}</b></div>` +
      `</div>` +
      `<div class="scaffold-panel">` +
      `<div class="scaffold-head">` +
      `<strong>🛠️ 學習鷹架開關（防過度依賴小工具）</strong>` +
      `<div class="mode-switch-group">` +
      `<button type="button" class="mode-pill ${!eff.isLocked ? 'active' : ''}" data-home-mode="practice">🌱 練習陪跑</button>` +
      `<button type="button" class="mode-pill is-mock ${eff.isLocked ? 'active' : ''}" data-home-mode="mock_exam">📝 段考實戰 (鎖關輔助)</button>` +
      `</div></div>` +
      `<div class="scaffold-chips">` +
      `<button type="button" class="chip-btn ${appState.scaffolds.keywordHighlightOn ? 'active' : ''} ${eff.isLocked ? 'is-locked' : ''}" data-home-scaf="keywordHighlightOn" ${eff.isLocked ? 'disabled' : ''}>🖍️ 關鍵詞高亮：${eff.keywordHighlightOn ? '開' : '關'}</button>` +
      `<button type="button" class="chip-btn ${appState.scaffolds.counterDrawerEnabled ? 'active' : ''} ${eff.isLocked ? 'is-locked' : ''}" data-home-scaf="counterDrawerEnabled" ${eff.isLocked ? 'disabled' : ''}>🧮 小點數板：${eff.counterDrawerEnabled ? '可用' : '家長停用'}</button>` +
      `<button type="button" class="chip-btn ${appState.scaffolds.secondChanceOn ? 'active' : ''} ${eff.isLocked ? 'is-locked' : ''}" data-home-scaf="secondChanceOn" ${eff.isLocked ? 'disabled' : ''}>💡 錯題二次重試：${eff.secondChanceOn ? '開' : '關'}</button>` +
      `</div>` +
      (eff.isLocked ? `<div class="mock-lock-banner">📝 目前為「段考實戰模式」：小點數板、關鍵詞高亮與二次重試已鎖定關閉，直接挑戰無提示考場！</div>` : '') +
      `</div></section>` +
      `<section class="filter-strip">` +
      `<div class="filter-row"><span class="filter-label">出題軌道</span>` +
      HERO_TRACK_DEFS.map(function (t) {
        const on = appState.selectedTracks.includes(t.id);
        return `<button type="button" class="chip-btn ${on ? 'active' : ''}" data-hero-track="${t.id}">${t.label}</button>`;
      }).join('') +
      `</div>` +
      `<div class="filter-row"><span class="filter-label">難度分級</span>` +
      HERO_BAND_DEFS.map(function (b) {
        const on = appState.selectedBands.includes(b.id);
        return `<button type="button" class="chip-btn ${on ? 'active' : ''}" data-hero-band="${b.id}">${b.label}</button>`;
      }).join('') +
      `</div></section>` +
      `<section class="units-grid">${unitCardsHtml}${examCardHtml}</section>`;

    document.getElementById('btn-daily-5').onclick = function () {
      openArena({
        unitId: 'ALL',
        tracks: appState.selectedTracks.slice(),
        bands: appState.selectedBands.slice(),
        count: 5,
        autoStart: true
      });
    };
    app.querySelectorAll('[data-home-mode]').forEach(function (b) {
      b.onclick = function () { updateScaffoldPatch({ studyMode: b.dataset.homeMode }); renderHome(); };
    });
    app.querySelectorAll('[data-home-scaf]').forEach(function (b) {
      b.onclick = function () {
        const k = b.dataset.homeScaf;
        updateScaffoldPatch({ [k]: !appState.scaffolds[k] });
        renderHome();
      };
    });
    app.querySelectorAll('[data-hero-track]').forEach(function (b) {
      b.onclick = function () {
        const id = b.dataset.heroTrack;
        if (appState.selectedTracks.includes(id)) {
          if (appState.selectedTracks.length > 1) appState.selectedTracks = appState.selectedTracks.filter(function (x) { return x !== id; });
        } else appState.selectedTracks.push(id);
        try { localStorage.setItem(KEY_HERO_TRACKS, JSON.stringify(appState.selectedTracks)); } catch (e) {}
        renderHome();
      };
    });
    app.querySelectorAll('[data-hero-band]').forEach(function (b) {
      b.onclick = function () {
        const id = b.dataset.heroBand;
        if (appState.selectedBands.includes(id)) {
          if (appState.selectedBands.length > 1) appState.selectedBands = appState.selectedBands.filter(function (x) { return x !== id; });
        } else appState.selectedBands.push(id);
        try { localStorage.setItem(KEY_HERO_BANDS, JSON.stringify(appState.selectedBands)); } catch (e) {}
        renderHome();
      };
    });
    app.querySelectorAll('[data-go-unit]').forEach(function (b) {
      b.onclick = function () {
        openArena({
          unitId: b.dataset.goUnit,
          tracks: appState.selectedTracks.slice(),
          bands: appState.selectedBands.slice(),
          count: 5,
          autoStart: true
        });
      };
    });
    const rawPrintBtn = document.getElementById('home-raw-print-btn');
    if (rawPrintBtn) {
      rawPrintBtn.onclick = function () {
        appState.printState.docMode = 'raw_exam';
        if (!appState.printState.rawSchool && rawPapers.length) appState.printState.rawSchool = rawPapers[0].id;
        renderPrintCenter();
      };
    }
  }

  function openArena(initialFilter) {
    appState.view = 'arena';
    const app = document.getElementById('app');
    const bank = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    const units = typeof MATH_UNITS !== 'undefined' ? MATH_UNITS : [];
    const schools = typeof EXAM_RAW_PAPERS !== 'undefined' ? EXAM_RAW_PAPERS : [];
    arenaMod.mountArena(app, {
      bank: bank,
      units: units,
      schools: schools,
      userData: appState.userData,
      initialFilter: initialFilter || {},
      getScaffolds: function () { return appState.scaffolds; },
      onUpdateScaffold: updateScaffoldPatch,
      annotate: annotate,
      onRecord: recordAnswer,
      onBack: renderHome,
      onToast: toast
    });
  }

  /* --------------------------------------------------------------------------
     錯題本＋6 大迷思家長白話診斷卡 (Error Book)
     -------------------------------------------------------------------------- */
  function renderErrorBook() {
    appState.view = 'errors';
    const app = document.getElementById('app');
    const bank = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    const miscDict = typeof MISCONCEPTIONS !== 'undefined' ? MISCONCEPTIONS : {};
    const errIds = appState.userData.errorBook || [];
    const errItems = errIds.map(function (id) { return bank.find(function (q) { return q.id === id; }); }).filter(Boolean);

    const miscCardsHtml = Object.values(miscDict).map(function (m) {
      const matched = errItems.filter(function (q) { return q.misconceptionId === m.id; });
      return (
        `<div class="misc-card">` +
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">` +
        `<h4>${esc(m.title)}</h4><span class="q-tag">${matched.length} 題</span>` +
        `</div>` +
        `<p><b>為什麼容易錯：</b>${esc(m.why)}</p>` +
        `<p><b>陪讀口訣：</b>${esc(m.tip)}</p>` +
        (matched.length > 0 ? `<button type="button" class="btn sm primary" data-misc-drill="${esc(m.id)}">🎯 只練這類 (${matched.length})</button>` : '') +
        `</div>`
      );
    }).join('');

    app.innerHTML =
      `<div class="hero-card">` +
      `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">` +
      `<h2 style="margin:0;">🔥 個人錯題本與家長診斷卡（共 ${errItems.length} 題）</h2>` +
      `<div style="display:flex;gap:8px;flex-wrap:wrap;">` +
      `<button type="button" class="btn sm" id="err-home-btn">← 回首頁</button>` +
      (errItems.length > 0 ? `<button type="button" class="btn primary sm" id="err-practice-all">🚀 全部重練</button>` : '') +
      (errItems.length > 0 ? `<button type="button" class="btn amber sm" id="err-print-btn">🖨️ 錯題印成 A4 卷</button>` : '') +
      `</div></div>` +
      `<h3 style="margin:14px 0 6px;font-size:15.5px;">👨‍👩‍👦 為什麼錯？一年級 6 大迷思白話診斷</h3>` +
      `<div class="misconception-grid">${miscCardsHtml}</div>` +
      (errItems.length === 0
        ? `<p style="text-align:center;padding:24px;color:#475569;font-weight:700;">目前錯題本是空的！繼續保持超棒的！</p>`
        : `<div style="display:flex;flex-direction:column;gap:10px;">` +
          errItems.map(function (q) {
            const cnt = (appState.userData.errorCounts || {})[q.id] || 1;
            const mInfo = miscDict[q.misconceptionId];
            return (
              `<div style="padding:12px 14px;border-radius:16px;border:1.5px solid var(--line);background:#fff;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">` +
              `<div style="flex:1;min-width:220px;">` +
              `<div style="margin-bottom:4px;"><span class="q-tag unit">${esc(q.unitId)}</span> <span class="q-tag" style="background:#fee2e2;color:#b91c1c;">錯 ${cnt} 次</span> ${mInfo ? `<span class="q-tag">${esc(mInfo.title)}</span>` : ''}</div>` +
              `<div style="font-weight:700;line-height:1.9;">${annotate(q.question || '')}</div>` +
              `</div>` +
              `<div style="display:flex;gap:6px;">` +
              `<button type="button" class="btn sm primary" data-err-one="${esc(q.id)}">重練</button>` +
              `<button type="button" class="btn sm" data-err-remove="${esc(q.id)}">移出</button>` +
              `</div></div>`
            );
          }).join('') + `</div>`) +
      `</div>`;

    document.getElementById('err-home-btn').onclick = renderHome;
    const pracAll = document.getElementById('err-practice-all');
    if (pracAll) pracAll.onclick = function () { openArena({ fixedIds: errItems.map(function (q) { return q.id; }), mode: 'error_book', autoStart: true }); };
    const printBtn = document.getElementById('err-print-btn');
    if (printBtn) printBtn.onclick = function () {
      appState.printState.unitId = 'ERROR_BOOK';
      appState.printState.selectedIds = null;
      appState.printState.docMode = 'student';
      renderPrintCenter();
    };
    app.querySelectorAll('[data-misc-drill]').forEach(function (b) {
      b.onclick = function () {
        const ids = errItems.filter(function (q) { return q.misconceptionId === b.dataset.miscDrill; }).map(function (q) { return q.id; });
        openArena({ fixedIds: ids, mode: 'error_book', autoStart: true });
      };
    });
    app.querySelectorAll('[data-err-one]').forEach(function (b) {
      b.onclick = function () { openArena({ fixedIds: [b.dataset.errOne], mode: 'error_book', autoStart: true }); };
    });
    app.querySelectorAll('[data-err-remove]').forEach(function (b) {
      b.onclick = function () {
        const id = b.dataset.errRemove;
        appState.userData.errorBook = (appState.userData.errorBook || []).filter(function (x) { return x !== id; });
        appState.userData.updatedAt = Date.now();
        saveLocalUser(appState.userId, appState.userData);
        cloud.schedulePush(appState.userId, function () { return appState.userData; });
        refreshNav();
        renderErrorBook();
      };
    });
  }

  /* --------------------------------------------------------------------------
     A4 雙軌出卷與 14 校原卷直印 (Print Center + PrintQRCore v1.0.0)
     -------------------------------------------------------------------------- */
  function renderPrintStudentQuestion(q, idx) {
    const stem = root.PrintQRCore ? root.PrintQRCore.stripLeadingQuestionNumber(q.question || '') : (q.question || '');
    const visualHtml =
      (Array.isArray(q.visuals) && q.visuals.length && root.KidsMathG1 ? `<div class="q-visual-box">${root.KidsMathG1.renderVisuals(q.visuals.map(function (v) { return Object.assign({}, v, { showDiagnosis: false }); }), annotate)}</div>` : '') +
      (q.image ? `<div class="q-visual-box"><img src="${esc(q.image)}" alt="附圖"></div>` : '');

    const optsHtml = (q.qType === 'single' && Array.isArray(q.options))
      ? `<div class="print-opts">${q.options.map(function (o, i) { return `<div>(${i + 1}) ${annotate(typeof o === 'string' ? o : o.label || '')}</div>`; }).join('')}</div>`
      : '';

    const needsG1Box = q.qType === 'formula_build' || q.qType === 'handdraw' || q.unitId === 'U7' || q.unitId === 'U8';
    const workHtml = needsG1Box
      ? `<div class="print-g1-workbox"><div class="print-g1-draw-area">✏️ 畫 ○ 區：</div><div class="print-g1-eq-row"><span>算式：＿＿＿＿＿＿＿＿＿＿＿＿</span><span>答：（　　　）</span></div></div>`
      : '';

    return `<div class="print-q-block"><div class="print-q-stem">${idx + 1}. ${annotate(stem)}</div>${visualHtml}${optsHtml}${workHtml}</div>`;
  }

  function renderPrintAnswerQuestion(q, idx) {
    const stem = root.PrintQRCore ? root.PrintQRCore.stripLeadingQuestionNumber(q.question || '') : (q.question || '');
    const visualHtml = (Array.isArray(q.visuals) && q.visuals.length && root.KidsMathG1)
      ? `<div class="q-visual-box">${root.KidsMathG1.renderVisuals(q.visuals.map(function (v) { return Object.assign({}, v, { showDiagnosis: true }); }), annotate)}</div>`
      : '';
    const stepsHtml = (q.steps3 || []).map(function (s) { return `<div style="font-size:13px;line-height:1.9;">${annotate(s)}</div>`; }).join('');
    return (
      `<div class="print-q-block">` +
      `<div class="print-q-stem">${idx + 1}. ${annotate(stem)}</div>` +
      visualHtml +
      `<div style="padding:8px;background:#f8fafc;border-radius:8px;border:1px solid #cbd5e1;">` +
      stepsHtml +
      (q.parentTip ? `<div style="margin-top:4px;font-size:12px;color:#475569;">👨‍👩‍👦 陪讀提示：${esc(q.parentTip)}</div>` : '') +
      `</div></div>`
    );
  }

  function buildQrSvg(url) {
    if (typeof root.qrcode !== 'function') return '';
    try {
      const qr = root.qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      return qr.createSvgTag({ cellSize: 2, margin: 1 });
    } catch (e) {
      return '';
    }
  }

  function updatePrintPageStyle(orientation) {
    let styleEl = document.getElementById('dynamic-print-page-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'dynamic-print-page-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = orientation === 'landscape'
      ? '@page { size: A4 landscape; margin: 6mm; }'
      : '@page { size: A4 portrait; margin: 10mm; }';
  }

  function renderPrintCenter() {
    appState.view = 'print';
    const app = document.getElementById('app');
    const ps = appState.printState;
    const bank = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    const units = typeof MATH_UNITS !== 'undefined' ? MATH_UNITS : [];
    const rawPapers = typeof EXAM_RAW_PAPERS !== 'undefined' ? EXAM_RAW_PAPERS : [];
    const acc = syncMod.getAccount(appState.userId) || syncMod.ACCOUNTS[0];

    document.body.classList.toggle('print-hide-zhuyin', !ps.showZhuyin);

    const errSet = new Set(appState.userData.errorBook || []);
    const scopeMatches = function (q) {
      if (ps.unitId === 'ERROR_BOOK') return errSet.has(q.id);
      if (ps.unitId === 'EXAM_FINAL') return q.sourceType === 'exam' && (ps.schoolId === 'ALL' || q.schoolId === ps.schoolId);
      if (ps.unitId === 'ALL') return true;
      return q.unitId === ps.unitId || (Array.isArray(q.unitRefs) && q.unitRefs.includes(ps.unitId));
    };

    const batchDefs = [
      { id: 'ALL', label: '全部' },
      { id: 'textbook', label: '課本圖解', match: function (q) { return q.sourceType !== 'exam' && q.track === 'textbook'; } },
      { id: 'trap', label: '段考陷阱', match: function (q) { return q.sourceType !== 'exam' && q.track === 'trap'; } },
      { id: 'morning', label: '數感邏輯', match: function (q) { return q.sourceType !== 'exam' && q.track === 'morning'; } },
      { id: 'exam', label: '名校真題', match: function (q) { return q.sourceType === 'exam'; } }
    ];
    const bandDefs = [
      { id: 'ALL', label: '全部難度' },
      { id: '1', label: 'L1', match: function (q) { return String(q.level || 1) === '1'; } },
      { id: '2', label: 'L2', match: function (q) { return String(q.level || 1) === '2'; } },
      { id: '3', label: 'L3', match: function (q) { return String(q.level || 1) === '3'; } },
      { id: '4', label: 'L4', match: function (q) { return String(q.level || 1) === '4'; } },
      { id: '5', label: 'L5', match: function (q) { return String(q.level || 1) === '5'; } }
    ];

    const scopePool = bank.filter(scopeMatches);
    const cascade = root.PrintQRCore && typeof root.PrintQRCore.computeCascadeCounts === 'function'
      ? root.PrintQRCore.computeCascadeCounts({
          basePool: scopePool,
          batchDefs: batchDefs,
          bandDefs: bandDefs,
          activeBatch: ps.track,
          activeBand: ps.difficulty
        })
      : { pool: scopePool, batchCounts: { ALL: scopePool.length }, bandCounts: { ALL: scopePool.length }, activeBatch: 'ALL', activeBand: 'ALL' };

    ps.track = cascade.activeBatch;
    ps.difficulty = cascade.activeBand;
    const pool = cascade.pool;
    const maxLen = Math.max(1, pool.length);
    const actualCount = Math.min(Math.max(1, Number(ps.count) || 5), pool.length);

    if (!ps.selectedIds && ps.docMode !== 'raw_exam') {
      ps.selectedIds = pool.slice(0, actualCount).map(function (q) { return q.id; });
    }
    const idMap = new Map(bank.map(function (q) { return [q.id, q]; }));
    const selectedQuestions = (ps.selectedIds || []).map(function (id) { return idMap.get(id); }).filter(Boolean);

    const qrUrl = root.PrintQRCore
      ? root.PrintQRCore.buildPrintQrUrl({
          defaultPublicUrl: PUBLIC_BASE_URL,
          user: appState.userId,
          mode: ps.unitId === 'ERROR_BOOK' ? 'error_book' : 'qr_sheet',
          subj: 'g1_math',
          unit: ps.unitId,
          selected: selectedQuestions,
          bank: bank
        })
      : PUBLIC_BASE_URL;
    const qrSvg = buildQrSvg(qrUrl);

    let previewHtml = '';
    if (ps.docMode === 'raw_exam') {
      const paper = rawPapers.find(function (p) { return p.id === ps.rawSchool; }) || rawPapers[0];
      if (paper) {
        updatePrintPageStyle(paper.orientation);
        const imgs = (ps.rawDoc === 'answer' && paper.hasOfficialAnswer) ? paper.answerPages : paper.questionPages;
        previewHtml = imgs.map(function (src, i) {
          return (
            `<div class="paper ${paper.orientation === 'landscape' ? 'paper-landscape' : ''}">` +
            `<div style="font-size:11px;color:#64748b;margin-bottom:4px;" class="no-print">${esc(paper.title)} — 第 ${i + 1} / ${imgs.length} 頁（${ps.rawDoc === 'answer' ? '官方解答' : '原始試題'}）</div>` +
            `<img class="raw-exam-img" src="${esc(src)}" alt="${esc(paper.title)} 第 ${i + 1} 頁">` +
            `</div>`
          );
        }).join('');
      }
    } else {
      updatePrintPageStyle('portrait');
      const isStudent = ps.docMode === 'student';
      const bodyRows = selectedQuestions.length === 0
        ? `<p style="padding:24px;text-align:center;color:#64748b;">此篩選條件目前沒有題目，請調整範圍或點擊「重新抽題」。</p>`
        : selectedQuestions.map(function (q, idx) { return isStudent ? renderPrintStudentQuestion(q, idx) : renderPrintAnswerQuestion(q, idx); }).join('');

      previewHtml =
        `<div class="paper">` +
        `<div class="paper-header">` +
        `<div>` +
        `<h2 style="margin:0 0 4px;font-size:18px;">康軒一上數學練習卷（${isStudent ? '學生空白卷' : '家長圖解詳解卷'}）</h2>` +
        `<div style="font-size:13px;color:#334155;">學員：<strong>${esc(acc.name)}</strong> ｜ 範圍：${esc(ps.unitId)} ｜ 共 ${selectedQuestions.length} 題 ｜ 日期：＿＿＿＿月＿＿＿＿日</div>` +
        `</div>` +
        `<div class="paper-qr-box">${qrSvg}<div>手機掃碼對答案</div></div>` +
        `</div>` +
        bodyRows +
        `</div>`;
    }

    const rawSchoolOptions = rawPapers.map(function (p) {
      return `<option value="${esc(p.id)}" ${ps.rawSchool === p.id ? 'selected' : ''}>${esc(p.title)}${p.hasOfficialAnswer ? ' (含解答)' : ''}</option>`;
    }).join('');
    const activeRawPaper = rawPapers.find(function (p) { return p.id === ps.rawSchool; }) || rawPapers[0];

    app.innerHTML =
      `<div class="print-layout">` +
      `<aside class="print-config-card no-print">` +
      `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">` +
      `<h2 style="margin:0;font-size:17px;">🖨️ A4 出卷中心</h2>` +
      `<button type="button" class="btn sm" id="print-home-btn">← 回首頁</button>` +
      `</div>` +
      `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">` +
      `<button type="button" class="chip-btn ${ps.docMode === 'student' ? 'active' : ''}" data-p-mode="student">📝 學生空白卷</button>` +
      `<button type="button" class="chip-btn ${ps.docMode === 'answer_key' ? 'active' : ''}" data-p-mode="answer_key">🔑 家長詳解卷</button>` +
      `<button type="button" class="chip-btn ${ps.docMode === 'raw_exam' ? 'active' : ''}" data-p-mode="raw_exam">🏫 14 校原卷直印</button>` +
      `</div>` +
      (ps.docMode === 'raw_exam'
        ? `<div style="display:flex;flex-direction:column;gap:10px;">` +
          `<label style="font-size:13px;font-weight:800;">選擇學校考卷：<select id="print-raw-school-select" style="width:100%;margin-top:4px;padding:8px;border-radius:10px;border:1.5px solid #cbd5e1;">${rawSchoolOptions}</select></label>` +
          (activeRawPaper && activeRawPaper.hasOfficialAnswer
            ? `<div style="display:flex;gap:6px;"><button type="button" class="chip-btn ${ps.rawDoc === 'question' ? 'active' : ''}" data-raw-doc="question">原始題目卷</button><button type="button" class="chip-btn ${ps.rawDoc === 'answer' ? 'active' : ''}" data-raw-doc="answer">官方解答卷</button></div>`
            : `<div style="font-size:12.5px;color:#64748b;">此校無官方解答 PDF，僅提供題目原卷列印。</div>`) +
          `<button type="button" class="btn primary" id="do-print-btn">🖨️ 立即列印 A4</button>` +
          `</div>`
        : `<div style="display:flex;flex-direction:column;gap:10px;">` +
          `<div><div style="font-size:13px;font-weight:800;margin-bottom:5px;">1. 單元範圍</div><div style="display:flex;flex-wrap:wrap;gap:5px;">` +
          ['ALL'].concat(units.map(function (u) { return u.id; }), ['EXAM_FINAL', 'ERROR_BOOK']).map(function (uid) {
            return `<button type="button" class="chip-btn ${ps.unitId === uid ? 'active' : ''}" data-p-unit="${uid}">${uid === 'ALL' ? '全部' : uid === 'EXAM_FINAL' ? '🏆 名校' : uid === 'ERROR_BOOK' ? '🔥 錯題(' + errSet.size + ')' : uid}</button>`;
          }).join('') +
          `</div></div>` +
          `<div><div style="font-size:13px;font-weight:800;margin-bottom:5px;">2. 題型軌道</div><div style="display:flex;flex-wrap:wrap;gap:5px;">` +
          batchDefs.map(function (def) {
            const cnt = cascade.batchCounts[def.id] || 0;
            return `<button type="button" class="chip-btn ${ps.track === def.id ? 'active' : ''}" data-p-track="${def.id}" ${def.id !== 'ALL' && cnt === 0 ? 'disabled' : ''}>${esc(def.label)} (${cnt})</button>`;
          }).join('') +
          `</div></div>` +
          `<div><div style="font-size:13px;font-weight:800;margin-bottom:5px;">3. 題數（上限 ${pool.length} 題）</div>` +
          `<div style="display:flex;align-items:center;gap:8px;">` +
          `<input type="range" id="print-q-range" min="1" max="${maxLen}" value="${actualCount}" style="flex:1;">` +
          `<input type="number" id="print-q-count-input" min="1" max="${maxLen}" value="${actualCount}" style="width:64px;padding:6px;border-radius:8px;border:1.5px solid #cbd5e1;font-weight:800;">` +
          `</div></div>` +
          `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:#f8fafc;border-radius:10px;">` +
          `<span style="font-size:13px;font-weight:800;">列印右置注音</span>` +
          `<button type="button" class="chip-btn ${ps.showZhuyin ? 'active' : ''}" id="print-zhuyin-toggle">${ps.showZhuyin ? '🔤 含注音' : '純國字'}</button>` +
          `</div>` +
          `<div style="display:flex;gap:8px;">` +
          `<button type="button" class="btn" id="redraw-print-btn" style="flex:1;">🎲 重抽</button>` +
          `<button type="button" class="btn primary" id="do-print-btn" style="flex:1;">🖨️ 列印 A4</button>` +
          `</div></div>`) +
      `</aside>` +
      `<section class="paper-preview-wrap">${previewHtml}</section>` +
      `</div>`;

    document.getElementById('print-home-btn').onclick = function () {
      document.body.classList.remove('print-hide-zhuyin');
      renderHome();
    };
    app.querySelectorAll('[data-p-mode]').forEach(function (b) {
      b.onclick = function () {
        ps.docMode = b.dataset.pMode;
        if (ps.docMode === 'raw_exam' && !ps.rawSchool && rawPapers.length) ps.rawSchool = rawPapers[0].id;
        renderPrintCenter();
      };
    });
    const rawSel = document.getElementById('print-raw-school-select');
    if (rawSel) rawSel.onchange = function () { ps.rawSchool = rawSel.value; renderPrintCenter(); };
    app.querySelectorAll('[data-raw-doc]').forEach(function (b) {
      b.onclick = function () { ps.rawDoc = b.dataset.rawDoc; renderPrintCenter(); };
    });
    app.querySelectorAll('[data-p-unit]').forEach(function (b) {
      b.onclick = function () { ps.unitId = b.dataset.pUnit; ps.selectedIds = null; renderPrintCenter(); };
    });
    app.querySelectorAll('[data-p-track]').forEach(function (b) {
      b.onclick = function () { ps.track = b.dataset.pTrack; ps.selectedIds = null; renderPrintCenter(); };
    });
    const rng = document.getElementById('print-q-range');
    const numInp = document.getElementById('print-q-count-input');
    const applyNewCount = function (val) {
      ps.count = Math.min(Math.max(1, parseInt(val, 10) || 1), Math.max(1, pool.length));
      ps.selectedIds = null;
      renderPrintCenter();
    };
    if (rng) rng.onchange = function () { applyNewCount(rng.value); };
    if (numInp) numInp.onchange = function () { applyNewCount(numInp.value); };
    const zyBtn = document.getElementById('print-zhuyin-toggle');
    if (zyBtn) zyBtn.onclick = function () { ps.showZhuyin = !ps.showZhuyin; renderPrintCenter(); };
    const redraw = document.getElementById('redraw-print-btn');
    if (redraw) redraw.onclick = function () {
      const shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
      ps.selectedIds = shuffled.slice(0, actualCount).map(function (q) { return q.id; });
      renderPrintCenter();
    };
    const doPrint = document.getElementById('do-print-btn');
    if (doPrint) doPrint.onclick = function () { window.print(); };
  }

  /* --------------------------------------------------------------------------
     匯出給 AI (AIExportCore)
     -------------------------------------------------------------------------- */
  function renderExportCenter() {
    appState.view = 'export';
    const app = document.getElementById('app');
    const bank = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    const unitTitleMap = {};
    if (typeof MATH_UNITS !== 'undefined') MATH_UNITS.forEach(function (u) { unitTitleMap[u.id] = u.title; });
    const allQuestionsMap = {};
    bank.forEach(function (q) {
      const uid = q.unitId || 'U6';
      const opts = Array.isArray(q.options) ? q.options.map(function (o) { return typeof o === 'string' ? o : o.label || ''; }) : [];
      allQuestionsMap[q.id] = {
        code: q.id,
        unit: unitTitleMap[uid] || uid,
        cat: q.track || 'exam',
        sch: q.schoolId || '康軒一上',
        q: q.question || '',
        opts: opts.join(' | '),
        correct: q.qType === 'single' && opts[q.answer] != null ? opts[q.answer] : JSON.stringify(q.answer),
        trap: q.misconceptionId || '',
        concept: q.parentTip || ''
      };
    });
    const acc = syncMod.getAccount(appState.userId) || syncMod.ACCOUNTS[0];

    if (root.AIExportCore && typeof root.AIExportCore.mountExportCenter === 'function') {
      root.AIExportCore.mountExportCenter(app, {
        subjectKey: 'g1_math',
        logsNode: 'g1_math_logs',
        dbUrl: syncMod.FIREBASE_DB_URL,
        uid: appState.userId,
        user: acc,
        supportsSlow: true,
        allQuestionsMap: allQuestionsMap,
        errorBookIds: appState.userData.errorBook || [],
        errorCounts: appState.userData.errorCounts || {},
        slowIds: appState.userData.uncertainIds || [],
        localLogs: appState.recentLogs || [],
        onBack: renderHome,
        onToast: toast,
        downloadFilenamePrefix: '一上數學AI練習'
      });
    } else {
      app.innerHTML = '<div class="hero-card"><p>AI 匯出模組載入中...</p></div>';
    }
  }

  /* --------------------------------------------------------------------------
     啟動流程 (QR 掃碼 / ?user= 專屬連結)
     -------------------------------------------------------------------------- */
  function bootstrap() {
    try {
      const savedFont = localStorage.getItem(KEY_FONT_IDX);
      if (savedFont !== null) appState.fontIdx = Math.min(FONT_LEVELS.length - 1, Math.max(0, parseInt(savedFont, 10) || 2));
      const savedTracks = JSON.parse(localStorage.getItem(KEY_HERO_TRACKS) || 'null');
      if (Array.isArray(savedTracks) && savedTracks.length > 0) {
        const validT = savedTracks.filter(function (id) { return HERO_TRACK_DEFS.some(function (d) { return d.id === id; }); });
        if (validT.length > 0) appState.selectedTracks = validT;
      }
      const savedBands = JSON.parse(localStorage.getItem(KEY_HERO_BANDS) || 'null');
      if (Array.isArray(savedBands) && savedBands.length > 0) {
        const validB = savedBands.filter(function (id) { return HERO_BAND_DEFS.some(function (d) { return d.id === id; }); });
        if (validB.length > 0) appState.selectedBands = validB;
      }
    } catch (e) {}

    applyTopbarToggleStates();
    applyFontScale();

    const params = new URLSearchParams(window.location.search || '');
    const userParam = (params.get('user') || '').trim();
    let initialUid = '';
    try { initialUid = localStorage.getItem(KEY_ACTIVE_USER) || ''; } catch (e) {}
    const confirmed = (function () { try { return localStorage.getItem(KEY_USER_CONFIRMED) === '1'; } catch (e) { return false; } })();

    if (userParam) {
      appState.userId = syncMod.normalizeUserId(userParam);
      try {
        localStorage.setItem(KEY_ACTIVE_USER, appState.userId);
        localStorage.setItem(KEY_USER_CONFIRMED, '1');
      } catch (e) {}
    } else if (initialUid) {
      appState.userId = syncMod.normalizeUserId(initialUid);
    } else if (!confirmed) {
      appState.userId = syncMod.DEFAULT_USER_ID;
      appState.needsUserPrompt = true;
    }

    appState.userData = loadLocalUser(appState.userId);
    appState.recentLogs = loadLocalLogs(appState.userId);
    refreshNav();
    syncWithCloud(appState.userId);

    document.getElementById('nav-home').onclick = renderHome;
    document.getElementById('nav-arena').onclick = function () {
      openArena({ unitId: 'ALL', tracks: appState.selectedTracks.slice(), bands: appState.selectedBands.slice() });
    };
    document.getElementById('nav-errors').onclick = renderErrorBook;
    document.getElementById('nav-print').onclick = function () { renderPrintCenter(); };
    document.getElementById('nav-export').onclick = renderExportCenter;
    document.getElementById('nav-user').onclick = function () { openUserModal(); };

    document.getElementById('nav-bopomofo-toggle').onclick = function () {
      updateScaffoldPatch({ bopomofoOn: !appState.scaffolds.bopomofoOn });
    };
    document.getElementById('nav-auto-tts-toggle').onclick = function () {
      updateScaffoldPatch({ autoTtsOn: !appState.scaffolds.autoTtsOn });
      toast(appState.scaffolds.autoTtsOn ? '已開啟進新題自動念題' : '已關閉自動念題');
    };
    document.getElementById('nav-font').onclick = function () {
      appState.fontIdx = (appState.fontIdx + 1) % FONT_LEVELS.length;
      try { localStorage.setItem(KEY_FONT_IDX, String(appState.fontIdx)); } catch (e) {}
      applyFontScale();
    };
    document.getElementById('nav-sound').onclick = function () {
      if (root.G1Sound) {
        root.G1Sound.setEnabled(!root.G1Sound.isEnabled());
        refreshNav();
      }
    };

    const bank = typeof QUESTION_BANK !== 'undefined' ? QUESTION_BANK : [];
    if ((params.has('quiz_ids') || params.has('q_idx')) && root.PrintQRCore) {
      const resolved = root.PrintQRCore.resolveOrderedItemsFromParams(window.location.search, bank);
      if (resolved && Array.isArray(resolved.items) && resolved.items.length > 0) {
        openArena({
          fixedIds: resolved.items.map(function (q) { return q.id; }),
          mode: resolved.modeParam || 'qr_sheet',
          autoStart: true
        });
        if (appState.needsUserPrompt) openUserModal({ firstVisit: true });
        return;
      }
    }

    renderHome();
    if (appState.needsUserPrompt) {
      openUserModal({ firstVisit: true });
    }
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})(typeof globalThis !== 'undefined' ? globalThis : this);
