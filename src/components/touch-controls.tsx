import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CircleGauge } from 'lucide-react';
import type { InputState } from '@/game/types';

export function TouchControls({ onInput }: { onInput: (key: keyof InputState, value: boolean) => void }) {
  const hold = (key: keyof InputState) => ({ onPointerDown: () => onInput(key, true), onPointerUp: () => onInput(key, false), onPointerCancel: () => onInput(key, false), onPointerLeave: () => onInput(key, false) });
  return (
    <div className="pointer-events-auto absolute bottom-5 left-1/2 flex w-full max-w-[450px] -translate-x-1/2 items-end justify-between px-5 md:hidden" data-testid="touch-controls">
      <div className="grid grid-cols-3 gap-1">
        <span /><button {...hold('forward')} className="touch-key"><ArrowUp size={22} /></button><span />
        <button {...hold('left')} className="touch-key"><ArrowLeft size={22} /></button><button {...hold('back')} className="touch-key"><ArrowDown size={22} /></button><button {...hold('right')} className="touch-key"><ArrowRight size={22} /></button>
      </div>
      <button {...hold('boost')} className="touch-key h-16 w-16 rounded-full border-orange-300/60 text-orange-200"><CircleGauge size={24} /><span className="text-[9px] font-bold tracking-widest">BOOST</span></button>
    </div>
  );
}