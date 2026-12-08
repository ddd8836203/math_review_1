/* ==========================================================================
   國小一年級數學 — 五大 SVG 圖解積木與互動小點數板 (kids_math_g1.js)
   支援瀏覽器 (window.KidsMathG1) 與 Node.js 測試 (module.exports)
   ========================================================================== */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.KidsMathG1 = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRubyText(str, annotateFn) {
    const s = String(str == null ? '' : str);
    if (!s) return '';
    if (typeof annotateFn === 'function') {
      return annotateFn(s);
    }
    if (root && root.G1RubyEngine && typeof root.G1RubyEngine.annotateText === 'function') {
      return root.G1RubyEngine.annotateText(s);
    }
    return esc(s);
  }

  function polarToXY(cx, cy, r, degFromTop) {
    const rad = ((degFromTop - 90) * Math.PI) / 180;
    return {
      x: Number((cx + r * Math.cos(rad)).toFixed(2)),
      y: Number((cy + r * Math.sin(rad)).toFixed(2))
    };
  }

  /**
   * 1. 畫○加減與一對一比多少 (dot_counter)
   * mode: 'add' | 'sub' | 'compare'
   */
  function renderDotCounter(block, annotateFn) {
    const mode = block.mode || 'add';
    let svgBody = '';
    let width = 340;
    let height = 110;

    if (mode === 'add') {
      const left = Math.max(0, Math.min(10, Number(block.left || 0)));
      const right = Math.max(0, Math.min(10, Number(block.right || 0)));
      const gap = 28;
      const r = 11;
      const spacing = 26;
      const totalCols = Math.max(1, left + right);
      width = Math.max(280, 44 + totalCols * spacing + (right > 0 ? gap : 0));
      height = 96;

      let x = 24;
      for (let i = 0; i < left; i++) {
        svgBody += `<circle cx="${x}" cy="46" r="${r}" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>`;
        svgBody += `<text x="${x}" y="47" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="800" fill="#fff">${i + 1}</text>`;
        x += spacing;
      }
      if (left > 0 && right > 0) {
        svgBody += `<text x="${x - 2}" y="48" text-anchor="middle" font-size="20" font-weight="900" fill="#64748b">＋</text>`;
        x += gap;
      }
      for (let j = 0; j < right; j++) {
        const num = left + j + 1;
        svgBody += `<circle cx="${x}" cy="46" r="${r}" fill="#10b981" stroke="#047857" stroke-width="2"/>`;
        svgBody += `<text x="${x}" y="47" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="800" fill="#fff">${num}</text>`;
        x += spacing;
      }
      const leftLbl = block.leftLabel || ('左邊 ' + left);
      const rightLbl = block.rightLabel || ('右邊 ' + right);
      svgBody += `<text x="20" y="82" font-size="12" font-weight="700" fill="#1d4ed8">${esc(leftLbl)}（${left}）</text>`;
      if (right > 0) {
        svgBody += `<text x="${Math.max(130, width - 115)}" y="82" font-size="12" font-weight="700" fill="#047857">${esc(rightLbl)}（${right}）</text>`;
      }
    } else if (mode === 'sub') {
      const total = Math.max(1, Math.min(10, Number(block.total || 0)));
      const take = Math.max(0, Math.min(total, Number(block.take || 0)));
      const keep = total - take;
      const spacing = 30;
      width = Math.max(260, 40 + total * spacing);
      height = 96;

      for (let i = 0; i < total; i++) {
        const cx = 26 + i * spacing;
        const isCrossed = i >= keep;
        svgBody += `<circle cx="${cx}" cy="44" r="11.5" fill="${isCrossed ? '#fee2e2' : '#dbeafe'}" stroke="${isCrossed ? '#ef4444' : '#2563eb'}" stroke-width="2"/>`;
        svgBody += `<text x="${cx}" y="45" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="800" fill="${isCrossed ? '#991b1b' : '#1e3a8a'}">${i + 1}</text>`;
        if (isCrossed) {
          svgBody += `<g class="km-dot-cross"><line x1="${cx - 9}" y1="35" x2="${cx + 9}" y2="53" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/><line x1="${cx + 9}" y1="35" x2="${cx - 9}" y2="53" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/></g>`;
        }
      }
      svgBody += `<text x="20" y="82" font-size="12" font-weight="700" fill="#334155">原本 ${total} 個，畫掉 ${take} 個，剩下 ${keep} 個</text>`;
    } else {
      // compare: 上下排一對一虛線對齊，多出部分高亮
      const topCount = Math.max(0, Math.min(15, Number(block.topCount || 0)));
      const bottomCount = Math.max(0, Math.min(15, Number(block.bottomCount || 0)));
      const maxN = Math.max(1, topCount, bottomCount);
      const minN = Math.min(topCount, bottomCount);
      const spacing = maxN > 10 ? 22 : 28;
      const startX = 76;
      width = Math.max(300, startX + maxN * spacing + 24);
      height = 122;

      svgBody += `<text x="12" y="34" font-size="12" font-weight="800" fill="#0f172a">${esc(block.topLabel || '上面')}</text>`;
      svgBody += `<text x="12" y="86" font-size="12" font-weight="800" fill="#0f172a">${esc(block.bottomLabel || '下面')}</text>`;

      for (let i = 0; i < minN; i++) {
        const cx = startX + i * spacing;
        svgBody += `<line x1="${cx}" y1="42" x2="${cx}" y2="70" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/>`;
      }
      for (let i = 0; i < topCount; i++) {
        const cx = startX + i * spacing;
        const isExtra = i >= minN;
        svgBody += `<circle class="${isExtra ? 'km-cmp-extra' : ''}" cx="${cx}" cy="30" r="9.5" fill="${isExtra ? '#fbbf24' : '#cbd5e1'}" stroke="${isExtra ? '#d97706' : '#64748b'}" stroke-width="2"/>`;
      }
      for (let i = 0; i < bottomCount; i++) {
        const cx = startX + i * spacing;
        const isExtra = i >= minN;
        svgBody += `<circle class="${isExtra ? 'km-cmp-extra' : ''}" cx="${cx}" cy="82" r="9.5" fill="${isExtra ? '#fbbf24' : '#cbd5e1'}" stroke="${isExtra ? '#d97706' : '#64748b'}" stroke-width="2"/>`;
      }
      const diff = Math.abs(topCount - bottomCount);
      svgBody += `<text x="12" y="110" font-size="12" font-weight="700" fill="#b45309">對齊畫線一樣多的有 ${minN} 個，發光多出 ${diff} 個</text>`;
    }

    const svg = `<svg class="km-svg km-dot-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="畫圈圖解">${svgBody}</svg>`;
    const cap = block.caption ? `<div class="km-caption">${formatRubyText(block.caption, annotateFn)}</div>` : '';
    return `<div class="km-block km-dot-wrap">${svg}${cap}</div>`;
  }

  /**
   * 2. 30 以內十格板・10 個一圈・數線跳格 (ten_frame_bundle)
   * mode: 'ten_frame' | 'bundle_circles' | 'number_line'
   */
  function renderTenFrameBundle(block, annotateFn) {
    const mode = block.mode || 'ten_frame';
    let svgBody = '';
    let width = 340;
    let height = 110;

    if (mode === 'number_line') {
      const nums = Array.isArray(block.numbers) ? block.numbers : [14, 15, null, 17];
      const step = Number(block.step || 1);
      const spacing = 54;
      width = Math.max(280, 40 + nums.length * spacing);
      height = 100;
      svgBody += `<line x1="20" y1="62" x2="${width - 20}" y2="62" stroke="#334155" stroke-width="2.5"/>`;
      nums.forEach(function (val, idx) {
        const cx = 38 + idx * spacing;
        const isMissing = val === null || val === '?';
        svgBody += `<circle cx="${cx}" cy="62" r="15" fill="${isMissing ? '#fef3c7' : '#e0f2fe'}" stroke="${isMissing ? '#d97706' : '#0284c7'}" stroke-width="2"/>`;
        svgBody += `<text x="${cx}" y="63" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="800" fill="${isMissing ? '#b45309' : '#0369a1'}">${isMissing ? '?' : esc(val)}</text>`;
        if (idx < nums.length - 1) {
          const nx = 38 + (idx + 1) * spacing;
          const mid = (cx + nx) / 2;
          svgBody += `<path d="M ${cx} 45 Q ${mid} 18 ${nx} 45" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="3 2"/>`;
          if (block.showStepLabel !== false) {
            const sign = step >= 0 ? '+' + step : String(step);
            svgBody += `<text x="${mid}" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">${esc(sign)}</text>`;
          }
        }
      });
    } else {
      const count = Math.max(0, Math.min(30, Number(block.count || 0)));
      const frames = Math.max(1, Math.min(3, Math.ceil(Math.max(1, count) / 10)));
      const frameW = 108;
      const gap = 14;
      width = 20 + frames * frameW + (frames - 1) * gap;
      height = 92;

      for (let f = 0; f < frames; f++) {
        const fx = 10 + f * (frameW + gap);
        const fy = 18;
        const cell = 20;
        const inFrame = Math.max(0, Math.min(10, count - f * 10));
        const isFullTen = inFrame === 10;
        svgBody += `<rect x="${fx}" y="${fy}" width="${cell * 5}" height="${cell * 2}" rx="4" fill="#ffffff" stroke="${isFullTen ? '#dc2626' : '#64748b'}" stroke-width="${isFullTen ? 2.5 : 1.5}"/>`;
        for (let c = 1; c < 5; c++) {
          svgBody += `<line x1="${fx + c * cell}" y1="${fy}" x2="${fx + c * cell}" y2="${fy + cell * 2}" stroke="#cbd5e1" stroke-width="1"/>`;
        }
        svgBody += `<line x1="${fx}" y1="${fy + cell}" x2="${fx + cell * 5}" y2="${fy + cell}" stroke="#cbd5e1" stroke-width="1"/>`;
        for (let i = 0; i < inFrame; i++) {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const cx = fx + col * cell + cell / 2;
          const cy = fy + row * cell + cell / 2;
          svgBody += `<circle cx="${cx}" cy="${cy}" r="6.8" fill="${isFullTen ? '#f59e0b' : '#3a735b'}"/>`;
        }
        svgBody += `<text x="${fx + 50}" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="${isFullTen ? '#dc2626' : '#334155'}">${isFullTen ? '10 個一圈' : ('零散 ' + inFrame + ' 個')}</text>`;
      }
    }

    const svg = `<svg class="km-svg km-tenframe-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十格板數感圖">${svgBody}</svg>`;
    const cap = block.caption ? `<div class="km-caption">${formatRubyText(block.caption, annotateFn)}</div>` : '';
    return `<div class="km-block km-tenframe-wrap">${svg}${cap}</div>`;
  }

  /**
   * 3. 排隊方向＆「第幾個 vs 幾個」對照 (ordinal_line)
   * mode: 'single_ordinal' | 'count_group' | 'both_compare'
   */
  function renderOrdinalLine(block, annotateFn) {
    const mode = block.mode || 'single_ordinal';
    const dir = block.direction === 'right' ? 'right' : 'left';
    const total = Math.max(3, Math.min(10, Number(block.total || 6)));
    const k = Math.max(1, Math.min(total, Number(block.k || 3)));
    const icons = Array.isArray(block.icons) && block.icons.length >= total
      ? block.icons
      : ['🐶', '🐱', '🐰', '🐻', '🐼', '🦊', '🐸', '🦁', '🐯', '🐷'];

    const spacing = 42;
    const width = Math.max(290, 36 + total * spacing);
    const height = mode === 'both_compare' ? 148 : 96;
    let svgBody = '';

    const dirText = dir === 'right' ? '從右邊數 ⬅️' : '➡️ 從左邊數';
    svgBody += `<text x="${width / 2}" y="18" text-anchor="middle" font-size="12.5" font-weight="900" fill="#1d4ed8">${dirText}</text>`;

    function drawRow(rowY, rowKind, labelText) {
      const targetIndices = new Set();
      for (let i = 0; i < total; i++) {
        const ord = dir === 'right' ? (total - i) : (i + 1);
        if (rowKind === 'single' && ord === k) targetIndices.add(i);
        if (rowKind === 'group' && ord <= k) targetIndices.add(i);
      }
      if (rowKind === 'group') {
        const minI = Math.min.apply(null, Array.from(targetIndices));
        const maxI = Math.max.apply(null, Array.from(targetIndices));
        const bx = 24 + minI * spacing - 17;
        const bw = (maxI - minI) * spacing + 34;
        svgBody += `<rect x="${bx}" y="${rowY - 20}" width="${bw}" height="38" rx="10" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="2" stroke-dasharray="4 3"/>`;
      }
      for (let i = 0; i < total; i++) {
        const cx = 24 + i * spacing;
        const active = targetIndices.has(i);
        if (rowKind === 'single' && active) {
          svgBody += `<circle cx="${cx}" cy="${rowY}" r="17" fill="rgba(245,158,11,0.24)" stroke="#d97706" stroke-width="2.5"/>`;
        }
        svgBody += `<text x="${cx}" y="${rowY + 1}" text-anchor="middle" dominant-baseline="central" font-size="22">${esc(icons[i])}</text>`;
      }
      if (labelText) {
        svgBody += `<text x="14" y="${rowY + 29}" font-size="11.5" font-weight="800" fill="#334155">${esc(labelText)}</text>`;
      }
    }

    if (mode === 'both_compare') {
      const dirShort = dir === 'right' ? '從右邊數' : '從左邊數';
      drawRow(50, 'single', `${dirShort}「第 ${k} 個」：只有 1 個`);
      drawRow(108, 'group', `${dirShort}「${k} 個」：框起全部 ${k} 個`);
    } else if (mode === 'count_group') {
      drawRow(54, 'group', '');
    } else {
      drawRow(54, 'single', '');
    }

    const svg = `<svg class="km-svg km-ordinal-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="排隊順序圖">${svgBody}</svg>`;
    const cap = block.caption ? `<div class="km-caption">${formatRubyText(block.caption, annotateFn)}</div>` : '';
    return `<div class="km-block km-ordinal-wrap">${svg}${cap}</div>`;
  }

  /**
   * 4. 小一極簡鐘面＋「壞掉的時鐘」偵探 (clock_g1)
   * 刻意拿掉 5~60 外圈分刻度，不干擾一年級專注度！
   * 正常鐘面公式：hourAngle = (h % 12) * 30 + m * 0.5
   */
  function renderClockG1(block, annotateFn) {
    const h = Number(block.h || 12);
    const m = Number(block.m || 0);
    const isBroken = !!block.isBroken;
    const isBlank = block.mode === 'blank' || block.showHands === false;

    const normalHourAngle = Number(((h % 12) * 30 + m * 0.5).toFixed(2));
    const normalMinuteAngle = Number((m * 6).toFixed(2));
    const hourAngle = isBroken && block.brokenHourAngle != null
      ? Number(block.brokenHourAngle)
      : normalHourAngle;
    const minuteAngle = isBroken && block.brokenMinuteAngle != null
      ? Number(block.brokenMinuteAngle)
      : normalMinuteAngle;

    const cx = 110;
    const cy = 110;
    const R = 88;

    let sectorSvg = '';
    if (!isBlank && Array.isArray(block.highlightRange) && block.highlightRange.length === 2) {
      const h1 = Number(block.highlightRange[0]) % 12;
      const h2 = Number(block.highlightRange[1]) % 12;
      const a1 = h1 * 30;
      let a2 = h2 * 30;
      if (a2 <= a1) a2 += 360;
      const p1 = polarToXY(cx, cy, R - 4, a1);
      const p2 = polarToXY(cx, cy, R - 4, a2);
      const largeArc = a2 - a1 > 180 ? 1 : 0;
      sectorSvg =
        `<path class="clock-sector-highlight" d="M ${cx} ${cy} L ${p1.x} ${p1.y} ` +
        `A ${R - 4} ${R - 4} 0 ${largeArc} 1 ${p2.x} ${p2.y} Z" ` +
        `fill="rgba(251, 191, 36, 0.30)" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    }

    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const ang = i * 30;
      const pOut = polarToXY(cx, cy, R, ang);
      const pIn = polarToXY(cx, cy, R - 9, ang);
      ticks += `<line x1="${pIn.x}" y1="${pIn.y}" x2="${pOut.x}" y2="${pOut.y}" stroke="#334155" stroke-width="2.4"/>`;
    }

    let nums = '';
    for (let n = 1; n <= 12; n++) {
      const ang = n * 30;
      const pNum = polarToXY(cx, cy, R - 23, ang);
      nums += `<text x="${pNum.x}" y="${pNum.y}" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="800" fill="#0f172a">${n}</text>`;
    }

    let handsSvg = '';
    if (!isBlank) {
      if (isBroken && block.showDiagnosis) {
        const pGoodH = polarToXY(cx, cy, 46, normalHourAngle);
        handsSvg += `<line data-hand="expected-hour" x1="${cx}" y1="${cy}" x2="${pGoodH.x}" y2="${pGoodH.y}" stroke="#10b981" stroke-width="4" stroke-dasharray="4 3" stroke-linecap="round"/>`;
      }
      const pHour = polarToXY(cx, cy, 46, hourAngle);
      const pMinHand = polarToXY(cx, cy, 70, minuteAngle);
      handsSvg +=
        `<line data-hand="hour" data-angle="${hourAngle}" x1="${cx}" y1="${cy}" x2="${pHour.x}" y2="${pHour.y}" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>` +
        `<line data-hand="minute" data-angle="${minuteAngle}" x1="${cx}" y1="${cy}" x2="${pMinHand.x}" y2="${pMinHand.y}" stroke="#2563eb" stroke-width="3.6" stroke-linecap="round"/>` +
        `<circle cx="${cx}" cy="${cy}" r="6" fill="#0f172a"/>`;
    } else {
      handsSvg = `<circle cx="${cx}" cy="${cy}" r="5" fill="#0f172a"/>`;
    }

    const svg =
      `<svg class="km-svg km-clock-svg" data-broken="${isBroken ? '1' : '0'}" viewBox="0 0 220 220" width="200" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一年級時鐘圖">` +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffffff" stroke="${isBroken && block.showDiagnosis ? '#ef4444' : '#334155'}" stroke-width="3.5"/>` +
      sectorSvg + ticks + nums + handsSvg +
      `</svg>`;

    const legend = isBlank
      ? `<div class="km-clock-legend"><span>✏️ 請在空白鐘面畫出短針（紅）和長針（藍）</span></div>`
      : `<div class="km-clock-legend"><span class="legend-hour">🔴 短針＝時針</span><span class="legend-min">🔵 長針＝分針</span></div>`;
    const diag = (isBroken && block.showDiagnosis && block.brokenReason)
      ? `<div class="km-broken-diag">⚠️ 壞掉原因：${formatRubyText(block.brokenReason, annotateFn)}</div>`
      : '';
    const cap = block.caption ? `<div class="km-caption">${formatRubyText(block.caption, annotateFn)}</div>` : '';
    return `<div class="km-block km-clock-wrap">${svg}${legend}${diag}${cap}</div>`;
  }

  /**
   * 5. 算式積木詳解條 (formula_builder)
   */
  function renderFormulaBuilder(block, annotateFn) {
    const parts = Array.isArray(block.parts) ? block.parts : [];
    const labels = Array.isArray(block.labels) ? block.labels : [];
    const tiles = parts.map(function (p, i) {
      const isOp = ['+', '-', '＋', '－', '=', '＝'].includes(String(p));
      const lbl = labels[i] ? `<span class="km-tile-sub">${formatRubyText(labels[i], annotateFn)}</span>` : '';
      return `<div class="km-formula-tile ${isOp ? 'is-op' : 'is-num'}"><span class="km-tile-main">${esc(p)}</span>${lbl}</div>`;
    }).join('');
    const cap = block.caption ? `<div class="km-caption">${formatRubyText(block.caption, annotateFn)}</div>` : '';
    return `<div class="km-block km-formula-wrap"><div class="km-formula-row">${tiles}</div>${cap}</div>`;
  }

  /**
   * 6. 作息先後順序卡片 (sequence_cards)
   */
  function renderSequenceCards(block, annotateFn) {
    const items = Array.isArray(block.items) ? block.items : [];
    const html = items.map(function (it, idx) {
      return `<div class="km-seq-card"><span class="km-seq-badge">${idx + 1}</span><span>${formatRubyText(it, annotateFn)}</span></div>`;
    }).join('<span class="km-seq-arrow">➔</span>');
    return `<div class="km-block km-seq-wrap">${html}</div>`;
  }

  function renderVisualBlock(block, annotateFn) {
    if (!block || !block.type) return '';
    if (block.type === 'dot_counter') return renderDotCounter(block, annotateFn);
    if (block.type === 'ten_frame_bundle') return renderTenFrameBundle(block, annotateFn);
    if (block.type === 'ordinal_line') return renderOrdinalLine(block, annotateFn);
    if (block.type === 'clock_g1') return renderClockG1(block, annotateFn);
    if (block.type === 'formula_builder') return renderFormulaBuilder(block, annotateFn);
    if (block.type === 'sequence_cards') return renderSequenceCards(block, annotateFn);
    return '';
  }

  function renderVisuals(visuals, annotateFn) {
    if (!Array.isArray(visuals) || visuals.length === 0) return '';
    return visuals.map(function (b) { return renderVisualBlock(b, annotateFn); }).join('');
  }

  /* ========================================================================
     浮動「🧮 小點數板（10 顆一排 × 3 排）」互動元件與狀態機
     ======================================================================== */
  function createCounterBoardState(maxCount) {
    return {
      max: Number(maxCount) || 30,
      mode: 'count', // 'count' | 'cross'
      selected: [],  // 已點選珠子編號 1..30（按點擊先後排序）
      crossed: []    // 在減法模式被打紅叉之編號
    };
  }

  function setCounterBoardMode(state, mode, locked) {
    if (locked || !state) return false;
    state.mode = mode === 'cross' ? 'cross' : 'count';
    return true;
  }

  function toggleCounterBead(state, beadNum, locked) {
    if (locked || !state) return false;
    const n = Number(beadNum);
    if (n < 1 || n > state.max) return false;

    if (state.mode === 'cross') {
      if (!state.selected.includes(n)) {
        state.selected.push(n);
      }
      const cIdx = state.crossed.indexOf(n);
      if (cIdx >= 0) {
        state.crossed.splice(cIdx, 1);
      } else {
        state.crossed.push(n);
      }
      return true;
    }

    const sIdx = state.selected.indexOf(n);
    if (sIdx >= 0) {
      state.selected.splice(sIdx, 1);
      const cIdx = state.crossed.indexOf(n);
      if (cIdx >= 0) state.crossed.splice(cIdx, 1);
    } else {
      state.selected.push(n);
    }
    return true;
  }

  function resetCounterBoard(state, locked) {
    if (locked || !state) return false;
    state.selected = [];
    state.crossed = [];
    return true;
  }

  function renderCounterBoardHtml(state, opts) {
    const o = opts || {};
    const locked = !!o.locked;
    if (locked) {
      return (
        `<div class="counter-board is-locked">` +
        `<span>🔒 小點數板目前已停用或處於段考實戰鎖定中，請直接用心算或紙筆作答！</span>` +
        `</div>`
      );
    }
    const selCount = state.selected.length;
    const crossCount = state.crossed.length;
    const remainCount = Math.max(0, selCount - crossCount);

    let rowsHtml = '';
    for (let r = 0; r < 3; r++) {
      let beadsHtml = '';
      for (let c = 1; c <= 10; c++) {
        const num = r * 10 + c;
        const selOrder = state.selected.indexOf(num);
        const isSel = selOrder >= 0;
        const isCross = state.crossed.includes(num);
        const label = isCross ? '✕' : (isSel ? String(selOrder + 1) : '');
        beadsHtml +=
          `<button type="button" class="cb-bead ${isSel ? 'is-selected' : ''} ${isCross ? 'is-crossed' : ''}" ` +
          `data-bead="${num}" aria-label="第 ${num} 顆珠子">${label}</button>`;
      }
      rowsHtml += `<div class="cb-row"><span class="cb-row-tag">${(r + 1) * 10}</span><div class="cb-beads">${beadsHtml}</div></div>`;
    }

    const summary = crossCount > 0
      ? `原本 <b>${selCount}</b> 顆，劃掉 <b>${crossCount}</b> 顆，剩下 <b class="cb-remain">${remainCount}</b> 顆`
      : `目前已點數 <b class="cb-remain">${selCount}</b> 顆`;

    return (
      `<div class="counter-board">` +
      `<div class="cb-toolbar">` +
      `<button type="button" class="cb-mode-btn ${state.mode === 'count' ? 'active' : ''}" data-cb-mode="count">🔵 點數 (1,2,3)</button>` +
      `<button type="button" class="cb-mode-btn ${state.mode === 'cross' ? 'active' : ''}" data-cb-mode="cross">❌ 劃掉減法</button>` +
      `<button type="button" class="cb-reset-btn" data-cb-reset="1">🗑️ 清空</button>` +
      `<span class="cb-summary">${summary}</span>` +
      `</div>` +
      `<div class="cb-grid">${rowsHtml}</div>` +
      `</div>`
    );
  }

  function bindCounterBoard(containerEl, state, opts) {
    if (!containerEl || !state) return;
    const o = opts || {};
    const locked = !!o.locked;
    const onChange = typeof o.onChange === 'function' ? o.onChange : null;

    function rerender() {
      containerEl.innerHTML = renderCounterBoardHtml(state, o);
      if (onChange) onChange(state);
    }

    containerEl.addEventListener('click', function (ev) {
      if (locked) return;
      const beadBtn = ev.target.closest('[data-bead]');
      if (beadBtn) {
        if (toggleCounterBead(state, beadBtn.getAttribute('data-bead'), locked)) rerender();
        return;
      }
      const modeBtn = ev.target.closest('[data-cb-mode]');
      if (modeBtn) {
        if (setCounterBoardMode(state, modeBtn.getAttribute('data-cb-mode'), locked)) rerender();
        return;
      }
      const resetBtn = ev.target.closest('[data-cb-reset]');
      if (resetBtn) {
        if (resetCounterBoard(state, locked)) rerender();
      }
    });
  }

  return {
    renderDotCounter: renderDotCounter,
    renderTenFrameBundle: renderTenFrameBundle,
    renderOrdinalLine: renderOrdinalLine,
    renderClockG1: renderClockG1,
    renderFormulaBuilder: renderFormulaBuilder,
    renderSequenceCards: renderSequenceCards,
    renderVisualBlock: renderVisualBlock,
    renderVisuals: renderVisuals,
    createCounterBoardState: createCounterBoardState,
    setCounterBoardMode: setCounterBoardMode,
    toggleCounterBead: toggleCounterBead,
    resetCounterBoard: resetCounterBoard,
    renderCounterBoardHtml: renderCounterBoardHtml,
    bindCounterBoard: bindCounterBoard
  };
});
