import type { InputState, PlayerState } from './types';

export function updateBoost(player: PlayerState, input: InputState, dt: number, boostStat = 70) {
  const boosting = input.boost && player.boost > 0.8 && player.speed > 35;
  const chargeRate = 7 + boostStat / 24;
  const boost = boosting ? player.boost - dt * 25 : Math.min(100, player.boost + (player.drifting ? chargeRate : 1.4) * dt);
  return { player: { ...player, boost: Math.max(0, boost) }, boosting };
}

export function rewardNearMiss(player: PlayerState) {
  return { ...player, boost: Math.min(100, player.boost + 12), nearMisses: player.nearMisses + 1 };
}