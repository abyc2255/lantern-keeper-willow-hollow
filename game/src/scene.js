/* scene.js — painting Willow Hollow on a 1280x720 canvas.
   Every pixel is drawn here: dusk sky, willow trees, shrine, stone
   lantern, well, fireflies, cat and keeper. No image files. */

import { HOTSPOTS, hotspotById } from './hotspots.js';
import { ITEM_JAR, ITEM_KEY, objectiveLine } from './story.js';

const W = 1280;
const H = 720;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color.replace('A', String(alpha)));
  g.addColorStop(1, color.replace('A', '0'));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function drawSky(ctx, t, state) {
  const g = ctx.createLinearGradient(0, 0, 0, 470);
  g.addColorStop(0, '#171b3a');
  g.addColorStop(0.45, '#2c2a52');
  g.addColorStop(0.75, '#6b4a63');
  g.addColorStop(1, '#c47a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 470);

  // Stars, fading near the horizon.
  for (let i = 0; i < 90; i += 1) {
    const sx = (i * 137.5) % W;
    const sy = (i * 71.3) % 260;
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t / 900 + i));
    ctx.fillStyle = `rgba(235, 238, 255, ${0.25 + 0.55 * tw * (1 - sy / 320)})`;
    ctx.fillRect(sx, sy, i % 5 === 0 ? 2.4 : 1.4, i % 5 === 0 ? 2.4 : 1.4);
  }

  // Moon with a soft halo.
  glow(ctx, 1060, 110, 130, 'rgba(255, 244, 200, A)', 0.5);
  ctx.fillStyle = '#f7eec8';
  ellipse(ctx, 1060, 110, 46, 46);
  ctx.fillStyle = 'rgba(214, 200, 150, 0.8)';
  ellipse(ctx, 1045, 98, 9, 8);
  ellipse(ctx, 1075, 122, 6, 5);
  ellipse(ctx, 1068, 92, 4, 4);

  // Slow clouds catching the last light.
  ctx.fillStyle = 'rgba(58, 48, 88, 0.55)';
  for (let i = 0; i < 3; i += 1) {
    const cx = ((t / 60 + i * 480) % 1500) - 120;
    const cy = 70 + i * 55;
    ellipse(ctx, cx, cy, 120, 16);
    ellipse(ctx, cx + 70, cy + 8, 90, 13);
  }
}

function drawHills(ctx) {
  ctx.fillStyle = '#232744';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.bezierCurveTo(200, 380, 380, 400, 560, 450);
  ctx.bezierCurveTo(760, 500, 980, 380, 1280, 440);
  ctx.lineTo(1280, 470);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1b2038';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.bezierCurveTo(260, 420, 520, 430, 780, 465);
  ctx.bezierCurveTo(1000, 490, 1160, 440, 1280, 462);
  ctx.lineTo(1280, 470);
  ctx.closePath();
  ctx.fill();
}

function drawWillow(ctx, x, flip, t) {
  ctx.save();
  ctx.translate(x, 0);
  if (flip) ctx.scale(-1, 1);
  // Trunk.
  ctx.fillStyle = '#3a2c22';
  ctx.beginPath();
  ctx.moveTo(18, 470);
  ctx.bezierCurveTo(10, 380, 26, 300, 14, 210);
  ctx.lineTo(44, 210);
  ctx.bezierCurveTo(52, 300, 44, 380, 58, 470);
  ctx.closePath();
  ctx.fill();
  // Drooping fronds: one smooth curve each, swaying gently.
  for (let i = 0; i < 10; i += 1) {
    const sway = Math.sin(t / 1600 + i * 1.3) * 7;
    const bx = -40 + i * 22;
    const len = 150 + (i % 4) * 22;
    ctx.strokeStyle = i % 2 ? 'rgba(74, 110, 66, 0.9)' : 'rgba(96, 134, 76, 0.9)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bx + 30, 212);
    ctx.quadraticCurveTo(bx + 26 + sway, 280, bx + 18 + sway, 212 + len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGround(ctx) {
  const g = ctx.createLinearGradient(0, 430, 0, 640);
  g.addColorStop(0, '#4a3a2c');
  g.addColorStop(0.4, '#3d3126');
  g.addColorStop(1, '#2c241c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 430, W, 210);

  // Stone lane to the shrine.
  ctx.fillStyle = '#5a5148';
  ctx.beginPath();
  ctx.moveTo(560, 640);
  ctx.lineTo(600, 490);
  ctx.lineTo(700, 490);
  ctx.lineTo(740, 640);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(30, 24, 18, 0.6)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const y = 510 + i * 26;
    ctx.beginPath();
    ctx.moveTo(592 + i * 2, y);
    ctx.lineTo(708 - i * 2, y);
    ctx.stroke();
  }

  // Grass tufts.
  ctx.strokeStyle = '#57683f';
  ctx.lineWidth = 2;
  for (let i = 0; i < 40; i += 1) {
    const gx = (i * 97.3) % W;
    const gy = 470 + ((i * 53.7) % 150);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 4, gy - 12);
    ctx.moveTo(gx + 3, gy);
    ctx.lineTo(gx + 5, gy - 14);
    ctx.stroke();
  }
}

function drawShrine(ctx, state, t) {
  // Platform.
  ctx.fillStyle = '#6b5d4f';
  ctx.fillRect(520, 486, 260, 14);
  ctx.fillStyle = '#7d6d5b';
  ctx.fillRect(536, 474, 228, 12);

  // Wooden body.
  ctx.fillStyle = '#7a4a30';
  ctx.fillRect(548, 316, 204, 158);
  ctx.fillStyle = '#8d5a3a';
  ctx.fillRect(556, 324, 188, 142);
  ctx.strokeStyle = 'rgba(40, 22, 12, 0.7)';
  ctx.lineWidth = 2;
  ctx.strokeRect(548, 316, 204, 158);

  // Tiled roof.
  ctx.fillStyle = '#33415e';
  ctx.beginPath();
  ctx.moveTo(524, 318);
  ctx.lineTo(650, 246);
  ctx.lineTo(776, 318);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#41527a';
  ctx.beginPath();
  ctx.moveTo(540, 318);
  ctx.lineTo(650, 262);
  ctx.lineTo(760, 318);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ellipse(ctx, 650, 244, 10, 7);
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = 'rgba(20, 26, 48, 0.5)';
    ctx.fillRect(548 + i * 36, 296, 4, 20);
  }

  // Door: closed with a brass lock, or open with warm light spilling out.
  if (state.doorOpen) {
    const flick = 0.85 + 0.15 * Math.sin(t / 300);
    glow(ctx, 640, 400, 130, 'rgba(255, 190, 90, A)', 0.55 * flick);
    ctx.fillStyle = '#2a1608';
    ctx.fillRect(588, 330, 104, 144);
    ctx.fillStyle = `rgba(255, 196, 96, ${0.9 * flick})`;
    ctx.fillRect(596, 338, 88, 128);
    ctx.fillStyle = '#7a4a30';
    ctx.fillRect(588, 330, 12, 144);
    ctx.fillStyle = '#5e3a24';
    ctx.fillRect(588, 330, 12, 144);
  } else {
    ctx.fillStyle = '#5e3a24';
    ctx.fillRect(588, 330, 104, 144);
    ctx.fillStyle = '#6e452c';
    ctx.fillRect(596, 338, 88, 128);
    ctx.strokeStyle = 'rgba(30, 16, 8, 0.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(596, 338, 88, 128);
    ctx.beginPath();
    ctx.moveTo(640, 338);
    ctx.lineTo(640, 466);
    ctx.stroke();
    // Brass lock.
    ctx.fillStyle = '#c9a227';
    rr(ctx, 628, 396, 24, 20, 4);
    ctx.fill();
    ctx.strokeStyle = '#8a6d1c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(640, 396, 9, Math.PI, 0);
    ctx.stroke();
  }

  // Paper lanterns flanking the door.
  for (const lx of [566, 734]) {
    ctx.fillStyle = '#e8b64c';
    ellipse(ctx, lx, 352, 10, 14);
    ctx.fillStyle = '#a33d2e';
    ctx.fillRect(lx - 10, 340, 20, 3);
    ctx.fillRect(lx - 10, 362, 20, 3);
  }
}

function drawStoneLantern(ctx, state, t) {
  const lit = state.lanternLit;
  if (lit) {
    const flick = 0.8 + 0.2 * Math.sin(t / 260) * Math.sin(t / 173);
    glow(ctx, 815, 340, 190, 'rgba(255, 186, 92, A)', 0.6 * flick);
  }
  // Base, pillar, firebox, roof.
  ctx.fillStyle = '#8a8578';
  ctx.fillRect(790, 470, 50, 20);
  ctx.fillStyle = '#9a9484';
  ctx.fillRect(800, 400, 30, 70);
  ctx.fillStyle = '#7d7768';
  ctx.fillRect(786, 386, 58, 16);
  ctx.fillStyle = lit ? '#ffca6a' : '#4a4438';
  ctx.fillRect(792, 344, 46, 42);
  ctx.fillStyle = lit ? '#ffe6a8' : '#2e2a22';
  ctx.fillRect(800, 352, 30, 26);
  ctx.fillStyle = '#6e685a';
  ctx.beginPath();
  ctx.moveTo(780, 344);
  ctx.lineTo(815, 312);
  ctx.lineTo(850, 344);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ellipse(ctx, 815, 310, 6, 5);
  if (lit) {
    ctx.fillStyle = 'rgba(255, 220, 140, 0.9)';
    ellipse(ctx, 815, 365, 8, 12);
  }
}

function drawWell(ctx, state) {
  // Stone ring.
  ctx.fillStyle = '#8a8578';
  ellipse(ctx, 250, 452, 78, 26);
  ctx.fillStyle = '#3a2c22';
  ellipse(ctx, 250, 448, 58, 18);
  ctx.fillStyle = '#6e685a';
  ctx.beginPath();
  ctx.ellipse(250, 452, 78, 26, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.ellipse(250, 448, 58, 18, 0, 0, Math.PI);
  ctx.fill();
  // Posts and little roof.
  ctx.fillStyle = '#5e3a24';
  ctx.fillRect(186, 330, 12, 122);
  ctx.fillRect(302, 330, 12, 122);
  ctx.fillStyle = '#33415e';
  ctx.beginPath();
  ctx.moveTo(172, 334);
  ctx.lineTo(250, 286);
  ctx.lineTo(328, 334);
  ctx.closePath();
  ctx.fill();
  // Rope and bucket: raised once the key is found.
  ctx.strokeStyle = '#c9b896';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(250, 330);
  ctx.lineTo(250, state.hasKey ? 372 : 420);
  ctx.stroke();
  ctx.fillStyle = '#7a4a30';
  const by = state.hasKey ? 372 : 420;
  ctx.fillRect(232, by, 36, 26);
  ctx.fillStyle = '#8d5a3a';
  ctx.fillRect(232, by, 36, 6);
  if (state.hasKey) {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.moveTo(244, by - 8);
    ctx.lineTo(256, by - 8);
    ctx.lineTo(256, by + 2);
    ctx.lineTo(244, by + 2);
    ctx.closePath();
    ctx.fill();
  }
}

function drawFireflies(ctx, state, t) {
  const n = 9;
  for (let i = 0; i < n; i += 1) {
    if (state.jarGlowing && i === 0) continue; // the caught one lives in the jar
    const cx = 1030 + Math.sin(t / 1100 + i * 2.1) * 46 + Math.cos(t / 700 + i) * 14;
    const cy = 330 + Math.cos(t / 900 + i * 1.7) * 34 + Math.sin(t / 500 + i) * 8;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t / 420 + i * 1.9));
    glow(ctx, cx, cy, 16, 'rgba(170, 255, 140, A)', 0.55 * tw);
    ctx.fillStyle = `rgba(220, 255, 170, ${0.5 + 0.5 * tw})`;
    ellipse(ctx, cx, cy, 3, 3);
  }
}

function drawCat(ctx, state, t) {
  // Fence.
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(1060, 548, 220, 10);
  ctx.fillRect(1076, 500, 10, 58);
  ctx.fillRect(1180, 500, 10, 58);
  // Cat silhouette, tail swaying.
  const sway = Math.sin(t / 700) * 8;
  ctx.fillStyle = '#14101c';
  ellipse(ctx, 1120, 528, 34, 20); // body
  ellipse(ctx, 1146, 512, 15, 14); // head
  ctx.beginPath(); // ears
  ctx.moveTo(1136, 502);
  ctx.lineTo(1140, 488);
  ctx.lineTo(1146, 500);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1150, 500);
  ctx.lineTo(1156, 488);
  ctx.lineTo(1160, 502);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#14101c'; // tail
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1090, 530);
  ctx.quadraticCurveTo(1068, 510, 1072 + sway, 488);
  ctx.stroke();
  // Eyes: two amber slits.
  ctx.fillStyle = state.lanternLit ? '#ffb84d' : '#d8c26a';
  ellipse(ctx, 1142, 510, 2.4, 3.4);
  ellipse(ctx, 1151, 510, 2.4, 3.4);
}

function drawKeeper(ctx, state, t) {
  const x = 500;
  const bob = Math.sin(t / 900) * 1.5;
  // Robe.
  ctx.fillStyle = '#4a3a52';
  ctx.beginPath();
  ctx.moveTo(x - 26, 474);
  ctx.lineTo(x - 18, 396 + bob);
  ctx.lineTo(x + 18, 396 + bob);
  ctx.lineTo(x + 26, 474);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d4c68';
  ctx.fillRect(x - 18, 400 + bob, 36, 10);
  // Head and straw hat.
  ctx.fillStyle = '#d9b48f';
  ellipse(ctx, x, 378 + bob, 14, 15);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.moveTo(x - 30, 372 + bob);
  ctx.lineTo(x, 346 + bob);
  ctx.lineTo(x + 30, 372 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 90, 20, 0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 18, 362 + bob);
  ctx.lineTo(x + 18, 362 + bob);
  ctx.stroke();
  // Beard.
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(x - 8, 388 + bob);
  ctx.lineTo(x + 8, 388 + bob);
  ctx.lineTo(x, 406 + bob);
  ctx.closePath();
  ctx.fill();
  // Paper lantern in hand, unlit until the end.
  ctx.strokeStyle = '#3a2c22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 20, 410 + bob);
  ctx.lineTo(x + 34, 428 + bob);
  ctx.stroke();
  ctx.fillStyle = state.won ? '#ffca6a' : '#e8d9b0';
  ellipse(ctx, x + 36, 440 + bob, 9, 12);
  ctx.fillStyle = '#a33d2e';
  ctx.fillRect(x + 27, 428 + bob, 18, 3);
  ctx.fillRect(x + 27, 450 + bob, 18, 3);
  if (state.won) glow(ctx, x + 36, 440 + bob, 40, 'rgba(255, 200, 100, A)', 0.5);
}

function drawItemIcon(ctx, item, x, y, state) {
  if (item === ITEM_JAR) {
    ctx.fillStyle = 'rgba(200, 220, 235, 0.35)';
    rr(ctx, x - 13, y - 18, 26, 36, 6);
    ctx.fill();
    ctx.strokeStyle = '#c9d6e2';
    ctx.lineWidth = 2;
    rr(ctx, x - 13, y - 18, 26, 36, 6);
    ctx.stroke();
    ctx.fillStyle = '#8a6d4c';
    ctx.fillRect(x - 9, y - 22, 18, 6);
    if (state.jarGlowing) {
      glow(ctx, x, y, 26, 'rgba(170, 255, 140, A)', 0.7);
      ctx.fillStyle = '#dcffaa';
      ellipse(ctx, x - 3, y + 2, 4, 4);
      ellipse(ctx, x + 4, y - 4, 3, 3);
    }
  } else if (item === ITEM_KEY) {
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x - 8, y - 6, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 16, y + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 2);
    ctx.lineTo(x + 14, y + 8);
    ctx.moveTo(x + 14, y + 6);
    ctx.lineTo(x + 18, y + 12);
    ctx.stroke();
  }
}

function drawInventory(ctx, state, hover) {
  ctx.fillStyle = 'rgba(16, 14, 26, 0.92)';
  ctx.fillRect(0, 640, W, 80);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(0, 640, W, 3);
  ctx.fillStyle = '#d8cdb4';
  ctx.font = '16px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('行囊', 36, 680);

  const slots = [ITEM_JAR, ITEM_KEY];
  slots.forEach((item, i) => {
    const cx = 150 + i * 110;
    const cy = 680;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    rr(ctx, cx - 30, cy - 30, 60, 60, 10);
    ctx.fill();
    ctx.strokeStyle = hover && hover.slot === i ? '#ffca6a' : 'rgba(216, 205, 180, 0.4)';
    ctx.lineWidth = hover && hover.slot === i ? 2.5 : 1.5;
    rr(ctx, cx - 30, cy - 30, 60, 60, 10);
    ctx.stroke();
    if (state.inventory.includes(item)) {
      drawItemIcon(ctx, item, cx, cy, state);
    }
    ctx.fillStyle = '#8d94b8';
    ctx.font = '12px "Noto Serif SC", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(item === ITEM_JAR ? '玻璃罐' : '铜钥匙', cx + 38, cy);
  });

  ctx.fillStyle = '#8d94b8';
  ctx.font = '13px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('点击场景里的东西来互动 · Tab 切换目标 · Esc 关闭对话', 1244, 680);
  ctx.textAlign = 'left';
}

function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  const { speaker, text } = state.dialogue;
  ctx.fillStyle = 'rgba(12, 10, 22, 0.88)';
  rr(ctx, 140, 500, 1000, 118, 14);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  rr(ctx, 140, 500, 1000, 118, 14);
  ctx.stroke();
  ctx.fillStyle = '#ffca6a';
  ctx.font = 'bold 17px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(speaker, 172, 536);
  ctx.fillStyle = '#efe8d6';
  ctx.font = '19px "Noto Serif SC", Georgia, serif';
  wrapText(ctx, text, 172, 568, 936, 26);
  ctx.fillStyle = '#8d94b8';
  ctx.font = '13px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('点击任意处 / 按 Esc 继续', 1108, 600);
  ctx.textAlign = 'left';
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  // Simple CJK-friendly wrap: break anywhere when the line is full.
  let line = '';
  let cy = y;
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxWidth) {
      ctx.fillText(line, x, cy);
      line = ch;
      cy += lineHeight;
    } else {
      line += ch;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

function drawObjective(ctx, state) {
  ctx.fillStyle = 'rgba(12, 10, 22, 0.55)';
  rr(ctx, 24, 18, 560, 40, 20);
  ctx.fill();
  ctx.fillStyle = '#efe8d6';
  ctx.font = '15px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`✦ ${objectiveLine(state)}`, 44, 39);
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(12, 10, 22, 0.55)';
  rr(ctx, 1050, 18, 206, 40, 20);
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 16px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('柳洼守灯人', 1153, 39);
  ctx.textAlign = 'left';
}

function drawHover(ctx, hover) {
  if (!hover || !hover.hotspot) return;
  const h = hover.hotspot;
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 202, 106, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 6]);
  if (h.shape.kind === 'rect') {
    rr(ctx, h.shape.x - 8, h.shape.y - 8, h.shape.w + 16, h.shape.h + 16, 12);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(h.shape.x, h.shape.y, h.shape.r + 8, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  // Label above the hotspot.
  ctx.font = 'bold 15px "Noto Serif SC", Georgia, serif';
  const label = h.label;
  const tw = ctx.measureText(label).width + 24;
  const cx = h.shape.kind === 'rect' ? h.shape.x + h.shape.w / 2 : h.shape.x;
  const lx = Math.max(8, Math.min(W - tw - 8, cx - tw / 2));
  const ly = (h.shape.kind === 'rect' ? h.shape.y : h.shape.y - h.shape.r) - 34;
  ctx.fillStyle = 'rgba(12, 10, 22, 0.9)';
  rr(ctx, lx, ly, tw, 28, 14);
  ctx.fill();
  ctx.fillStyle = '#ffca6a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, lx + tw / 2, ly + 15);
  ctx.textAlign = 'left';
  ctx.restore();
}

function drawEnding(ctx, state) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(10, 8, 18, 0.45)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(16, 13, 28, 0.94)';
  rr(ctx, 340, 110, 600, 210, 18);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  rr(ctx, 340, 110, 600, 210, 18);
  ctx.stroke();
  ctx.fillStyle = '#ffca6a';
  ctx.font = 'bold 34px "Noto Serif SC", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('灯亮了', 640, 182);
  ctx.fillStyle = '#efe8d6';
  ctx.font = '18px "Noto Serif SC", Georgia, serif';
  ctx.fillText('神龛的门开了，柳洼的夜有了归处。', 640, 228);
  ctx.fillStyle = '#8d94b8';
  ctx.font = '15px "Noto Serif SC", Georgia, serif';
  ctx.fillText('阿灯守了三十年的灯，今晚由你点亮。', 640, 260);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 16px "Noto Serif SC", Georgia, serif';
  ctx.fillText('— 全剧终 · 点击“再玩一次”重新开始 —', 640, 308);
  ctx.textAlign = 'left';
}

/** Paint one frame. `hover` is { hotspot } or { slot } or null. */
export function drawScene(ctx, state, t, hover) {
  drawSky(ctx, t, state);
  drawHills(ctx);
  drawWillow(ctx, 60, false, t);
  drawWillow(ctx, 1230, true, t + 500);
  drawGround(ctx);
  drawWell(ctx, state);
  drawShrine(ctx, state, t);
  drawStoneLantern(ctx, state, t);
  drawKeeper(ctx, state, t);
  drawFireflies(ctx, state, t);
  drawCat(ctx, state, t);
  // Warm wash once the lantern is lit.
  if (state.lanternLit) {
    glow(ctx, 815, 380, 420, 'rgba(255, 190, 100, A)', 0.12);
  }
  drawInventory(ctx, state, hover);
  drawDialogue(ctx, state);
  drawObjective(ctx, state);
  drawHover(ctx, hover);
  drawEnding(ctx, state);
}

/** The restart button's rect on the ending banner, or null. */
export function restartRect(state) {
  if (!state.won) return null;
  return { x: 340, y: 110, w: 600, h: 210 };
}

export { hotspotById, HOTSPOTS };
