import { PROJECTS } from "../data/projects";

export default function Projects() {
  return (
    <>
      <section id="projects" className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Leave generous open right lane on xl screens so the biplane never blocks project cards */}
          <div id="projects-lane" className="space-y-8">
            <div className="fly-in fly-in-left flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white text-[11px] font-mono font-semibold text-slate-700 shadow-sm">
                  <span>STOP 01 &middot; CRUISING ALTITUDE</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-coral-600 font-bold">{PROJECTS.length} BUILDS LOGGED</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">{" "}
                  Selected <span className="font-serif italic font-semibold text-coral-500">Projects</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-700 max-w-xl">{" "}
                  Data engineering, serverless event operations, machine learning, and pure-algorithm systems. Flip through the deck and open any card for build notes &amp; live previews.{" "}
                </p>
              </div>
              <div id="project-filters" className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category"></div>
            </div>
            <div id="active-skill-banner" className="hidden items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-coral-500/10 border border-coral-500/30 text-xs font-medium text-slate-900 shadow-sm">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono font-bold uppercase tracking-wider text-coral-600">Instrument Filter:</span>
                <span id="active-skill-text" className="font-semibold"></span>
              </div>
              <button type="button" onClick={() => { window.clearSkillHighlight(); }} className="px-2.5 py-1 rounded-full bg-white hover:bg-coral-500 hover:text-white font-mono text-[11px] font-bold transition-colors">{" "}
                Clear &times;{" "}
              </button>
            </div>
            <div className="deck-view"><button type="button" onClick={(event) => { window.toggleDeckView(event.currentTarget); }}>▦ See all</button></div>
            <div id="projects-grid" className="deck" tabIndex="0" aria-label="Project card deck. Use left and right arrow keys."></div>
            <div className="deck-nav">
              <button type="button" onClick={() => { window.deckStep(-1); }} aria-label="Previous project">←</button>
              <span id="deck-count" aria-live="polite"></span>
              <button type="button" onClick={() => { window.deckStep(1); }} aria-label="Next project">→</button>
            </div>
            <p className="deck-help">Swipe, scroll on the middle card, or tap a side card. Tap the middle card for details.</p>
          </div>
        </div>
      </section>
    </>
  );
}
