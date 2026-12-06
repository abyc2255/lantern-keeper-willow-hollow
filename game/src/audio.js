/* audio.js — every sound in the game is a small WebAudio phrase.
   No audio files, no network: oscillators and a touch of noise. */

let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function unlockAudio() {
  ensureCtx();
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  g.gain.setValueAtTime(0.0001, ac.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain, ac.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.05);
}

/** A soft wooden click for ordinary hotspot taps. */
export function playClick() {
  tone(620, 0, 0.09, 'triangle', 0.08);
  tone(310, 0, 0.07, 'sine', 0.05);
}

/** A bright two-note chime when an object joins the inventory. */
export function playPickup() {
  tone(523.25, 0, 0.35, 'sine', 0.11);
  tone(783.99, 0.09, 0.45, 'sine', 0.11);
  tone(1046.5, 0.18, 0.5, 'sine', 0.07);
}

/** A warm rising chord when the stone lantern is lit. */
export function playLantern() {
  tone(261.63, 0, 0.9, 'sine', 0.09);
  tone(329.63, 0.08, 0.9, 'sine', 0.09);
  tone(392.0, 0.16, 1.1, 'sine', 0.09);
  tone(523.25, 0.26, 1.2, 'sine', 0.06);
}

/** A low wooden creak-and-thunk when the shrine door opens. */
export function playUnlock() {
  tone(196.0, 0, 0.5, 'triangle', 0.1);
  tone(146.83, 0.12, 0.7, 'triangle', 0.1);
  tone(98.0, 0.3, 0.6, 'sine', 0.12);
}

/** A short questioning blip when something cannot be used yet. */
export function playHint() {
  tone(440, 0, 0.12, 'sine', 0.06);
  tone(415.3, 0.1, 0.18, 'sine', 0.06);
}

/** The cat's soft mew, two syllables. */
export function playMew() {
  if (muted) return;
  const ac = ensureCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'sine';
  const t0 = ac.currentTime;
  osc.frequency.setValueAtTime(660, t0);
  osc.frequency.linearRampToValueAtTime(880, t0 + 0.12);
  osc.frequency.linearRampToValueAtTime(520, t0 + 0.28);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.08, t0 + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + 0.36);
}
