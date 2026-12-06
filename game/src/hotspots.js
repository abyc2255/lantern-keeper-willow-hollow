/* hotspots.js — the clickable places of Willow Hollow.
   Each hotspot is a shape on the 1280x720 scene with a label the player
   sees on hover. Hit-testing is a circle or a rectangle, nothing more. */

export const HOTSPOTS = [
  {
    id: 'door',
    label: '神龛的门',
    hint: '上了铜锁的小木门',
    shape: { kind: 'rect', x: 585, y: 300, w: 110, h: 190 },
  },
  {
    id: 'lantern',
    label: '石灯',
    hint: '没有点亮的石灯',
    shape: { kind: 'rect', x: 770, y: 300, w: 90, h: 190 },
  },
  {
    id: 'keeper',
    label: '守灯人阿灯',
    hint: '提着空灯笼的老人',
    shape: { kind: 'circle', x: 500, y: 380, r: 62 },
  },
  {
    id: 'well',
    label: '古井',
    hint: '辘轳上挂着木桶',
    shape: { kind: 'circle', x: 250, y: 400, r: 78 },
  },
  {
    id: 'fireflies',
    label: '萤火虫',
    hint: '柳树下飞舞的绿光',
    shape: { kind: 'circle', x: 1030, y: 330, r: 80 },
  },
  {
    id: 'cat',
    label: '黑猫',
    hint: '蹲在篱笆上的黑猫',
    shape: { kind: 'circle', x: 1120, y: 520, r: 46 },
  },
];

function inside(shape, x, y) {
  if (shape.kind === 'rect') {
    return x >= shape.x && x <= shape.x + shape.w && y >= shape.y && y <= shape.y + shape.h;
  }
  const dx = x - shape.x;
  const dy = y - shape.y;
  return dx * dx + dy * dy <= shape.r * shape.r;
}

/** Topmost hotspot under a scene point, or null. Later entries sit above. */
export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    if (inside(HOTSPOTS[i].shape, x, y)) return HOTSPOTS[i];
  }
  return null;
}

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) ?? null;
}
