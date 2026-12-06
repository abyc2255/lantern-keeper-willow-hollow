/* main.js — boot, game loop and input for The Lantern Keeper.
   Click a hotspot to use it; hover to see its name; Tab cycles the
   hotspots, Enter uses the focused one, Esc closes dialogue. */

import { drawScene, restartRect } from './scene.js';
import { hotspotAt, HOTSPOTS } from './hotspots.js';
import { newGameState, useHotspot } from './story.js';
import { slotAt, slotItem, describeItem } from './inventory.js';
import { openDialogue, closeDialogue, dialogueOpen } from './dialogue.js';
import { applyShot } from './shots.js';
import {
  unlockAudio,
  playClick,
  playPickup,
  playLantern,
  playUnlock,
  playHint,
  playMew,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const hintEl = document.getElementById('hint');

let state = newGameState();
let hover = null; // { hotspot } | { slot } | null
let focusIndex = -1; // keyboard-focused hotspot, -1 = none
let startTime = performance.now();

const SOUNDS = {
  click: playClick,
  pickup: playPickup,
  lantern: playLantern,
  unlock: playUnlock,
  hint: playHint,
  mew: playMew,
};

function playSound(name) {
  const fn = SOUNDS[name];
  if (fn) fn();
}

function toScenePoint(event) {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 1280;
  const y = ((event.clientY - rect.top) / rect.height) * 720;
  return { x, y };
}

function setHint(text) {
  hintEl.textContent = text;
}

function applyOutcome(outcome) {
  if (outcome.say) openDialogue(state, outcome.say);
  if (outcome.sound) playSound(outcome.sound);
}

function useHotspotById(id) {
  applyOutcome(useHotspot(state, id));
}

function onTap(point) {
  unlockAudio();
  // Ending banner: any click restarts.
  if (state.won) {
    const r = restartRect(state);
    if (r && point.x >= r.x && point.x <= r.x + r.w && point.y >= r.y && point.y <= r.y + r.h) {
      state = newGameState();
      startTime = performance.now();
      playClick();
    }
    return;
  }
  // An open dialogue closes on any tap outside the inventory strip.
  if (dialogueOpen(state)) {
    closeDialogue(state);
    return;
  }
  // Inventory slots first: a carried item describes itself.
  const slot = slotAt(point.x, point.y);
  if (slot >= 0) {
    const item = slotItem(slot);
    if (state.inventory.includes(item)) {
      openDialogue(state, describeItem(state, item));
      playClick();
    } else {
      setHint('这个格子还是空的。');
    }
    return;
  }
  const hotspot = hotspotAt(point.x, point.y);
  if (hotspot) {
    useHotspotById(hotspot.id);
  }
}

function onMove(point) {
  if (state.won || dialogueOpen(state)) {
    hover = null;
    canvas.style.cursor = 'default';
    setHint('');
    return;
  }
  const slot = slotAt(point.x, point.y);
  if (slot >= 0) {
    const item = slotItem(slot);
    hover = state.inventory.includes(item) ? { slot } : null;
    canvas.style.cursor = state.inventory.includes(item) ? 'pointer' : 'default';
    setHint(state.inventory.includes(item) ? `行囊：${item === 'jar' ? '玻璃罐' : '铜钥匙'}（点击查看）` : '');
    return;
  }
  const hotspot = hotspotAt(point.x, point.y);
  hover = hotspot ? { hotspot } : null;
  focusIndex = hotspot ? HOTSPOTS.indexOf(hotspot) : focusIndex;
  canvas.style.cursor = hotspot ? 'pointer' : 'default';
  setHint(hotspot ? `${hotspot.label} — ${hotspot.hint}` : '');
}

canvas.addEventListener('pointerdown', (event) => {
  onTap(toScenePoint(event));
});

canvas.addEventListener('pointermove', (event) => {
  onMove(toScenePoint(event));
});

canvas.addEventListener('pointerleave', () => {
  hover = null;
  canvas.style.cursor = 'default';
  setHint('');
});

canvas.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (dialogueOpen(state)) {
      closeDialogue(state);
      event.preventDefault();
    }
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    focusIndex = (focusIndex + 1) % HOTSPOTS.length;
    const h = HOTSPOTS[focusIndex];
    hover = { hotspot: h };
    setHint(`${h.label} — ${h.hint}（按回车使用）`);
    return;
  }
  if (event.key === 'Enter' && focusIndex >= 0) {
    event.preventDefault();
    unlockAudio();
    if (state.won) {
      state = newGameState();
      startTime = performance.now();
      return;
    }
    if (dialogueOpen(state)) {
      closeDialogue(state);
      return;
    }
    useHotspotById(HOTSPOTS[focusIndex].id);
  }
});

function frame(now) {
  const t = now - startTime;
  drawScene(ctx, state, t, hover);
  requestAnimationFrame(frame);
}

// Stage a screenshot when the page is opened with ?shot=.
const staged = applyShot(state, new URLSearchParams(window.location.search));
if (staged) {
  // Freeze the fireflies mid-drift so every shot is deterministic.
  startTime = performance.now() - 2400;
}

canvas.focus();
requestAnimationFrame(frame);
