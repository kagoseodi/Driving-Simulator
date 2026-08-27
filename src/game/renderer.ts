import type { GameState, TrafficCar, WorldPoint } from './types';
import { WORLD, trackPoint } from './physics';

const road = '#20243b';
function line(ctx: CanvasRenderingContext2D, a: WorldPoint, b: WorldPoint, color: string, width: number, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore();
}
function carShape(ctx: CanvasRenderingContext2D, p: WorldPoint & { angle: number }, color: string, scale = 1, player = false) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle); ctx.scale(scale, scale);
  ctx.shadowBlur = player ? 26 : 10; ctx.shadowColor = color;
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-22, -11, 44, 22, 7); ctx.fill();
  ctx.fillStyle = player ? '#d6fbff' : '#e2e6fa'; ctx.globalAlpha = .75; ctx.beginPath(); ctx.roundRect(-5, -8, 15, 16, 4); ctx.fill();
  ctx.fillStyle = '#0c1022'; ctx.globalAlpha = .8; ctx.fillRect(-18, -10, 5, 20); ctx.fillRect(13, -10, 5, 20);
  ctx.fillStyle = player ? '#ff805f' : '#f15e66'; ctx.fillRect(-22, -7, 3, 14); ctx.restore();
}
function building(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string, seed: number) {
  ctx.fillStyle = '#11162b'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = color; ctx.globalAlpha = .3; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  for (let yy = y + 10; yy < y + h - 8; yy += 15) for (let xx = x + 9; xx < x + w - 8; xx += 14) {
    if ((xx + yy + seed) % 4 < 2) { ctx.fillStyle = seed % 2 ? '#f4c97b' : '#56deea'; ctx.globalAlpha = .45; ctx.fillRect(xx, yy, 4, 3); }
  }
  ctx.globalAlpha = 1;
}
export function drawWorld(ctx: CanvasRenderingContext2D, state: GameState, carColor: string, canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.width / dpr, h = canvas.height / dpr;
  ctx.save(); ctx.scale(dpr, dpr);
  ctx.fillStyle = '#090d20'; ctx.fillRect(0, 0, w, h);
  const scale = Math.min(w / 1250, h / 860);
  ctx.translate(w / 2, h / 2); ctx.scale(scale, scale); ctx.translate(-state.camera.x, -state.camera.y);
  ctx.fillStyle = '#11162c'; ctx.fillRect(0, 0, WORLD.width, WORLD.height);
  ctx.strokeStyle = 'rgba(85,103,182,.13)'; ctx.lineWidth = 1;
  for (let x = 0; x < WORLD.width; x += 80) line(ctx, {x,y:0},{x,y:WORLD.height}, '#34416b', 1, .18);
  for (let y = 0; y < WORLD.height; y += 80) line(ctx, {x:0,y},{x:WORLD.width,y}, '#34416b', 1, .18);
  building(ctx, 230, 210, 330, 170, '#4a5cd5', 2); building(ctx, 1590, 170, 380, 230, '#7558d8', 5); building(ctx, 290, 1080, 420, 210, '#16a4bf', 8); building(ctx, 1560, 1090, 360, 230, '#e26e74', 11); building(ctx, 970, 180, 190, 170, '#cf6ec0', 4); building(ctx, 1040, 1250, 260, 160, '#4ba9cb', 7);
  const points = Array.from({ length: 100 }, (_, i) => trackPoint(i / 100));
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath();
  ctx.strokeStyle = road; ctx.lineWidth = 130; ctx.stroke();
  ctx.strokeStyle = '#444964'; ctx.lineWidth = 4; ctx.stroke();
  ctx.setLineDash([28, 30]); ctx.strokeStyle = '#e2b96b'; ctx.lineWidth = 3; ctx.globalAlpha = .75; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  points.filter((_, i) => i % 4 === 0).forEach((p, i) => { const q = points[(i * 4 + 2) % points.length]; line(ctx, p, q, i % 2 ? '#69e7f4' : '#ff716c', 2, .28); });
  state.traffic.forEach((car: TrafficCar) => carShape(ctx, car, car.color, .75));
  state.rivals.forEach((rival) => carShape(ctx, rival, rival.color, .9));
  const event = trackPoint(.02); ctx.save(); ctx.translate(event.x, event.y); ctx.rotate(Date.now() / 1000); ctx.strokeStyle = '#ff765e'; ctx.lineWidth = 4; ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(0,0,38,0,Math.PI*1.5); ctx.stroke(); ctx.restore();
  carShape(ctx, state.player, carColor, 1, true);
  ctx.restore();
}

export function drawMinimap(ctx: CanvasRenderingContext2D, state: GameState, canvas: HTMLCanvasElement) {
  const scale = Math.min(canvas.width / 2400, canvas.height / 1600);
  ctx.save(); ctx.fillStyle = '#0b1022'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  const points = Array.from({ length: 80 }, (_, i) => trackPoint(i / 80));
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x * scale, p.y * scale) : ctx.moveTo(p.x * scale, p.y * scale)); ctx.closePath();
  ctx.strokeStyle = '#566184'; ctx.lineWidth = 26 * scale; ctx.stroke(); ctx.strokeStyle = '#6de7f6'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ff795f'; ctx.beginPath(); ctx.arc(trackPoint(.02).x * scale, trackPoint(.02).y * scale, 7, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#f4e86a'; ctx.beginPath(); ctx.arc(state.player.x * scale, state.player.y * scale, 5, 0, Math.PI*2); ctx.fill(); ctx.restore();
}
