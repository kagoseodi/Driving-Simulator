import type { Rival, TrafficCar, WorldPoint } from './types';
import { trackPoint } from './physics';

const colors = ['#ff725c', '#d8b2ff', '#f4d26d', '#5ce6ff', '#a6f06d'];
export function createTraffic(): TrafficCar[] {
  return Array.from({ length: 15 }, (_, i) => {
    const p = trackPoint((i / 15) + .04);
    return { ...p, angle: Math.atan2(Math.cos(i), -Math.sin(i)), speed: 22 + (i % 4) * 7, lane: i % 3 - 1, color: colors[i % colors.length], hit: 0 };
  });
}
export function createRivals(): Rival[] {
  return [
    { ...trackPoint(.04), angle: 0, speed: 58, progress: .02, color: '#ff765e', name: 'Kite' },
    { ...trackPoint(.08), angle: 0, speed: 62, progress: .04, color: '#d2abff', name: 'Mira' },
    { ...trackPoint(.12), angle: 0, speed: 54, progress: .07, color: '#ffd166', name: 'Oren' },
  ];
}
export function updateTraffic(traffic: TrafficCar[], dt: number): TrafficCar[] {
  return traffic.map((car) => {
    const angle = car.angle + (car.lane * .0002);
    const x = car.x + Math.cos(angle) * car.speed * dt * 1.9;
    const y = car.y + Math.sin(angle) * car.speed * dt * 1.9;
    const wrapped = (x < 60 || x > 2340 || y < 60 || y > 1540) ? trackPoint(Math.random()) : { x, y };
    return { ...car, ...wrapped, angle, hit: Math.max(0, car.hit - dt) };
  });
}
export function updateRivals(rivals: Rival[], dt: number, active: boolean): Rival[] {
  if (!active) return rivals;
  return rivals.map((rival, i) => {
    const progress = Math.min(1, rival.progress + dt * (0.007 + i * .0007));
    const p = trackPoint(progress);
    const ahead = trackPoint(Math.min(1, progress + .002));
    return { ...rival, ...p, angle: Math.atan2(ahead.y - p.y, ahead.x - p.x), progress };
  });
}
export function isNear(a: WorldPoint, b: WorldPoint, distance = 62) {
  return Math.hypot(a.x - b.x, a.y - b.y) < distance;
}