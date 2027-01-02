export default function ProjectModal() {
  return (
    <>
      <div id="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" className="fixed inset-0 z-50 hidden items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-md">
        <div className="modal-panel w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#fffdf9] text-slate-900 border border-white shadow-2xl relative">
          {/* Top Sky Banner with Animated Inline SVG Airplane Dog Mascot */}
          <div className="relative overflow-hidden bg-gradient-to-r from-sky-200 via-sky-100 to-amber-100 px-6 sm:px-8 pt-6 pb-5 border-b border-slate-900/8">
            <button type="button" id="close-modal-btn" aria-label="Close project modal" className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/85 hover:bg-slate-900 hover:text-white text-slate-700 font-bold flex items-center justify-center shadow-sm transition-colors">{" "}
              &times;{" "}
            </button>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-8">
              <div id="modal-header-meta" className="space-y-1"></div>
              {/* Clickable Animated Airplane Dog Co-Pilot! */}
              <button type="button" onClick={() => { window.modalDogQuip(); }} title="Click the co-pilot!" className="shrink-0 flex items-center gap-2 group focus:outline-none self-start sm:self-center">
                <span id="modal-dog-bubble" className="px-2.5 py-1 rounded-xl bg-white/95 border border-slate-900/10 font-mono text-[10px] font-bold text-slate-800 shadow-sm opacity-90 group-hover:scale-105 transition-transform">{" "}
                  Nice build! ✈{" "}
                </span>
                <svg className="modal-dog-bob w-24 h-16 drop-shadow-md" viewBox="0 0 120 76" fill="none" aria-hidden="true">
                  {/* Tiny Scarf Trailing */}
                  <path d="M54 27 Q42 24 32 30 Q26 33 20 29" stroke="#df4e3c" strokeWidth="5" strokeLinecap="round" />
                  {/* Lower Wing & Tail Fin */}
                  <path d="M18 39 L24 22 L34 26 L34 40 Z" fill="#df4e3c" />
                  {/* Fuselage */}
                  <path d="M22 38 C32 30 78 29 94 36 C100 39 100 48 93 51 C76 57 34 54 22 44 Z" fill="#f7f1e3" stroke="#d4c8b2" strokeWidth="1.5" />
                  <path d="M78 33 L94 36 C100 39 100 48 93 51 L78 52 Z" fill="#df4e3c" />
                  {/* Upper Wing & Strut */}
                  <rect x="61" y="13" width="4" height="20" fill="#6b3f22" />
                  <rect x="44" y="11" width="42" height="6.5" rx="3.2" fill="#f7f1e3" stroke="#df4e3c" strokeWidth="1.5" />
                  {/* Black & Tan Dachshund Head in Cockpit */}
                  <ellipse cx="56" cy="24" rx="8.5" ry="7.8" fill="#18181b" />
                  <ellipse cx="64.5" cy="26" rx="5.5" ry="3.8" fill="#18181b" />
                  <ellipse cx="64" cy="27.2" rx="3.5" ry="2.2" fill="#c97d42" />
                  <circle cx="69.5" cy="25.2" r="1.8" fill="#09090b" />
                  {/* Floppy Ear */}
                  <path d="M51 23 C45 25 45 34 50 35 C53 35 54 29 53 24 Z" fill="#18181b" />
                  {/* Tiny Goggles */}
                  <circle cx="57" cy="20.5" r="3" fill="#bae6fd" stroke="#d4a34a" strokeWidth="1.3" />
                  {/* Lower Wing Stripe */}
                  <rect x="46" y="46" width="34" height="6" rx="3" fill="#df4e3c" />
                  {/* Wheel */}
                  <circle cx="72" cy="60" r="6" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                  <circle cx="72" cy="60" r="2" fill="#d4a34a" />
                  {/* Spinning Nose Propeller */}
                  <rect x="98" y="41" width="5" height="6" rx="2" fill="#d4a34a" />
                  <ellipse className="modal-prop-spin" cx="104" cy="44" rx="2.6" ry="18" fill="rgba(15,23,42,0.65)" />
                </svg>
              </button>
            </div>
          </div>
          <div id="modal-body" className="p-6 sm:p-8 space-y-5"></div>
        </div>
      </div>
    </>
  );
}
