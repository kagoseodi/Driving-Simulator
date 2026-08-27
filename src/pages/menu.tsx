import { ArrowRight, CarFront, Cog, Gamepad2, MapPin, Radio, Trophy } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'wouter';
import { NeonLogo } from '@/components/neon-logo';

export function MenuPage({ credits }: { credits: number }) {
  const [, setLocation] = useLocation();
  const [quit, setQuit] = useState(false);
  if (quit) return <main className="noise grid min-h-[100dvh] place-items-center bg-[#090d20] px-5 text-center text-slate-100"><div className="page-in"><NeonLogo /><div className="mx-auto mt-14 max-w-sm"><div className="mb-3 text-xs font-bold uppercase tracking-[.35em] text-orange-300">Signal parked</div><h1 className="text-6xl font-black uppercase leading-[.82]">Catch you<br /><span className="text-cyan-300">after dark.</span></h1><p className="mt-5 text-slate-400">Your garage and credits are safe in this browser.</p><button onClick={() => setQuit(false)} className="mt-8 border border-cyan-300/40 px-6 py-3 text-xs font-black uppercase tracking-[.2em] text-cyan-200 transition hover:bg-cyan-300 hover:text-[#091020]" data-testid="button-return-from-quit">Return to city</button></div></div></main>;
  return (
    <main className="noise relative min-h-[100dvh] overflow-hidden bg-[#090d20] text-slate-100">
      <div className="pointer-events-none absolute -right-28 top-16 h-[620px] w-[620px] rounded-full border border-cyan-300/10 [transform:perspective(600px)_rotateX(58deg)] sm:-right-16 sm:top-0" />
      <div className="pointer-events-none absolute right-[14%] top-[28%] h-px w-[34vw] bg-cyan-300/20" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[42vh] w-full bg-[linear-gradient(180deg,transparent,rgba(79,73,174,.12))]" />
      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-12 sm:py-8"><NeonLogo /><div className="flex items-center gap-5"><span className="hidden font-mono text-[10px] tracking-[.18em] text-slate-500 sm:block">NIGHT CITY / 23:47</span><div className="border border-amber-300/20 bg-amber-300/5 px-3 py-2 font-mono text-xs text-amber-200" data-testid="text-menu-credits">{credits.toLocaleString()} CR</div></div></header>
      <section className="relative z-10 mx-auto flex min-h-[calc(100dvh-98px)] max-w-[1440px] flex-col justify-center px-5 pb-16 pt-10 sm:px-12 lg:flex-row lg:items-center lg:gap-20 lg:pb-28">
        <div className="page-in max-w-2xl lg:w-[56%]">
          <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[.4em] text-orange-300"><span className="h-px w-10 bg-orange-300" />No rules after midnight</div>
          <h1 className="display-tight text-[clamp(4.8rem,15vw,11.5rem)] font-black uppercase leading-[.78] tracking-[-.055em] text-slate-100">Own<br /><span className="neon-text text-cyan-300">the night.</span></h1>
          <p className="mt-8 max-w-md text-lg leading-snug text-slate-400 sm:text-xl">A five-minute escape through Meridian Loop. Find a line, load the boost, and make the city remember your name.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button onClick={() => setLocation('/drive')} className="group flex items-center gap-5 bg-cyan-300 px-6 py-4 text-sm font-black uppercase tracking-[.2em] text-[#08101c] transition hover:bg-cyan-200 hover:shadow-[0_0_34px_rgba(95,235,255,.24)]" data-testid="button-play"><Gamepad2 size={18} /> Play now <ArrowRight size={17} className="transition group-hover:translate-x-1" /></button>
            <button onClick={() => setLocation('/garage')} className="flex items-center gap-3 border border-white/15 bg-white/[.03] px-6 py-4 text-sm font-bold uppercase tracking-[.2em] text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-200" data-testid="button-garage"><CarFront size={17} /> Garage</button>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 border-y border-white/10 py-4 text-[10px] uppercase tracking-[.18em] text-slate-500"><div className="flex items-center gap-2"><MapPin size={13} className="text-cyan-300" /> Meridian Loop</div><div className="flex items-center gap-2"><Trophy size={13} className="text-orange-300" /> 04 machines</div><div className="flex items-center gap-2"><Radio size={13} className="text-violet-300" /> Live circuit</div></div>
        </div>
        <div className="page-in relative mt-16 h-[300px] lg:mt-0 lg:h-[500px] lg:flex-1" style={{ animationDelay: '.13s' }}>
          <div className="absolute inset-[12%] rotate-[-12deg] border border-cyan-300/20 bg-[linear-gradient(135deg,rgba(72,85,176,.18),rgba(12,17,39,.05))] shadow-[0_0_80px_rgba(55,83,205,.18)]" />
          <div className="absolute inset-[19%] rotate-[-12deg] border border-orange-300/20" />
          <div className="absolute left-[25%] top-[22%] h-24 w-52 rotate-[-12deg] rounded-[45%] border-[18px] border-[#272b4c] shadow-[0_0_0_3px_rgba(94,235,255,.22),0_0_36px_rgba(81,83,210,.3)] sm:h-36 sm:w-72 sm:border-[24px]" />
          <div className="absolute left-[42%] top-[42%] rotate-[-12deg]"><div className="h-20 w-40 rounded-2xl border border-cyan-200/80 bg-gradient-to-r from-cyan-300/40 via-violet-400/70 to-orange-300/50 shadow-[0_0_40px_rgba(95,235,255,.4)] sm:h-28 sm:w-56" /><div className="absolute left-7 top-3 h-4 w-28 rounded-full bg-slate-900/70 sm:w-40" /></div>
          <div className="absolute bottom-0 right-0 flex items-center gap-3 text-right text-[10px] font-bold uppercase tracking-[.23em] text-slate-500"><span className="h-px w-14 bg-orange-300/60" />VANTA R1 / READY</div>
        </div>
      </section>
      <footer className="absolute bottom-5 left-5 right-5 flex justify-between text-[10px] uppercase tracking-[.26em] text-slate-600 sm:left-12 sm:right-12"><span>© 2088 Apex Underground</span><div className="flex gap-4"><button onClick={() => setLocation('/settings')} className="flex items-center gap-2 transition hover:text-cyan-200" data-testid="button-settings"><Cog size={13} /> Settings</button><button onClick={() => setQuit(true)} className="transition hover:text-orange-200" data-testid="button-quit">Quit</button></div></footer>
    </main>
  );
}