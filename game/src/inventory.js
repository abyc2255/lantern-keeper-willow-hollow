/* inventory.js — the strip at the bottom of the screen.
   Two slots: the glass jar (there from the start) and the brass key
   (fished out of the well). Clicking a carried item says what it is. */

import { ITEM_JAR, ITEM_KEY } from './story.js';

export const SLOT_NAMES = {
  [ITEM_JAR]: '玻璃罐',
  [ITEM_KEY]: '铜钥匙',
};

export const SLOT_DESCRIPTIONS = {
  [ITEM_JAR]: '一只空玻璃罐——也许能装点会发光的东西。',
  [ITEM_KEY]: '一把沉甸甸的铜钥匙，井水洗过，凉凉的。',
};

export function slotRect(index) {
  return { x: 150 + index * 110 - 30, y: 650, w: 60, h: 60 };
}

/** Which inventory slot (0 or 1) a scene point falls in, or -1. */
export function slotAt(x, y) {
  for (let i = 0; i < 2; i += 1) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

export function slotItem(index) {
  return index === 0 ? ITEM_JAR : ITEM_KEY;
}

/** A line about a carried item, for the dialogue box. */
export function describeItem(state, item) {
  if (item === ITEM_JAR) {
    return state.jarGlowing
      ? { speaker: '玻璃罐', text: '罐里一只萤火虫，绿莹莹的光一明一暗，像揣着一颗小星星。' }
      : { speaker: '玻璃罐', text: SLOT_DESCRIPTIONS[ITEM_JAR] };
  }
  return { speaker: '铜钥匙', text: SLOT_DESCRIPTIONS[ITEM_KEY] };
}
