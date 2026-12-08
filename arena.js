/* ==========================================================================
   國小一年級數學特訓 — 考場核心 (arena.js)
   支援：5 題恐龍腳印短衝刺、學習鷹架漸撤開關、6 種小一互動題型、
         小數減大數反寫攔截、浮動小點數板、Auto-TTS 與 46×42px 熱力題號盤
   ========================================================================== */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.G1MathArena = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const SCAFFOLDS_KEY = 'g1_math_scaffolds';
  const DEFAULT_SCAFFOLDS = {
    studyMode: 'practice',       // 'practice' | 'mock_exam'
    bopomofoOn: true,
    autoTtsOn: false,
    keywordHighlightOn: true,
    counterDrawerEnabled: true,
    secondChanceOn: true
  };

  function loadScaffolds() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(SCAFFOLDS_KEY) : null;
      if (!raw) return Object.assign({}, DEFAULT_SCAFFOLDS);
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_SCAFFOLDS, parsed || {});
    } catch (e) {
      return Object.assign({}, DEFAULT_SCAFFOLDS);
    }
  }

  function saveScaffolds(scaffolds) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(SCAFFOLDS_KEY, JSON.stringify(Object.assign({}, DEFAULT_SCAFFOLDS, scaffolds || {})));
      }
    } catch (e) {}
  }

  function computeEffectiveScaffolds(scaffolds) {
    const s = Object.assign({}, DEFAULT_SCAFFOLDS, scaffolds || {});
    const isLocked = s.studyMode === 'mock_exam';
    return {
      studyMode: isLocked ? 'mock_exam' : 'practice',
      isLocked: isLocked,
      bopomofoOn: !!s.bopomofoOn,
      autoTtsOn: !!s.autoTtsOn,
      keywordHighlightOn: isLocked ? false : !!s.keywordHighlightOn,
      counterDrawerEnabled: isLocked ? false : !!s.counterDrawerEnabled,
      secondChanceOn: isLocked ? false : !!s.secondChanceOn
    };
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function heatClass(okCnt, errCnt) {
    const net = (errCnt || 0) - (okCnt || 0);
    if (net >= 3) return 'heat-hot2';
    if (net >= 1) return 'heat-hot1';
    if (errCnt > 0 && net === 0) return 'heat-warm';
    if (okCnt >= 2 && errCnt === 0) return 'heat-master';
    if (okCnt >= 1) return 'heat-cool';
    return '';
  }

  /**
   * 在不破壞 <ruby>、<rt> 與 <svg> 標籤的前提下高亮關鍵詞
   */
  function applyKeywordHighlight(htmlStr, keywords) {
    const html = String(htmlStr || '');
    if (!Array.isArray(keywords) || keywords.length === 0) return html;
    // 只針對標籤外的純文字片段，或直接將相鄰的單字 ruby 序列包覆不易失誤
    // 先把已渲染為 <ruby><span class="zy-base">字</span>...</ruby> 的文字正規處理：
    // 若無 HTML 標籤則直接 replace；若有 ruby，先以非破壞方式比對裸字或完整單詞
    if (!html.includes('<')) {
      let out = html;
      keywords.forEach(function (kw) {
        if (!kw) return;
        const safe = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        out = out.replace(new RegExp(safe, 'g'), '<mark class="kw-highlight">' + kw + '</mark>');
      });
      return out;
    }

    // 拆開 HTML tag 與 text node：把每個字元(包含它所屬的 <ruby>...</ruby>)序列化來比對關鍵詞
    const units = [];
    const tokenRe = /<ruby\b[^>]*>[\s\S]*?<\/ruby>|<span\b[^>]*class="[^"]*\bzy-base\b[^"]*"[^>]*>[\s\S]*?<\/span>|<[^>]+>|[^<]/gi;
    let m;
    while ((m = tokenRe.exec(html)) !== null) {
      const tok = m[0];
      if (tok.startsWith('<ruby') || tok.startsWith('<span')) {
        const plain = tok.replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi, '').replace(/<[^>]+>/g, '');
        units.push({ html: tok, ch: plain });
      } else if (tok.startsWith('<')) {
        units.push({ html: tok, ch: '' });
      } else {
        units.push({ html: tok, ch: tok });
      }
    }

    // 只針對含單字單位組建索引表
    const charUnits = [];
    units.forEach(function (u, idx) {
      if (u.ch) {
        charUnits.push({ idx: idx, ch: u.ch });
      }
    });
    const plainFull = charUnits.map(function (c) { return c.ch; }).join('');
    const markStart = new Set();
    const markEnd = new Set();

    keywords.forEach(function (kw) {
      const target = String(kw || '').trim();
      if (!target) return;
      let pos = 0;
      while ((pos = plainFull.indexOf(target, pos)) !== -1) {
        const startUnitIdx = charUnits[pos].idx;
        const endUnitIdx = charUnits[pos + target.length - 1].idx;
        markStart.add(startUnitIdx);
        markEnd.add(endUnitIdx);
        pos += target.length;
      }
    });

    let res = '';
    units.forEach(function (u, idx) {
      if (markStart.has(idx)) res += '<mark class="kw-highlight">';
      res += u.html;
      if (markEnd.has(idx)) res += '</mark>';
    });
    return res;
  }

  /**
   * 驗證小一算式積木輸入，攔截「小數減大數」經典反寫錯誤
   */
  function validateFormulaInput(tokens, check, expectedAnswerStr) {
    const arr = Array.isArray(tokens) ? tokens.map(function (t) { return String(t).trim(); }).filter(Boolean) : [];
    const expr = arr.join('')
      .replace(/＋/g, '+')
      .replace(/－/g, '-')
      .replace(/＝/g, '=');

    const m = expr.match(/^(\d+)([+-])(\d+)=(\d+)$/);
    if (!m) {
      return { ok: false, reason: 'incomplete', message: '算式還沒拼完整喔！需要「數字 ＋/－ 數字 ＝ 答案」。' };
    }
    const left = parseInt(m[1], 10);
    const op = m[2];
    const right = parseInt(m[3], 10);
    const rhs = parseInt(m[4], 10);

    if (op === '-' && left < right) {
      return {
        ok: false,
        reason: 'reversed_sub',
        message: `💡 小提醒：${left} 比 ${right} 小，不夠減喔！減法要把比較大的數字放最前面：試試「${right} - ${left}」。`
      };
    }

    const actual = op === '+' ? (left + right) : (left - right);
    if (actual !== rhs) {
      return {
        ok: false,
        reason: 'calc_mismatch',
        message: `算一算：${left} ${op} ${right} 不是 ${rhs} 喔，用小點數板再數一次！`
      };
    }

    if (check && check.kind) {
      if (check.kind === 'add') {
        const matchNums = (op === '+') &&
          ((left === check.a && right === check.b) || (left === check.b && right === check.a)) &&
          rhs === check.expected;
        return matchNums
          ? { ok: true, reason: 'ok', message: '太棒了！算式和答案都完全正確！' }
          : { ok: false, reason: 'wrong_numbers', message: '算式用的數字跟題目好像不一樣喔，再看清楚題目！' };
      }
      if (check.kind === 'sub' || check.kind === 'cmp_diff') {
        const matchSub = (op === '-') && left === check.a && right === check.b && rhs === check.expected;
        return matchSub
          ? { ok: true, reason: 'ok', message: '太棒了！大數減小數完全正確！' }
          : { ok: false, reason: 'wrong_numbers', message: '減法要從全部（或大數）減去拿走（或小數）喔！' };
      }
      if (check.kind === 'split10') {
        const matchSplit = (op === '+' && left + right === 10 && rhs === 10) ||
          (op === '-' && left === 10 && rhs === check.expected);
        return matchSplit
          ? { ok: true, reason: 'ok', message: '湊 10 成功！' }
          : { ok: false, reason: 'wrong_numbers', message: '目標是 10 的分與合喔，再檢查看看！' };
      }
    }

    if (expectedAnswerStr) {
      const normExp = String(expectedAnswerStr).replace(/\s+/g, '').replace(/＋/g, '+').replace(/－/g, '-').replace(/＝/g, '=');
      if (expr === normExp) return { ok: true, reason: 'ok', message: '答對了！' };
      return { ok: false, reason: 'wrong_numbers', message: '算式跟題意不太一樣喔，再檢查看看！' };
    }
    return { ok: true, reason: 'ok', message: '答對了！' };
  }

  function mountArena(containerEl, ctx) {
    const bank = Array.isArray(ctx.bank) ? ctx.bank : [];
    const init = ctx.initialFilter || {};
    const defaultCount = 5;

    const ALL_TRACKS = ['textbook', 'trap', 'morning', 'exam'];
    const ALL_BANDS = ['basic', 'standard', 'challenge'];

    function getTrackForQ(q) {
      return q.sourceType === 'exam' ? 'exam' : (q.track || 'textbook');
    }

    function getBandForQ(q) {
      const lv = Number((q && q.level) || 1);
      if (lv <= 2) return 'basic';
      if (lv <= 4) return 'standard';
      return 'challenge';
    }

    const state = {
      unitId: init.unitId || 'ALL',
      tracks: Array.isArray(init.tracks) && init.tracks.length ? init.tracks.slice() : ALL_TRACKS.slice(),
      bands: Array.isArray(init.bands) && init.bands.length ? init.bands.slice() : ALL_BANDS.slice(),
      schoolId: init.schoolId || 'ALL',
      mode: init.mode || 'practice',
      sliceCount: init.count != null ? init.count : defaultCount,
      fixedIds: Array.isArray(init.fixedIds) ? init.fixedIds : null,
      showConfig: !init.autoStart,
      quizList: [],
      cursor: 0,
      answers: {},         // qId -> { res, picked, elapsedSec }
      retriedOnce: {},     // qId -> true (練習模式首次提示重試)
      draftTap: {},        // qId -> string | string[]
      draftFormula: {},    // qId -> string[]
      formulaWarn: {},     // qId -> string
      draftOrder: {},      // qId -> string[]
      draftMatch: {},      // qId -> { activeLeft: null, pairs: {} }
      handdrawOpen: {},    // qId -> true
      counterOpen: false,
      counterState: root.KidsMathG1 ? root.KidsMathG1.createCounterBoardState(30) : null,
      drawerOpen: true,
      startedAt: Date.now(),
      finished: false
    };

    function getScaffolds() {
      const raw = typeof ctx.getScaffolds === 'function' ? ctx.getScaffolds() : loadScaffolds();
      return computeEffectiveScaffolds(raw);
    }

    function annotate(txt) {
      return typeof ctx.annotate === 'function' ? ctx.annotate(txt) : esc(txt);
    }

    function getFilteredPool() {
      if (state.fixedIds && state.fixedIds.length > 0) {
        const map = new Map(bank.map(function (q) { return [q.id, q]; }));
        return state.fixedIds.map(function (id) { return map.get(id); }).filter(Boolean);
      }
      return bank.filter(function (q) {
        if (state.unitId === 'ERROR_BOOK') {
          if (!(ctx.userData.errorBook || []).includes(q.id)) return false;
        } else if (state.unitId === 'EXAM_FINAL') {
          if (q.sourceType !== 'exam') return false;
          if (state.schoolId !== 'ALL' && q.schoolId !== state.schoolId) return false;
        } else if (state.unitId !== 'ALL') {
          const matchesUnit = q.unitId === state.unitId ||
            (Array.isArray(q.unitRefs) && q.unitRefs.includes(state.unitId));
          if (!matchesUnit) return false;
        }
        if (state.tracks.length > 0 && state.tracks.length < ALL_TRACKS.length) {
          if (!state.tracks.includes(getTrackForQ(q))) return false;
        }
        if (state.bands.length > 0 && state.bands.length < ALL_BANDS.length) {
          if (!state.bands.includes(getBandForQ(q))) return false;
        }
        return true;
      });
    }

    function startSession() {
      if (root.G1TTS) root.G1TTS.stop();
      const pool = getFilteredPool();
      if (pool.length === 0) {
        if (ctx.onToast) ctx.onToast('這個條件下目前沒有題目，換個單元或篩選試試看！');
        return;
      }
      const ordered = state.fixedIds ? pool : shuffleArray(pool);
      const count = state.sliceCount === 'ALL' ? ordered.length : Math.min(ordered.length, Number(state.sliceCount) || defaultCount);
      state.quizList = ordered.slice(0, count);
      state.cursor = 0;
      state.answers = {};
      state.retriedOnce = {};
      state.draftTap = {};
      state.draftFormula = {};
      state.formulaWarn = {};
      state.draftOrder = {};
      state.draftMatch = {};
      state.handdrawOpen = {};
      state.startedAt = Date.now();
      state.finished = false;
      state.showConfig = false;
      if (state.counterState && root.KidsMathG1) {
        root.KidsMathG1.resetCounterBoard(state.counterState, false);
      }
      render();
    }

    function finalizeAnswer(q, res, pickedVal) {
      const elapsedSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
      state.answers[q.id] = { res: res, picked: pickedVal, elapsedSec: elapsedSec };
      if (root.G1Sound) {
        if (res === 'ok') root.G1Sound.ok();
        else if (res === 'slow') root.G1Sound.slow();
        else root.G1Sound.bad();
      }
      if (typeof ctx.onRecord === 'function') {
        ctx.onRecord(q, res, pickedVal, elapsedSec);
      }
      render();
    }

    function renderConfig() {
      const pool = getFilteredPool();
      const eff = getScaffolds();
      const rawScaffolds = typeof ctx.getScaffolds === 'function' ? ctx.getScaffolds() : loadScaffolds();
      const units = ctx.units || [];
      const schools = ctx.schools || [];

      const unitButtons = [
        { id: 'ALL', label: '🌟 全部單元' },
        ...units.map(function (u) { return { id: u.id, label: u.icon + ' ' + u.id + ' ' + u.title }; }),
        { id: 'EXAM_FINAL', label: '🏆 14校期末真題' },
        { id: 'ERROR_BOOK', label: '🔥 個人錯題本' }
      ];

      containerEl.innerHTML =
        `<div class="hero-card">` +
        `<div class="hero-top">` +
        `<div><h2 class="hero-title">🎯 準備開始小任務</h2><p class="hero-sub">選好範圍和模式，每次 5 題剛剛好不累！</p></div>` +
        `<button type="button" class="btn sm" id="arena-back-home">← 回首頁</button>` +
        `</div>` +
        `<div class="scaffold-panel">` +
        `<div class="scaffold-head">` +
        `<strong>🛠️ 練習模式與小工具開關</strong>` +
        `<div class="mode-switch-group">` +
        `<button type="button" class="mode-pill ${!eff.isLocked ? 'active' : ''}" data-study-mode="practice">🌱 練習陪跑</button>` +
        `<button type="button" class="mode-pill is-mock ${eff.isLocked ? 'active' : ''}" data-study-mode="mock_exam">📝 段考實戰 (無輔助)</button>` +
        `</div></div>` +
        `<div class="scaffold-chips">` +
        `<button type="button" class="chip-btn ${rawScaffolds.keywordHighlightOn ? 'active' : ''} ${eff.isLocked ? 'is-locked' : ''}" data-toggle-scaf="keywordHighlightOn" ${eff.isLocked ? 'disabled' : ''}>🖍️ 關鍵詞高亮：${eff.keywordHighlightOn ? '開' : '關'}</button>` +
        `<button type="button" class="chip-btn ${rawScaffolds.counterDrawerEnabled ? 'active' : ''} ${eff.isLocked ? 'is-locked' : ''}" data-toggle-scaf="counterDrawerEnabled" ${eff.isLocked ? 'disabled' : ''}>🧮 小點數板：${eff.counterDrawerEnabled ? '可用' : '停用'}</button>` +
        `<button type="button" class="chip-btn ${rawScaffolds.secondChanceOn ? 'active' : ''} ${eff.isLocked ? 'is-locked' : ''}" data-toggle-scaf="secondChanceOn" ${eff.isLocked ? 'disabled' : ''}>💡 錯題二次重試：${eff.secondChanceOn ? '開' : '關'}</button>` +
        `</div>` +
        (eff.isLocked ? `<div class="mock-lock-banner">📝 目前為「段考實戰模式」，已鎖定關閉小點數板、關鍵詞高亮與二次重試，模擬學校真實考卷！</div>` : '') +
        `</div>` +
        `<div class="filter-strip" style="margin-top:14px;">` +
        `<div class="filter-row"><span class="filter-label">單元範圍</span>` +
        unitButtons.map(function (u) {
          return `<button type="button" class="chip-btn ${state.unitId === u.id ? 'active' : ''}" data-cfg-unit="${esc(u.id)}">${esc(u.label)}</button>`;
        }).join('') +
        `</div>` +
        (state.unitId === 'EXAM_FINAL'
          ? `<div class="filter-row"><span class="filter-label">學校篩選</span><select id="cfg-school-sel" style="padding:7px 12px;border-radius:10px;border:1.5px solid var(--line);font-weight:700;"><option value="ALL">全部 14 校</option>` +
            schools.map(function (s) { return `<option value="${esc(s.id)}" ${state.schoolId === s.id ? 'selected' : ''}>${esc(s.title)}</option>`; }).join('') +
            `</select></div>`
          : '') +
        `<div class="filter-row"><span class="filter-label">題型軌道</span>` +
        [
          { id: 'textbook', label: '📖 課本圖解' },
          { id: 'trap', label: '🎯 段考陷阱' },
          { id: 'morning', label: '🧠 數感邏輯' },
          { id: 'exam', label: '🏆 名校真題' }
        ].map(function (t) {
          const on = state.tracks.includes(t.id);
          return `<button type="button" class="chip-btn ${on ? 'active' : ''}" data-cfg-track="${t.id}">${t.label}</button>`;
        }).join('') +
        `</div>` +
        `<div class="filter-row"><span class="filter-label">每次題數</span>` +
        [5, 8, 10, 'ALL'].map(function (c) {
          return `<button type="button" class="chip-btn ${state.sliceCount === c ? 'active' : ''}" data-cfg-count="${c}">${c === 'ALL' ? '全部 (' + pool.length + ')' : c + ' 題'}</button>`;
        }).join('') +
        `</div></div>` +
        `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">` +
        `<span style="font-weight:800;color:var(--ink-2);">符合條件共有 <b>${pool.length}</b> 題</span>` +
        `<button type="button" class="btn primary lg" id="arena-start-btn" ${pool.length === 0 ? 'disabled' : ''}>🦕 開始挑戰（${Math.min(pool.length, state.sliceCount === 'ALL' ? pool.length : state.sliceCount)} 題）</button>` +
        `</div></div>`;

      containerEl.querySelector('#arena-back-home').onclick = ctx.onBack;
      containerEl.querySelector('#arena-start-btn').onclick = startSession;
      containerEl.querySelectorAll('[data-study-mode]').forEach(function (b) {
        b.onclick = function () {
          if (typeof ctx.onUpdateScaffold === 'function') {
            ctx.onUpdateScaffold({ studyMode: b.getAttribute('data-study-mode') });
          }
          render();
        };
      });
      containerEl.querySelectorAll('[data-toggle-scaf]').forEach(function (b) {
        b.onclick = function () {
          const key = b.getAttribute('data-toggle-scaf');
          if (typeof ctx.onUpdateScaffold === 'function') {
            ctx.onUpdateScaffold({ [key]: !rawScaffolds[key] });
          }
          render();
        };
      });
      containerEl.querySelectorAll('[data-cfg-unit]').forEach(function (b) {
        b.onclick = function () { state.unitId = b.getAttribute('data-cfg-unit'); render(); };
      });
      const schSel = containerEl.querySelector('#cfg-school-sel');
      if (schSel) schSel.onchange = function () { state.schoolId = schSel.value; render(); };
      containerEl.querySelectorAll('[data-cfg-track]').forEach(function (b) {
        b.onclick = function () {
          const tid = b.getAttribute('data-cfg-track');
          if (state.tracks.includes(tid)) {
            if (state.tracks.length > 1) state.tracks = state.tracks.filter(function (x) { return x !== tid; });
          } else {
            state.tracks.push(tid);
          }
          render();
        };
      });
      containerEl.querySelectorAll('[data-cfg-count]').forEach(function (b) {
        b.onclick = function () {
          const raw = b.getAttribute('data-cfg-count');
          state.sliceCount = raw === 'ALL' ? 'ALL' : Number(raw);
          render();
        };
      });
    }

    function renderSummary() {
      if (root.G1Sound) root.G1Sound.fanfare();
      const total = state.quizList.length;
      let okCnt = 0;
      let slowCnt = 0;
      let badCnt = 0;
      state.quizList.forEach(function (q) {
        const a = state.answers[q.id];
        if (!a) return;
        if (a.res === 'ok') okCnt++;
        else if (a.res === 'slow') slowCnt++;
        else badCnt++;
      });

      containerEl.innerHTML =
        `<div class="hero-card" style="text-align:center;">` +
        `<div style="font-size:52px;margin-bottom:6px;">🦕⭐</div>` +
        `<h2 class="hero-title">太棒了！完成 ${total} 題小任務！</h2>` +
        `<div class="hero-stats" style="justify-content:center;">` +
        `<div class="stat-pill">✅ 答對 <b>${okCnt}</b></div>` +
        (slowCnt ? `<div class="stat-pill">⏳ 想很久 <b>${slowCnt}</b></div>` : '') +
        `<div class="stat-pill">❌ 再加油 <b>${badCnt}</b></div>` +
        `</div>` +
        `<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">` +
        `<button type="button" class="btn primary lg" id="sum-retry-btn">🔄 再練 5 題</button>` +
        `<button type="button" class="btn lg" id="sum-home-btn">🏠 回首頁</button>` +
        `</div></div>`;

      containerEl.querySelector('#sum-retry-btn').onclick = startSession;
      containerEl.querySelector('#sum-home-btn').onclick = ctx.onBack;
    }

    function renderQuestionView() {
      const q = state.quizList[state.cursor];
      if (!q) return renderConfig();
      const eff = getScaffolds();
      const ans = state.answers[q.id];
      const isDone = !!ans;

      // 恐龍腳印進度條
      const dinoHtml = state.quizList.map(function (item, idx) {
        const a = state.answers[item.id];
        let cls = idx === state.cursor ? 'is-current' : '';
        if (a) cls += a.res === 'ok' ? ' is-ok' : a.res === 'slow' ? ' is-slow' : ' is-bad';
        const icon = a ? (a.res === 'ok' ? '⭐' : a.res === 'slow' ? '⏳' : '💪') : (idx === state.cursor ? '🦕' : String(idx + 1));
        return `<button type="button" class="dino-step-dot ${cls}" data-jump-idx="${idx}" title="第 ${idx + 1} 題">${icon}</button>`;
      }).join('');

      let stemHtml = annotate(q.question || '');
      if (eff.keywordHighlightOn && Array.isArray(q.keywordsHighlight)) {
        stemHtml = applyKeywordHighlight(stemHtml, q.keywordsHighlight);
      }

      const visualsHtml = (function () {
        let html = '';
        if (q.image) {
          html += `<img src="${esc(q.image)}" alt="題目插圖">`;
        }
        if (Array.isArray(q.visuals) && q.visuals.length > 0 && root.KidsMathG1) {
          const vis = q.visuals.map(function (b) {
            if (!isDone && b.highlightOnReveal) return Object.assign({}, b, { showDiagnosis: false });
            if (isDone) return Object.assign({}, b, { showDiagnosis: true });
            return b;
          });
          html += root.KidsMathG1.renderVisuals(vis, annotate);
        }
        return html ? `<div class="q-visual-box">${html}</div>` : '';
      })();

      // 互動答題區依 qType 渲染
      let interactHtml = '';
      const qType = q.qType || 'single';

      if (qType === 'single') {
        const opts = Array.isArray(q.options) ? q.options : [];
        const letters = ['1', '2', '3', '4'];
        interactHtml = `<div class="opts-grid">` + opts.map(function (opt, idx) {
          const lbl = typeof opt === 'string' ? opt : (opt.label || '');
          let cls = '';
          if (isDone) {
            if (idx === q.answer) cls = 'is-correct';
            else if (idx === ans.picked) cls = 'is-wrong';
          }
          return (
            `<button type="button" class="opt-btn ${cls}" data-pick-opt="${idx}" ${isDone ? 'disabled' : ''}>` +
            `<span class="opt-badge">${letters[idx] || idx + 1}</span>` +
            `<span>${annotate(lbl)}</span>` +
            `</button>`
          );
        }).join('') + `</div>`;
      } else if (qType === 'tap_select') {
        const items = Array.isArray(q.tapItems) ? q.tapItems : [];
        const isMulti = Array.isArray(q.answer);
        const curSel = state.draftTap[q.id] || (isMulti ? [] : null);
        interactHtml =
          `<div class="tap-grid">` +
          items.map(function (it) {
            const picked = isMulti ? curSel.includes(it.id) : curSel === it.id;
            let cls = picked ? 'is-picked' : '';
            if (isDone) {
              const isAns = isMulti ? q.answer.includes(it.id) : q.answer === it.id;
              if (isAns) cls = 'is-correct';
              else if (picked) cls = 'is-wrong';
            }
            return (
              `<button type="button" class="tap-item-btn ${cls}" data-tap-id="${esc(it.id)}" ${isDone ? 'disabled' : ''}>` +
              (it.emoji ? `<span class="tap-emoji">${esc(it.emoji)}</span>` : '') +
              `<span>${annotate(it.label || '')}</span>` +
              `</button>`
            );
          }).join('') +
          `</div>` +
          (!isDone ? `<button type="button" class="btn primary lg" id="btn-submit-tap" style="width:100%;">✅ 我圈好了，對答案</button>` : '');
      } else if (qType === 'formula_build') {
        const tokens = state.draftFormula[q.id] || [];
        const warnMsg = state.formulaWarn[q.id] || '';
        const numKeys = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        interactHtml =
          `<div class="formula-display">${tokens.length ? tokens.map(function (t) { return `<span class="formula-chip">${esc(t)}</span>`; }).join('') : '<span style="color:#64748b;font-weight:700;">點下方積木拼出算式（例：7 － 2 ＝ 5）</span>'}</div>` +
          (warnMsg ? `<div class="formula-warn">${esc(warnMsg)}</div>` : '') +
          (!isDone
            ? `<div class="formula-keypad">` +
              `<div class="keypad-row">` + numKeys.map(function (n) { return `<button type="button" class="key-btn" data-fkey="${n}">${n}</button>`; }).join('') + `</div>` +
              `<div class="keypad-row">` +
              `<button type="button" class="key-btn op" data-fkey="+">＋</button>` +
              `<button type="button" class="key-btn op" data-fkey="-">－</button>` +
              `<button type="button" class="key-btn op" data-fkey="=">＝</button>` +
              `<button type="button" class="key-btn act" data-fact="back">⌫ 退一格</button>` +
              `<button type="button" class="key-btn act" data-fact="clear">🗑️ 清空</button>` +
              `</div></div>` +
              `<button type="button" class="btn primary lg" id="btn-submit-formula" style="width:100%;">✅ 我拼好了，對答案</button>`
            : '');
      } else if (qType === 'order_sort') {
        const items = Array.isArray(q.orderItems) ? q.orderItems : [];
        const picked = state.draftOrder[q.id] || [];
        interactHtml =
          `<div class="order-grid">` +
          items.map(function (it) {
            const pos = picked.indexOf(it.id);
            return (
              `<button type="button" class="order-card-btn ${pos >= 0 ? 'is-picked' : ''}" data-ord-id="${esc(it.id)}" ${isDone ? 'disabled' : ''}>` +
              `<span class="order-num-badge">${pos >= 0 ? pos + 1 : '？'}</span>` +
              `<span>${annotate(it.label || '')}</span>` +
              `</button>`
            );
          }).join('') +
          `</div>` +
          (!isDone ? `<button type="button" class="btn primary lg" id="btn-submit-order" style="width:100%;">✅ 排好順序了，對答案</button>` : '');
      } else if (qType === 'match_pairs') {
        const mp = q.matchPairs || { left: [], right: [] };
        const draft = state.draftMatch[q.id] || { activeLeft: null, pairs: {} };
        const leftIdxMap = {};
        (mp.left || []).forEach(function (l, i) { leftIdxMap[l.id] = i + 1; });
        const rightBadge = {};
        Object.keys(draft.pairs).forEach(function (lid) {
          rightBadge[draft.pairs[lid]] = leftIdxMap[lid];
        });
        interactHtml =
          `<div class="match-cols">` +
          `<div class="match-col">` + (mp.left || []).map(function (l, i) {
            const isAct = draft.activeLeft === l.id;
            const isPaired = !!draft.pairs[l.id];
            return `<button type="button" class="match-btn ${isAct ? 'is-active' : isPaired ? 'is-paired' : ''}" data-match-left="${esc(l.id)}" ${isDone ? 'disabled' : ''}><span>${i + 1}. ${annotate(l.label)}</span><span>${isPaired ? '🔗' : ''}</span></button>`;
          }).join('') + `</div>` +
          `<div class="match-col">` + (mp.right || []).map(function (r) {
            const pairedNo = rightBadge[r.id];
            return `<button type="button" class="match-btn ${pairedNo ? 'is-paired' : ''}" data-match-right="${esc(r.id)}" ${isDone ? 'disabled' : ''}><span>${annotate(r.label)}</span><span>${pairedNo ? '配 #' + pairedNo : ''}</span></button>`;
          }).join('') + `</div>` +
          `</div>` +
          (!isDone ? `<button type="button" class="btn primary lg" id="btn-submit-match" style="width:100%;">✅ 連好了，對答案</button>` : '');
      } else if (qType === 'handdraw') {
        const opened = !!state.handdrawOpen[q.id];
        interactHtml =
          `<div style="padding:14px;border-radius:16px;background:#fffbeb;border:1.5px dashed #f59e0b;margin-bottom:12px;">` +
          `<div style="font-weight:800;color:#92400e;margin-bottom:8px;">✏️ 請先在白紙上畫 ○ 或畫出指針，再打開答案檢查！</div>` +
          (!opened && !isDone
            ? `<button type="button" class="btn amber lg" id="btn-open-handdraw" style="width:100%;">👀 看答案與圖解</button>`
            : (!isDone
                ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">` +
                  `<button type="button" class="btn primary" data-self-eval="ok" style="flex:1;">✅ 我畫對了</button>` +
                  `<button type="button" class="btn amber" data-self-eval="slow" style="flex:1;">⏳ 想很久才對</button>` +
                  `<button type="button" class="btn danger" data-self-eval="bad" style="flex:1;">❌ 畫錯重練</button>` +
                  `</div>`
                : '')) +
          `</div>`;
      }

      // 第二次重試溫馨提示條
      const retryBanner = (!isDone && state.retriedOnce[q.id])
        ? `<div class="formula-warn">💡 先別急！看看上面的圖解（或打開下方小點數板），再試一次選選看！</div>`
        : '';

      // 浮動小點數板區
      const counterBoardHtml = (state.counterOpen && root.KidsMathG1 && state.counterState)
        ? root.KidsMathG1.renderCounterBoardHtml(state.counterState, { locked: !eff.counterDrawerEnabled })
        : '';

      // 詳解區
      const showExplain = isDone || (qType === 'handdraw' && state.handdrawOpen[q.id]);
      const explainHtml = showExplain
        ? `<div class="explain-box">` +
          `<div style="font-weight:900;font-size:16px;color:var(--primary-dark);">✨ 童趣 3 步小解析</div>` +
          `<div class="explain-steps">` + (q.steps3 || []).map(function (st) {
            return `<div class="explain-step">${annotate(st)}</div>`;
          }).join('') + `</div>` +
          (q.parentTip ? `<details class="parent-cheat"><summary>👨‍👩‍👦 家長陪讀小抄（點開看引導重點）</summary><p>${esc(q.parentTip)}</p></details>` : '') +
          `</div>`
        : '';

      // 46×42px 熱力題號盤
      const paletteHtml = state.drawerOpen
        ? `<div class="drawer-panel"><div style="font-size:13px;font-weight:800;color:var(--ink-2);">題號總覽（左上對次 / 右上錯次）</div><div class="q-palette">` +
          state.quizList.map(function (item, idx) {
            const okC = (ctx.userData.correctCounts || {})[item.id] || 0;
            const errC = (ctx.userData.errorCounts || {})[item.id] || 0;
            const hCls = heatClass(okC, errC);
            return `<button type="button" class="q-num-tile ${hCls} ${idx === state.cursor ? 'is-current' : ''}" data-jump-idx="${idx}">${okC ? `<span class="c-ok">${okC}</span>` : ''}${errC ? `<span class="c-err">${errC}</span>` : ''}${idx + 1}</button>`;
          }).join('') + `</div></div>`
        : '';

      containerEl.innerHTML =
        `<div class="arena-shell">` +
        `<div class="arena-topbar">` +
        `<div class="dino-steps">${dinoHtml}</div>` +
        `<div style="display:flex;gap:8px;align-items:center;">` +
        `<span class="q-tag">${eff.isLocked ? '📝 實戰模式' : '🌱 練習模式'}</span>` +
        `<button type="button" class="btn sm" id="arena-reconfig">⚙️ 換範圍</button>` +
        `</div></div>` +
        `<div class="q-card">` +
        `<div class="q-meta-row">` +
        `<div class="q-tags">` +
        `<span class="q-tag unit">${esc(q.unitId)}</span>` +
        (q.schoolId ? `<span class="q-tag">${esc(q.schoolId)}</span>` : '') +
        (Array.isArray(q.alsoInSchools) && q.alsoInSchools.length ? `<span class="q-tag dup">🔥 ${q.alsoInSchools.length + 1} 校同考點</span>` : '') +
        `</div>` +
        `<button type="button" class="btn sm" id="btn-speak-q">🔊 念題目給我聽</button>` +
        `</div>` +
        `<div class="q-text" id="arena-q-stem">${stemHtml}</div>` +
        visualsHtml +
        retryBanner +
        interactHtml +
        `<div class="counter-drawer-wrap">` +
        `<button type="button" class="btn sm" id="btn-toggle-counter">${eff.counterDrawerEnabled ? (state.counterOpen ? '🔼 收起小點數板' : '🧮 打開小點數板（10 顆×3 排）') : '🔒 小點數板已停用'}</button>` +
        `<div id="counter-board-host">${counterBoardHtml}</div>` +
        `</div>` +
        explainHtml +
        (isDone
          ? `<div style="display:flex;justify-content:flex-end;margin-top:16px;"><button type="button" class="btn primary lg" id="btn-next-q">${state.cursor < state.quizList.length - 1 ? '下一題 ➔' : '🏁 看成績單'}</button></div>`
          : '') +
        `</div>` +
        paletteHtml +
        `</div>`;

      // 事件綁定
      containerEl.querySelector('#arena-reconfig').onclick = function () {
        if (root.G1TTS) root.G1TTS.stop();
        state.showConfig = true;
        render();
      };
      containerEl.querySelectorAll('[data-jump-idx]').forEach(function (b) {
        b.onclick = function () {
          state.cursor = Number(b.getAttribute('data-jump-idx'));
          state.startedAt = Date.now();
          render();
        };
      });

      const speakBtn = containerEl.querySelector('#btn-speak-q');
      const stemEl = containerEl.querySelector('#arena-q-stem');
      if (speakBtn && stemEl && root.G1TTS) {
        speakBtn.onclick = function () { root.G1TTS.speak(stemEl, speakBtn); };
        if (eff.autoTtsOn && !isDone) {
          root.G1TTS.speakAuto(stemEl, speakBtn);
        }
      }

      const toggleCounter = containerEl.querySelector('#btn-toggle-counter');
      const counterHost = containerEl.querySelector('#counter-board-host');
      if (toggleCounter) {
        toggleCounter.onclick = function () {
          state.counterOpen = !state.counterOpen;
          render();
        };
      }
      if (state.counterOpen && counterHost && root.KidsMathG1 && state.counterState) {
        root.KidsMathG1.bindCounterBoard(counterHost, state.counterState, { locked: !eff.counterDrawerEnabled });
      }

      // 單選事件
      containerEl.querySelectorAll('[data-pick-opt]').forEach(function (b) {
        b.onclick = function () {
          if (isDone) return;
          const idx = Number(b.getAttribute('data-pick-opt'));
          if (idx === q.answer) {
            finalizeAnswer(q, state.retriedOnce[q.id] ? 'slow' : 'ok', idx);
          } else if (eff.secondChanceOn && !state.retriedOnce[q.id]) {
            state.retriedOnce[q.id] = true;
            if (root.G1Sound) root.G1Sound.hint();
            render();
          } else {
            finalizeAnswer(q, 'bad', idx);
          }
        };
      });

      // tap_select 事件
      containerEl.querySelectorAll('[data-tap-id]').forEach(function (b) {
        b.onclick = function () {
          if (isDone) return;
          const tid = b.getAttribute('data-tap-id');
          if (Array.isArray(q.answer)) {
            const arr = state.draftTap[q.id] || [];
            if (arr.includes(tid)) state.draftTap[q.id] = arr.filter(function (x) { return x !== tid; });
            else state.draftTap[q.id] = arr.concat([tid]);
          } else {
            state.draftTap[q.id] = tid;
          }
          render();
        };
      });
      const subTap = containerEl.querySelector('#btn-submit-tap');
      if (subTap) {
        subTap.onclick = function () {
          const picked = state.draftTap[q.id];
          if (!picked || (Array.isArray(picked) && picked.length === 0)) {
            if (ctx.onToast) ctx.onToast('請先點選答案喔！');
            return;
          }
          let isOk = false;
          if (Array.isArray(q.answer)) {
            const s1 = picked.slice().sort().join(',');
            const s2 = q.answer.slice().sort().join(',');
            isOk = s1 === s2;
          } else {
            isOk = picked === q.answer;
          }
          if (isOk) finalizeAnswer(q, state.retriedOnce[q.id] ? 'slow' : 'ok', picked);
          else if (eff.secondChanceOn && !state.retriedOnce[q.id]) {
            state.retriedOnce[q.id] = true;
            if (root.G1Sound) root.G1Sound.hint();
            render();
          } else finalizeAnswer(q, 'bad', picked);
        };
      }

      // formula_build 事件
      containerEl.querySelectorAll('[data-fkey]').forEach(function (b) {
        b.onclick = function () {
          const arr = state.draftFormula[q.id] || [];
          arr.push(b.getAttribute('data-fkey'));
          state.draftFormula[q.id] = arr;
          state.formulaWarn[q.id] = '';
          render();
        };
      });
      containerEl.querySelectorAll('[data-fact]').forEach(function (b) {
        b.onclick = function () {
          const act = b.getAttribute('data-fact');
          const arr = state.draftFormula[q.id] || [];
          if (act === 'back') arr.pop();
          else if (act === 'clear') arr.length = 0;
          state.draftFormula[q.id] = arr;
          state.formulaWarn[q.id] = '';
          render();
        };
      });
      const subF = containerEl.querySelector('#btn-submit-formula');
      if (subF) {
        subF.onclick = function () {
          const tokens = state.draftFormula[q.id] || [];
          const res = validateFormulaInput(tokens, q.check, q.answer);
          if (res.ok) {
            finalizeAnswer(q, state.retriedOnce[q.id] ? 'slow' : 'ok', tokens.join(''));
          } else if (res.reason === 'reversed_sub' || (eff.secondChanceOn && !state.retriedOnce[q.id])) {
            state.formulaWarn[q.id] = res.message;
            state.retriedOnce[q.id] = true;
            if (root.G1Sound) root.G1Sound.hint();
            render();
          } else {
            state.formulaWarn[q.id] = res.message;
            finalizeAnswer(q, 'bad', tokens.join(''));
          }
        };
      }

      // order_sort 事件
      containerEl.querySelectorAll('[data-ord-id]').forEach(function (b) {
        b.onclick = function () {
          if (isDone) return;
          const oid = b.getAttribute('data-ord-id');
          const arr = state.draftOrder[q.id] || [];
          if (arr.includes(oid)) state.draftOrder[q.id] = arr.filter(function (x) { return x !== oid; });
          else state.draftOrder[q.id] = arr.concat([oid]);
          render();
        };
      });
      const subOrd = containerEl.querySelector('#btn-submit-order');
      if (subOrd) {
        subOrd.onclick = function () {
          const arr = state.draftOrder[q.id] || [];
          if (arr.length < (q.orderItems || []).length) {
            if (ctx.onToast) ctx.onToast('請把每張卡片都排好順序喔！');
            return;
          }
          const isOk = JSON.stringify(arr) === JSON.stringify(q.answer);
          if (isOk) finalizeAnswer(q, state.retriedOnce[q.id] ? 'slow' : 'ok', arr);
          else if (eff.secondChanceOn && !state.retriedOnce[q.id]) {
            state.retriedOnce[q.id] = true;
            state.draftOrder[q.id] = [];
            if (root.G1Sound) root.G1Sound.hint();
            render();
          } else finalizeAnswer(q, 'bad', arr);
        };
      }

      // match_pairs 事件
      containerEl.querySelectorAll('[data-match-left]').forEach(function (b) {
        b.onclick = function () {
          if (isDone) return;
          const d = state.draftMatch[q.id] || { activeLeft: null, pairs: {} };
          d.activeLeft = b.getAttribute('data-match-left');
          state.draftMatch[q.id] = d;
          render();
        };
      });
      containerEl.querySelectorAll('[data-match-right]').forEach(function (b) {
        b.onclick = function () {
          if (isDone) return;
          const d = state.draftMatch[q.id] || { activeLeft: null, pairs: {} };
          if (!d.activeLeft) {
            if (ctx.onToast) ctx.onToast('先點左邊，再點右邊連起來！');
            return;
          }
          d.pairs[d.activeLeft] = b.getAttribute('data-match-right');
          d.activeLeft = null;
          state.draftMatch[q.id] = d;
          render();
        };
      });
      const subMatch = containerEl.querySelector('#btn-submit-match');
      if (subMatch) {
        subMatch.onclick = function () {
          const d = state.draftMatch[q.id] || { pairs: {} };
          const leftLen = ((q.matchPairs || {}).left || []).length;
          if (Object.keys(d.pairs).length < leftLen) {
            if (ctx.onToast) ctx.onToast('還有線沒連完喔！');
            return;
          }
          const ansObj = q.answer || {};
          const isOk = Object.keys(ansObj).every(function (k) { return d.pairs[k] === ansObj[k]; });
          if (isOk) finalizeAnswer(q, state.retriedOnce[q.id] ? 'slow' : 'ok', d.pairs);
          else if (eff.secondChanceOn && !state.retriedOnce[q.id]) {
            state.retriedOnce[q.id] = true;
            state.draftMatch[q.id] = { activeLeft: null, pairs: {} };
            if (root.G1Sound) root.G1Sound.hint();
            render();
          } else finalizeAnswer(q, 'bad', d.pairs);
        };
      }

      // handdraw 事件
      const openHd = containerEl.querySelector('#btn-open-handdraw');
      if (openHd) {
        openHd.onclick = function () { state.handdrawOpen[q.id] = true; render(); };
      }
      containerEl.querySelectorAll('[data-self-eval]').forEach(function (b) {
        b.onclick = function () { finalizeAnswer(q, b.getAttribute('data-self-eval'), 'handdraw'); };
      });

      const nextBtn = containerEl.querySelector('#btn-next-q');
      if (nextBtn) {
        nextBtn.onclick = function () {
          if (root.G1TTS) root.G1TTS.stop();
          if (state.cursor < state.quizList.length - 1) {
            state.cursor++;
            state.startedAt = Date.now();
          } else {
            state.finished = true;
          }
          render();
        };
      }
    }

    function render() {
      if (state.showConfig) renderConfig();
      else if (state.finished) renderSummary();
      else renderQuestionView();
    }

    if (init.autoStart) startSession();
    else render();
  }

  return {
    DEFAULT_SCAFFOLDS: DEFAULT_SCAFFOLDS,
    loadScaffolds: loadScaffolds,
    saveScaffolds: saveScaffolds,
    computeEffectiveScaffolds: computeEffectiveScaffolds,
    applyKeywordHighlight: applyKeywordHighlight,
    validateFormulaInput: validateFormulaInput,
    mountArena: mountArena
  };
});
