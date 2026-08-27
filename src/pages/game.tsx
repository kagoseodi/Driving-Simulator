import { ArrowLeft, Flag, Play, Radio, TimerReset } from 'lucide-react';
import { useCallback, useState } from 'react';
import { useLocation } from 'wouter';
import { GameCanvas } from '@/components/game-canvas';
import { GameHud } from '@/components/game-hud';
import { cars } from '@/data/cars';
import type { GameState } from '@/game/types';

export type RaceResult = { credits: number; place: number; time: number; nearMisses: number };
export function GamePage({ selectedCar, onFinish }: { selectedCar: typeof cars[number]; onFinish: (result: RaceResult) => void }) {
  const [, setLocation] = useLocation();
  const [paused, setPaused] = useState(false);
  const [raceActive, setRaceActive] = useState(false);
  const [state, setState] = useState<GameState | null>(null);
  const onState = useCallback((next: GameState) => setState(next), []);
  const finish = useCallback((next: GameState) => {
    const rank = 1 + next.rivals.filter((rival) => rival.progress > next.progress).length;
    onFinish({ credits: Math.max(280, 760 - (rank - 1) * 160), place: rank, time: Math.round(next.elapsed), nearMisses: next.player.nearMisses });
    setLocation('/results');
  }, [onFinish, setLocation]);
  return <main className="relative h-[100dvh] w-full overflow-hidden bg-[#090d20] text-slate-100">
    <GameCanvas selectedCar={selectedCar} raceActive={raceActive} paused={paused} onState={onState} onFinish={finish} />
    <GameHud state={state} onPause={() => setPaused(true)} onStartRace={() => setRaceActive(true)} />
    <div className="pointer-events-none absolute left-4 top-5 z-20 sm:left-7 sm:top-7"><button onClick={() => setLocation('/')} className="glass-panel pointer-events-auto flex items-center gap-2 px-3 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-slate-400 transition hover:text-cyan-200" data-testid="button-exit-drive"><ArrowLeft size={14} /> Exit</button></div>
    <div className="pointer-events-none absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-4 text-[10px] font-bold uppercase tracking-[.25em] text-slate-500 md:flex"><span className="flex items-center gap-2"><kbd className="border border-white/15 px-2 py-1 text-slate-300">WASD</kbd> Drive</span><span className="flex items-center gap-2"><kbd className="border border-white/15 px-2 py-1 text-slate-300">SHIFT</kbd> Drift</span><span className="flex items-center gap-2"><kbd className="border border-white/15 px-2 py-1 text-slate-300">SPACE</kbd> Boost</span></div>
    {paused && <div className="absolute inset-0 z-30 grid place-items-center bg-[#080b19]/75 backdrop-blur-sm"><div className="glass-panel page-in w-[min(90vw,390px)] p-7 text-center"><div className="mb-3 text-xs font-bold uppercase tracking-[.35em] text-cyan-300">Drive suspended</div><h2 className="text-5xl font-black uppercase">Take five.</h2><p className="mt-3 text-slate-400">The city will hold your line.</p><div className="mt-7 grid gap-2"><button onClick={() => setPaused(false)} className="flex items-center justify-center gap-2 bg-cyan-300 px-5 py-3 text-xs font-black uppercase tracking-[.2em] text-[#091020]" data-testid="button-resume"><Play size={15} /> Resume drive</button><button onClick={() => setLocation('/')} className="flex items-center justify-center gap-2 border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-[.2em] text-slate-300" data-testid="button-pause-exit"><TimerReset size={15} /> Return to menu</button></div></div></div>}
    {!raceActive && !paused && <div className="pointer-events-none absolute bottom-24 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[.2em] text-slate-500 sm:flex"><Radio size={14} className="text-orange-300" /> Drive toward the orange marker or trigger the event above <Flag size={14} className="text-orange-300" /></div>}
  </main>;
}