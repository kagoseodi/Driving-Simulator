import { Flag, Gauge, Pause, Radio, Zap } from 'lucide-react';
import type { GameState } from '@/game/types';

export function GameHud({ state, onPause, onStartRace }: { state: GameState | null; onPause: () => void; onStartRace: () => void }) {
  const speed = Math.round(Math.max(0, state?.player.speed ?? 0) * 2.15);
  const boost = state?.player.boost ?? 0;
  const active = state?.raceActive;
  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none p-4 sm:p-7">
      <div className="flex items-start justify-between">
        <div className="glass-panel pointer-events-auto w-[198px] border-l-2 border-l-cyan-300 p-3 sm:w-[230px] sm:p-4">
          <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[.28em] text-slate-400"><span>Velocity</span><Gauge size={14} className="text-cyan-300" /></div>
          <div className="flex items-end gap-2"><span className="font-mono text-4xl font-bold leading-none text-slate-100" data-testid="text-speed">{speed}</span><span className="pb-1 font-mono text-[10px] text-cyan-300">KM/H</span></div>
          <div className="mt-3 flex gap-1"><span className={`h-1 flex-1 ${speed > 20 ? 'bg-cyan-300' : 'bg-white/15'}`} /><span className={`h-1 flex-1 ${speed > 45 ? 'bg-cyan-300' : 'bg-white/15'}`} /><span className={`h-1 flex-1 ${speed > 70 ? 'bg-orange-300' : 'bg-white/15'}`} /><span className={`h-1 flex-1 ${speed > 100 ? 'bg-orange-300' : 'bg-white/15'}`} /></div>
        </div>
        <button onClick={onPause} className="glass-panel pointer-events-auto grid h-11 w-11 place-items-center text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200" data-testid="button-pause" aria-label="Pause game"><Pause size={18} /></button>
      </div>
      <div className="absolute bottom-6 left-4 right-4 flex items-end justify-between gap-4 sm:bottom-8 sm:left-7 sm:right-7">
        <div className="glass-panel w-[210px] p-3 sm:w-[270px] sm:p-4">
          <div className="mb-2 flex items-center justify-between"><span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-orange-200"><Zap size={14} /> Overdrive</span><span className="font-mono text-xs text-slate-300" data-testid="text-boost">{Math.round(boost)}%</span></div>
          <div className="h-2 overflow-hidden bg-slate-800"><div className="h-full bg-gradient-to-r from-orange-400 to-yellow-200 transition-[width] duration-100" style={{ width: `${boost}%` }} /></div>
          <div className="mt-2 text-[10px] uppercase tracking-widest text-slate-500">Space / boost</div>
        </div>
        <div className="hidden w-[300px] text-right sm:block">
          {state?.comboText && <div className="mb-2 font-mono text-xs font-bold tracking-[.25em] text-yellow-200">{state.comboText} +9 OVERDRIVE</div>}
          <div className="glass-panel ml-auto flex w-fit items-center gap-3 px-4 py-3"><Radio size={15} className="text-orange-300" /><div className="text-left"><div className="text-[10px] font-bold uppercase tracking-[.24em] text-orange-200">City frequency</div><div className="font-mono text-[10px] text-slate-500">NIGHTLINE / 98.4 FM</div></div></div>
        </div>
      </div>
      <div className="absolute left-1/2 top-5 -translate-x-1/2 text-center sm:top-7">
        <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[.33em] text-slate-400"><Flag size={14} className="text-orange-300" /> {active ? 'Apex Run // Live' : 'Free drive'}</div>
        {active ? <div className="mt-2 w-44 sm:w-64"><div className="mb-1 flex justify-between font-mono text-[10px] text-slate-300"><span>SECTOR 01</span><span>{Math.round((state?.progress ?? 0) * 100)}%</span></div><div className="h-1 bg-white/15"><div className="h-full bg-orange-300 transition-[width] duration-200" style={{ width: `${(state?.progress ?? 0) * 100}%` }} /></div></div> : <button onClick={onStartRace} className="race-pulse pointer-events-auto mt-3 flex items-center gap-2 border border-orange-300/50 bg-[#201b2b]/90 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-orange-200 transition hover:bg-orange-300 hover:text-[#101323]" data-testid="button-start-race"><Flag size={14} /> Trigger rival event</button>}
      </div>
    </div>
  );
}