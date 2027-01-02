export default function Journey() {
  return (
    <>
      <section id="journey" className="py-16 sm:py-24 px-4 sm:px-8">
        <div id="journey-lane" className="max-w-5xl mx-auto xl:pr-28 space-y-8">
          <div className="fly-in fly-in-left flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white text-[11px] font-mono font-semibold text-slate-700 shadow-sm">
                <span>STOP 03 &middot; FLIGHT LOG</span>
                <span className="text-slate-300">|</span>
                <span className="text-coral-600 font-bold">CV RECORDED</span>
              </div>
              <h2 id="journey-heading" className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 transition-colors">{" "}
                Journey &amp; <span className="font-serif italic font-semibold text-coral-500">Experience</span>
              </h2>
            </div>
            {/* Switchable Tabs: All / Experience / Leadership / Education */}
            <div id="journey-tabs" className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter flight log entries"></div>
          </div>
          <div id="journey-list" className="space-y-5"></div>
        </div>
      </section>
    </>
  );
}
