import { Aperture } from 'lucide-react';

export function NeonLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3" data-testid="brand-neon-apex">
      <div className="relative grid h-9 w-9 place-items-center border border-cyan-300/60 bg-cyan-300/10 text-cyan-200 shadow-[0_0_24px_rgba(95,235,255,.22)]">
        <Aperture size={20} strokeWidth={1.6} />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-orange-400" />
      </div>
      {!compact && <div className="leading-none"><div className="text-[19px] font-black tracking-[.2em] text-slate-100">NEON</div><div className="text-[11px] font-bold tracking-[.48em] text-cyan-300">APEX</div></div>}
    </div>
  );
}