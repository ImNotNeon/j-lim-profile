export default function Hero() {
  return (
    <>
      <section id="hero" className="min-h-[92vh] sm:min-h-screen pt-28 sm:pt-32 pb-16 px-4 sm:px-8 flex items-center">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white shadow-sm text-[11px] font-mono font-semibold text-slate-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>OPEN FOR INTERNSHIPS &middot; MNL</span>
              <span className="text-slate-300">|</span>
              <span className="text-coral-600 font-bold">DEAN&rsquo;S LISTER</span>
            </div>
            <div className="space-y-3">
              <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-coral-600">{" "}
                Boarding Pass &middot; Seat 01A{" "}
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.03]">{" "}
                Jenrick <span className="font-serif italic font-semibold text-coral-500">Lim</span>
              </h1>
              <p className="font-mono text-xs sm:text-sm font-medium text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>BS Computer Science (ST)</span>
                <span className="text-coral-500">&bull;</span>
                <span>DLSU Manila</span>
                <span className="text-coral-500">&bull;</span>
                <span className="font-bold bg-amber-100/90 text-amber-900 px-2 py-0.5 rounded-md border border-amber-300/70">CGPA 3.60</span>
              </p>
            </div>
            <p className="text-base sm:text-lg text-slate-700 max-w-xl leading-relaxed">{" "}
              3rd year CS student building high-throughput data warehouses, practical zero-cost web systems, AI/ML classifiers, and classic search algorithms—always flying with a black-and-tan dachshund co-pilot.{" "}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-coral-500 text-white text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5">
                <span>View Projects (8)</span>
                <span aria-hidden="true">&darr;</span>
              </a>
              <button type="button" onClick={() => { window.copyEmail(); }} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/90 hover:bg-white border border-slate-900/12 text-slate-900 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5">
                <span>Copy Email</span>
              </button>
            </div>
            {/* Quick Interactive Hints */}
            <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-slate-600">
              <span className="flex items-center gap-1.5"><span className="text-coral-500">✦</span> Drag the open sky to rotate the biplane</span>
              <span className="flex items-center gap-1.5"><span className="text-amber-600">✦</span> Tap <strong>Remote</strong> up top: make the plane follow you, or change your cursor</span>
            </div>
          </div>
          {/* Right Column: Clear Open Sky Stage (no box — just the plane floating!) */}
          <div id="hero-stage" className="hero-stage-zone lg:col-span-6 h-72 sm:h-80 lg:h-[460px] flex items-end justify-end p-2 select-none" aria-label="Drag to rotate the 3D dachshund biplane">
            <button type="button" id="reset-angle-btn" onClick={() => { window.resetCustomRotation(); }} className="hidden px-3 py-1 rounded-full bg-slate-900/85 text-white hover:bg-coral-500 font-mono text-[10px] font-bold shadow-md backdrop-blur-md transition-colors">{" "}
              Reset Angle{" "}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
