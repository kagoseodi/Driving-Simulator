import { useEffect, useRef } from 'react';
import type { Car } from '@/data/cars';
import { updateBoost } from '@/game/boost';
import { trackPoint, updatePlayer } from '@/game/physics';
import { drawMinimap, drawWorld } from '@/game/renderer';
import { createRivals, createTraffic, isNear, updateRivals, updateTraffic } from '@/game/traffic';
import type { GameState, InputState } from '@/game/types';
import { TouchControls } from './touch-controls';

const emptyInput = (): InputState => ({ forward: false, back: false, left: false, right: false, drift: false, boost: false });
export function GameCanvas({ selectedCar, raceActive, paused, onState, onFinish }: { selectedCar: Car; raceActive: boolean; paused: boolean; onState: (state: GameState) => void; onFinish: (state: GameState) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const minimapRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<InputState>(emptyInput());
  const stateRef = useRef<GameState>({
    player: { ...trackPoint(.23), angle: Math.atan2(Math.cos(.23 * Math.PI * 2), -Math.sin(.23 * Math.PI * 2)), speed: 0, boost: 34, drifting: false, airtime: 0, nearMisses: 0 },
    traffic: createTraffic(), rivals: createRivals(), progress: 0, raceActive: false, raceStartedAt: 0, elapsed: 0, distance: 0, status: 'ready', combo: 0, comboText: '', flash: 0, camera: trackPoint(.23),
  });
  const touchInput = (key: keyof InputState, value: boolean) => { inputRef.current[key] = value; };

  useEffect(() => {
    const keyMap: Record<string, keyof InputState> = { w: 'forward', ArrowUp: 'forward', s: 'back', ArrowDown: 'back', a: 'left', ArrowLeft: 'left', d: 'right', ArrowRight: 'right', Shift: 'drift', ' ': 'boost' };
    const down = (event: KeyboardEvent) => { const key = keyMap[event.key]; if (key) { event.preventDefault(); inputRef.current[key] = true; } };
    const up = (event: KeyboardEvent) => { const key = keyMap[event.key]; if (key) inputRef.current[key] = false; };
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current; const minimap = minimapRef.current;
    if (!canvas || !minimap) return;
    const context = canvas.getContext('2d'); const miniContext = minimap.getContext('2d');
    if (!context || !miniContext) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect(); const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
      minimap.width = 188 * dpr; minimap.height = 120 * dpr;
    };
    resize(); const observer = new ResizeObserver(resize); observer.observe(canvas);
    let animation = 0; let last = performance.now(); let reportAt = 0; let nearMissCooldown = 0;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, .05); last = now;
      const state = stateRef.current;
      if (!paused && state.status !== 'finished') {
        const before = state.player;
        const moved = updatePlayer(before, inputRef.current, dt, selectedCar);
        const boosted = updateBoost(moved, inputRef.current, dt, selectedCar.boost);
        const traffic = updateTraffic(state.traffic, dt);
        nearMissCooldown -= dt;
        if (nearMissCooldown <= 0 && traffic.some((car) => isNear(boosted.player, car, 52) && Math.abs(boosted.player.speed - car.speed) > 20)) { boosted.player = { ...boosted.player, boost: Math.min(100, boosted.player.boost + 9), nearMisses: boosted.player.nearMisses + 1 }; state.combo += 1; state.comboText = 'NEAR MISS'; nearMissCooldown = 1.1; }
        else if (state.comboText) state.comboText = '';
        state.player = boosted.player; state.traffic = traffic; state.rivals = updateRivals(state.rivals, dt, raceActive); state.elapsed += dt; state.distance += Math.abs(boosted.player.speed) * dt;
        state.raceActive = raceActive;
        state.status = paused ? 'paused' : raceActive ? 'racing' : 'ready';
        if (raceActive) { state.progress = Math.min(1, state.progress + Math.max(0, boosted.player.speed) * dt / 4200); if (state.progress >= 1) { state.status = 'finished'; onFinish(state); } }
        state.camera = { x: state.camera.x + (state.player.x - state.camera.x) * Math.min(1, dt * 5), y: state.camera.y + (state.player.y - state.camera.y) * Math.min(1, dt * 5) };
        state.flash = Math.max(0, state.flash - dt);
        if (boosted.boosting) state.flash = .12;
      }
      drawWorld(context, state, selectedCar.color, canvas);
      drawMinimap(miniContext, state, minimap);
      if (now - reportAt > 80) { onState({ ...state, player: { ...state.player }, camera: { ...state.camera } }); reportAt = now; }
      animation = requestAnimationFrame(frame);
    };
    animation = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(animation); observer.disconnect(); };
  }, [onFinish, onState, paused, raceActive, selectedCar]);

  return <><canvas ref={canvasRef} className="absolute inset-0 h-full w-full" data-testid="canvas-driving-world" /><canvas ref={minimapRef} className="absolute right-4 top-20 z-10 h-[120px] w-[188px] border border-cyan-200/20 shadow-[0_12px_30px_rgba(0,0,0,.3)] sm:right-7" data-testid="canvas-minimap" /><TouchControls onInput={touchInput} /><div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/15" /></>;
}