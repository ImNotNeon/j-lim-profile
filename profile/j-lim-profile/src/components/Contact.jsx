import { profile } from "../data/profile";

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative pt-16 sm:pt-24 pb-36 sm:pb-40 px-4 sm:px-8 text-white">
        <div className="relative max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Contact Landing Card (plane locks vertically dead-center with this card!) */}
          <div id="contact-card" className="fly-in fly-in-left lg:col-span-7 frosted-twilight rounded-3xl p-7 sm:p-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-[11px] font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span>STOP 05 &middot; FINAL APPROACH &middot; RUNWAY 24</span>
            </div>
            <div className="space-y-2.5">
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">{" "}
                Cleared for <span className="font-serif italic font-semibold text-amber-300">landing.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">{" "}
                Looking for a CS intern who cares about fast engineering, thoughtful polish, and strong team energy? Let&rsquo;s build something memorable together.{" "}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <button type="button" onClick={() => { window.copyEmail(); }} className="text-left px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 transition-colors flex flex-col gap-0.5">
                <span className="text-[10px] text-amber-300 uppercase tracking-wider">Email (Click to Copy)</span>
                <span className="text-white font-semibold truncate">{profile.email}</span>
              </button>
              <button type="button" onClick={() => { window.copyPhone(); }} className="text-left px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 transition-colors flex flex-col gap-0.5">
                <span className="text-[10px] text-amber-300 uppercase tracking-wider">Phone (Click to Copy)</span>
                <span className="text-white font-semibold">{profile.phone}</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm transition-all shadow-lg hover:-translate-y-0.5">{" "}
                LinkedIn &#8599;{" "}
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-all">{" "}
                GitHub &#8599;{" "}
              </a>
              <a href="#hero" className="ml-auto inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors">
                <span>Take Off Again</span><span aria-hidden="true">&uarr;</span>
              </a>
            </div>
          </div>
          {/* Open Landing Zone Beside Contact Card for the Hovering Biplane */}
          <div id="touchdown-zone" className="lg:col-span-5 h-44 sm:h-48 lg:h-64 flex items-end justify-center lg:justify-center pointer-events-none">
          </div>
        </div>
        {/* Chasing Runway Lights */}
        <div className="absolute bottom-0 inset-x-0 pointer-events-none select-none" aria-hidden="true">
          <div className="relative max-w-6xl mx-auto px-4 pt-8 pb-3 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-2.5 px-2 sm:px-8">
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "0s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "0.25s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "0.5s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "0.75s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "1.0s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "1.25s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "1.5s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "1.75s" }}></span>
              <span className="runway-lamp w-2 h-2 rounded-full bg-amber-300" style={{ "--l-delay": "2.0s" }}></span>
            </div>
            <div className="w-full h-7 rounded-t-xl bg-slate-950/90 border-t border-white/15 flex items-center justify-center gap-6 px-6">
              <span className="font-mono text-[9px] text-amber-200/70 hidden sm:inline tracking-widest">24L</span>
              <div className="flex-1 flex items-center justify-center gap-4">
                <span className="w-8 sm:w-12 h-1 rounded-full bg-amber-100/50"></span>
                <span className="w-8 sm:w-12 h-1 rounded-full bg-amber-100/50"></span>
                <span className="w-8 sm:w-12 h-1 rounded-full bg-amber-100/50"></span>
                <span className="w-8 sm:w-12 h-1 rounded-full bg-amber-100/50 hidden sm:inline-block"></span>
                <span className="w-8 sm:w-12 h-1 rounded-full bg-amber-100/50 hidden md:inline-block"></span>
              </div>
              <span className="font-mono text-[9px] text-amber-200/70 hidden sm:inline tracking-widest">MNL</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
