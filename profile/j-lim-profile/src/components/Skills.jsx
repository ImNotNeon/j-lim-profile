export default function Skills() {
  return (
    <>
      <section id="skills" className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Leave generous open left lane so the plane flies smoothly beside Skills */}
          <div id="skills-lane" className="xl:pl-44 space-y-8">
            <div className="fly-in fly-in-right space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white text-[11px] font-mono font-semibold text-slate-700 shadow-sm">
                <span>STOP 02 &middot; COCKPIT INSTRUMENTS</span>
                <span className="text-slate-300">|</span>
                <span className="text-coral-600 font-bold">INTERACTIVE STACK</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">{" "}
                Skills &amp; <span className="font-serif italic font-semibold text-coral-500">Tech Stack</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-700 max-w-2xl">{" "}
                Hover or tap any skill pill to cross-highlight every project that runs on it.{" "}
              </p>
            </div>
            <div className="fly-in fly-in-up frosted-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">{" "}
                  NAV{" "}
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">Live Stack Telemetry</div>
                  <div id="skill-readout" className="text-sm font-bold text-slate-900">{" "}
                    Hover or tap any skill pill to cross-reference projects &rarr;{" "}
                  </div>
                </div>
              </div>
              <a id="jump-to-highlighted" href="#projects" className="hidden shrink-0 px-3.5 py-2 rounded-full bg-coral-500 hover:bg-coral-600 text-white text-xs font-bold transition-colors shadow-sm">{" "}
                Inspect in Projects &uarr;{" "}
              </a>
            </div>
            <div id="skills-bento" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"></div>
          </div>
        </div>
      </section>
    </>
  );
}
