import { profile } from "../data/profile";

export default function About() {
  return (
    <>
      <section id="lounge" className="py-14 sm:py-20 px-4 sm:px-8">
        <div id="lounge-lane" className="max-w-5xl mx-auto xl:pr-28 space-y-6">
          <div className="fly-in fly-in-left flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-white text-[11px] font-mono font-semibold text-slate-700 shadow-sm mb-2">
                <span>STOP 04 &middot; CO-PILOT&rsquo;S LOUNGE</span>
                <span className="text-slate-300">|</span>
                <span className="text-coral-600 font-bold">MEET THE PILOT</span>
              </div>
              <h2 id="lounge-heading" className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 transition-colors">{" "}
                Beyond <span className="font-serif italic font-semibold text-coral-500">Student Life</span>
              </h2>
            </div>
            <span id="lounge-caption" className="font-mono text-[11px] text-slate-600 transition-colors">Tilt the cabin window or pull the shade!</span>
          </div>
          {/* About Me Editorial Card with Interactive 3D Low-Poly Airplane Cabin Window */}
          <div className="fly-in fly-in-up frosted-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
            {/* Left: Classic Smooth Airplane Passenger Window Portrait Slot */}
            <div className="md:col-span-5 flex flex-col items-center gap-3">
              <div className="poly-window-scene w-full max-w-[245px]">
                <div id="poly-window-3d" className="poly-window-3d">
                  <div className="poly-window-frame-outer">
                    {/* Low-Poly Faceted Cabin Bulkhead Panel Triangles */}
                    <svg className="absolute inset-0 w-full h-full rounded-[30px] pointer-events-none" viewBox="0 0 240 300" preserveAspectRatio="none" aria-hidden="true">
                      <polygon points="0,0 130,0 0,115" fill="#fdfaf3" opacity="0.9" />
                      <polygon points="130,0 240,0 240,130" fill="#e5d9c3" opacity="0.65" />
                      <polygon points="0,115 45,175 0,300" fill="#ded1ba" opacity="0.72" />
                      <polygon points="240,130 198,210 240,300" fill="#cfc1a8" opacity="0.75" />
                      <polygon points="0,300 120,255 240,300" fill="#c7b79c" opacity="0.55" />
                      {/* Cabin Wall Low-Poly Rivets */}
                      <circle cx="16" cy="16" r="3" fill="#c0b199" stroke="#f8f3e8" strokeWidth="1" />
                      <circle cx="224" cy="16" r="3" fill="#b4a48b" stroke="#f8f3e8" strokeWidth="1" />
                      <circle cx="16" cy="284" r="3" fill="#b4a48b" stroke="#f8f3e8" strokeWidth="1" />
                      <circle cx="224" cy="284" r="3" fill="#a8987e" stroke="#f8f3e8" strokeWidth="1" />
                    </svg>
                    {/* Beveled Inner Oval Frame */}
                    <div className="poly-window-bezel">
                      <div className="poly-window-gasket">
                        {/* Low-Poly Sky, Clouds & Tiny Wingtip Glimpse behind Photo */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                          <polygon points="0,0 200,0 200,95 0,120" fill="#38bdf8" />
                          <polygon points="0,120 200,95 200,190 0,175" fill="#7dd3fc" />
                          <polygon points="0,175 200,190 200,250 0,250" fill="#e0f2fe" />
                          {/* Drifting Faceted Low-Poly Clouds */}
                          <g className="win-cloud-drift" opacity="0.9">
                            <polygon points="18,162 46,144 82,150 96,168 24,174" fill="#ffffff" />
                            <polygon points="46,144 82,150 64,162" fill="#e0f2fe" />
                            <polygon points="118,52 146,38 176,46 184,60 112,62" fill="#ffffff" />
                          </g>
                          {/* Tiny Low-Poly Biplane Wing Tip */}
                          <polygon points="122,226 200,206 200,232 132,238" fill="#f7f1e3" stroke="#d4c8b2" strokeWidth="1" />
                          <polygon points="122,226 142,221 148,236 132,238" fill="#df4e3c" />
                        </svg>
                        {/* Default Low-Poly Pilot Placeholder (swapped out automatically when photo is set!) */}
                        <div id="pilot-photo-placeholder" className="absolute inset-0 z-[5] flex flex-col items-center justify-end pb-9 px-3 text-center">
                          <svg className="w-32 h-32 drop-shadow-md" viewBox="0 0 140 140" fill="none" aria-hidden="true">
                            <polygon points="20,140 42,102 70,114 70,140" fill="#1e293b" />
                            <polygon points="120,140 98,102 70,114 70,140" fill="#0f172a" />
                            <polygon points="48,102 70,114 92,102 82,140 58,140" fill="#df4e3c" />
                            <polygon points="52,98 88,98 80,112 60,112" fill="#f59e0b" />
                            <polygon points="70,32 95,48 92,84 70,98" fill="#f2cba5" />
                            <polygon points="70,32 45,48 48,84 70,98" fill="#e6b88e" />
                            <polygon points="44,50 56,28 84,28 96,50 86,42 54,42" fill="#18181b" />
                            <polygon points="47,44 93,44 90,52 50,52" fill="#5c341d" />
                            <circle cx="58" cy="48" r="7.5" fill="#bae6fd" stroke="#d4a34a" strokeWidth="2.2" />
                            <circle cx="82" cy="48" r="7.5" fill="#bae6fd" stroke="#d4a34a" strokeWidth="2.2" />
                            <circle cx="59" cy="67" r="2.2" fill="#0f172a" />
                            <circle cx="81" cy="67" r="2.2" fill="#0f172a" />
                            <path d="M62 79 Q70 85 78 79" stroke="#7c2d12" strokeWidth="2.2" strokeLinecap="round" />
                          </svg>
                        </div>
                        {/* Real Portrait Photo Element (set PILOT_PHOTO_URL in JS or upload live!) */}
                        <img id="pilot-photo-img" src="" alt="Portrait of Jenrick Lim" className="hidden absolute inset-0 w-full h-full object-cover object-center z-[6]" />
                        {/* Frosted Glass Reflection & Seat Tag */}
                        <div className="poly-window-glare"></div>
                        <div className="absolute bottom-2 inset-x-0 z-[13] flex justify-center pointer-events-none">
                          <span className="px-2 py-0.5 rounded-full bg-slate-950/55 backdrop-blur-sm font-mono text-[8px] font-bold tracking-[0.16em] text-white/95">{" "}
                            SEAT 01A &middot; MNL{" "}
                          </span>
                        </div>
                        {/* Clickable Pull-Down Ribbed Airplane Window Shade */}
                        <div id="poly-window-shade" className="poly-window-shade" role="button" tabIndex="0" aria-label="Pull airplane window shade up or down" title="Click to pull the window shade!" onClick={() => { window.toggleWindowShade(); }} onKeyDown={(event) => { if(event.key==='Enter'||event.key===' '){event.preventDefault();window.toggleWindowShade();}; }}>
                          <span className="mb-auto mt-16 px-2.5 py-1 rounded-md border border-dashed border-amber-700/40 font-mono text-[9px] font-bold uppercase tracking-widest text-amber-900/60 rotate-[-6deg]">{" "}
                            14,000 FT{" "}
                          </span>
                          <span className="w-12 h-2 rounded-full bg-amber-900/30 shadow-inner"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Compact Live Photo Upload / Shade Controls */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button type="button" id="window-shade-btn" onClick={() => { window.toggleWindowShade(); }} className="px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300/70 text-amber-900 font-mono text-[10px] font-bold transition-colors">{" "}
                  Shade: Open{" "}
                </button>
              </div>
            </div>
            {/* Right: Pilot Bio & Interests */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-2.5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-coral-600">About Me &middot; Pilot Bio</div>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">{" "}
                  {profile.bio[0]}</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{" "}
                  {profile.bio[1]}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">{" "}
                {profile.hobbies.map((h) => (
                  <span key={h.label} className={`px-2.5 py-1 rounded-full ${h.style}`}>{h.label}</span>
                ))}{" "}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
