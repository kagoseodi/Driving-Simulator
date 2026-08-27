import type { InputState, PlayerState, WorldPoint } from './types';

export const WORLD = { width: 2400, height: 1600 };
export const trackPoint = (t: number): WorldPoint => {
  const a = t * Math.PI * 2;
  return { x: WORLD.width / 2 + Math.cos(a) * 700, y: WORLD.height / 2 + Math.sin(a) * 430 };
};

export function updatePlayer(player: PlayerState, input: InputState, dt: number, car: { topSpeed: number; acceleration: number; handling: number; boost: number }) {
  const throttle = input.forward ? 1 : input.back ? -0.42 : 0;
  const drifting = input.drift && player.speed > 16 && (input.left || input.right);
  const maxSpeed = car.topSpeed * (input.boost && player.boost > 1 ? 1.55 : 1);
  const accel = car.acceleration * 0.7;
  const drag = throttle === 0 ? 0.92 : 0.988;
  let speed = player.speed + throttle * accel * dt;
  speed *= Math.pow(drag, dt * 60);
  speed = Math.max(-16, Math.min(maxSpeed, speed));
  const steer = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const turnPower = (car.handling / 80) * (drifting ? 2.9 : 1.6) * Math.min(1, Math.abs(speed) / 25);
  const angle = player.angle + steer * turnPower * dt * (speed >= 0 ? 1 : -1);
  const next = { ...player, angle, speed, drifting };
  next.x += Math.cos(angle) * speed * dt * 2.2;
  next.y += Math.sin(angle) * speed * dt * 2.2;
  const pad = 100;
  next.x = Math.max(pad, Math.min(WORLD.width - pad, next.x));
  next.y = Math.max(pad, Math.min(WORLD.height - pad, next.y));
  return next;
}
