/* ==========================================================================
   國小一年級數學特訓 — Web Audio 合成音效引擎 (sound.js)
   零外部音訊檔案、iPad/iPhone 首次觸控自動解鎖
   ========================================================================== */
(function (root) {
  'use strict';

  const SOUND_KEY = 'g1_math_sound_enabled';
  let ctx = null;
  let enabled = true;

  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(SOUND_KEY) : null;
    if (saved === '0') enabled = false;
  } catch (e) {
    enabled = true;
  }

  function ensureContext() {
    if (!enabled) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtx();
      } catch (e) {
        return null;
      }
    }
    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function unlockAudio() {
    if (!enabled) return;
    ensureContext();
  }

  if (typeof window !== 'undefined') {
    ['pointerdown', 'touchstart', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, unlockAudio, { once: true, passive: true });
    });
  }

  function playTone(freq, startOffset, duration, type, peakGain) {
    const c = ensureContext();
    if (!c) return;
    try {
      const now = c.currentTime + startOffset;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain || 0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  function ok() {
    playTone(523.25, 0.00, 0.11, 'triangle', 0.15);
    playTone(659.25, 0.08, 0.12, 'triangle', 0.16);
    playTone(783.99, 0.16, 0.22, 'sine', 0.17);
  }

  function bad() {
    playTone(220.00, 0.00, 0.14, 'sine', 0.12);
    playTone(174.61, 0.12, 0.24, 'sine', 0.12);
  }

  function hint() {
    playTone(440.00, 0.00, 0.10, 'sine', 0.10);
    playTone(554.37, 0.09, 0.16, 'sine', 0.10);
  }

  function slow() {
    playTone(392.00, 0.00, 0.12, 'sine', 0.11);
    playTone(587.33, 0.10, 0.18, 'sine', 0.11);
  }

  function click() {
    playTone(640, 0.00, 0.045, 'triangle', 0.06);
  }

  function fanfare() {
    playTone(523.25, 0.00, 0.12, 'triangle', 0.14);
    playTone(659.25, 0.10, 0.12, 'triangle', 0.15);
    playTone(783.99, 0.20, 0.12, 'triangle', 0.16);
    playTone(1046.50, 0.30, 0.38, 'sine', 0.18);
  }

  function isEnabled() {
    return enabled;
  }

  function setEnabled(val) {
    enabled = !!val;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
      }
    } catch (e) {}
    if (enabled) {
      ensureContext();
      click();
    }
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  const api = { ok: ok, bad: bad, hint: hint, slow: slow, click: click, fanfare: fanfare, isEnabled: isEnabled, setEnabled: setEnabled, toggle: toggle, ensureContext: ensureContext };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.G1Sound = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
