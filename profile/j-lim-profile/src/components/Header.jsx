export default function Header() {
  return (
    <>
      <header className="fixed top-3 sm:top-4 inset-x-0 z-30 px-3 sm:px-6 pointer-events-none">
        <nav id="top-nav" aria-label="Flight Log Navigation" className="pointer-events-auto max-w-6xl mx-auto rounded-full px-3 sm:px-4 py-2 flex items-center justify-between gap-2 bg-white/80 backdrop-blur-xl border border-white/80 shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-all duration-300">
          <a href="#hero" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-8 h-8 rounded-full bg-coral-500 text-white font-mono font-extrabold text-[11px] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">{" "}
              JL{" "}
            </span>
            <div className="leading-tight">
              <div id="nav-title" className="text-xs font-extrabold tracking-tight text-slate-900 transition-colors">{" "}
                Flight Log <span className="hidden sm:inline font-serif italic font-semibold text-coral-500">&middot; Jenrick Lim</span>
              </div>
              <div id="nav-telemetry" className="text-[10px] font-mono font-medium text-slate-600 transition-colors">{" "}
                ALT 14,000ft &middot; TAKEOFF{" "}
              </div>
            </div>
          </a>
          <div className="hidden md:flex items-center gap-1 text-xs font-semibold">
            <a href="#projects" className="nav-waypoint px-3 py-1.5 rounded-full text-slate-700 hover:bg-slate-900/5 transition-colors">Projects</a>
            <a href="#skills" className="nav-waypoint px-3 py-1.5 rounded-full text-slate-700 hover:bg-slate-900/5 transition-colors">Instruments</a>
            <a href="#journey" className="nav-waypoint px-3 py-1.5 rounded-full text-slate-700 hover:bg-slate-900/5 transition-colors">Flight Log</a>
            <a href="#lounge" className="nav-waypoint px-3 py-1.5 rounded-full text-slate-700 hover:bg-slate-900/5 transition-colors">About</a>
            <a href="#contact" className="nav-waypoint px-3 py-1.5 rounded-full text-slate-700 hover:bg-slate-900/5 transition-colors">Runway</a>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="relative">
              <button id="rc-open" type="button" onClick={() => { window.toggleRC(); }} aria-expanded="false" aria-controls="rc-panel" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-rose-50 text-coral-600 border border-coral-500/40 hover:bg-rose-100">🎮 <span>Remote</span></button>
              <span id="rc-hint">Change plane mode &amp; cursor ✨</span>
            </span>
            <a href="#contact" className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-900 hover:bg-coral-500 text-white transition-colors shadow-sm">{" "}
              Contact{" "}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
