import type { ReactNode } from 'react';
import { ArrowLeft, Coins } from 'lucide-react';
import { useLocation } from 'wouter';
import { NeonLogo } from './neon-logo';

export function MenuShell({ credits, children, title, back = true }: { credits: number; children: ReactNode; title?: string; back?: boolean }) {
  const [, setLocation] = useLocation();
  return (
    <main className="noise min-h-[100dvh] overflow-hidden bg-[#090d20] text-slate-100">
      <header className="relative z-10 flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-10">
        <NeonLogo />
        <div className="flex items-center gap-4">
          {title && <span className="hidden text-xs font-bold uppercase tracking-[.32em] text-slate-500 sm:block">{title}</span>}
          <div className="flex items-center gap-2 border border-amber-300/20 bg-amber-300/5 px-3 py-2 font-mono text-xs text-amber-200" data-testid="text-credits">
            <Coins size={14} /> {credits.toLocaleString()} CR
          </div>
          {back && <button onClick={() => setLocation('/')} className="grid h-9 w-9 place-items-center border border-white/10 text-slate-400 transition hover:border-cyan-300/50 hover:text-cyan-200" data-testid="button-back-menu" aria-label="Back to menu"><ArrowLeft size={17} /></button>}
        </div>
      </header>
      {children}
    </main>
  );
}