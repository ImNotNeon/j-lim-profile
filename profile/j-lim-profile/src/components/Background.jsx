export default function Background() {
  return (
    <>
      {/* 1. CUSTOM DACHSHUND FACE CURSOR (Inline SVG, tilts & boops!) */}
      <div id="dog-cursor" aria-hidden="true">
        <svg className="cursor-svg" viewBox="0 0 48 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Subtle hover sparkles */}
          <path className="hover-sparkle" d="M8 6L9 8.5L11.5 9.5L9 10.5L8 13L7 10.5L4.5 9.5L7 8.5L8 6Z" fill="#f59e0b" />
          <path className="hover-sparkle" d="M40 5L40.8 7L42.8 7.8L40.8 8.6L40 10.6L39.2 8.6L37.2 7.8L39.2 7L40 5Z" fill="#df4e3c" />
          {/* Floppy Long Black Dachshund Ears */}
          <path className="ear-left" d="M13 14C9.5 14 4.5 19.5 3.8 27.2C3.3 32.2 6.8 34.4 9.8 31.8C12.2 29.8 14 23.2 14.8 17.6L13 14Z" fill="#18181b" stroke="#09090b" strokeWidth="1.2" />
          <path className="ear-right" d="M35 14C38.5 14 43.5 19.5 44.2 27.2C44.7 32.2 41.2 34.4 38.2 31.8C35.8 29.8 34 23.2 33.2 17.6L35 14Z" fill="#18181b" stroke="#09090b" strokeWidth="1.2" />
          {/* Rounded Dachshund Cranium */}
          <ellipse cx="24" cy="19.5" rx="11.5" ry="10.8" fill="#1c1917" stroke="#09090b" strokeWidth="1.2" />
          {/* Subtle Vintage Aviator Goggles Band Hint on Forehead */}
          <path d="M14.2 12.6C18.5 10.4 29.5 10.4 33.8 12.6" stroke="#b46936" strokeWidth="2.1" strokeLinecap="round" opacity="0.85" />
          {/* Classic Tan Dachshund Eyebrow Pips */}
          <ellipse cx="19.2" cy="14.2" rx="2.1" ry="1.35" transform="rotate(-14 19.2 14.2)" fill="#c97b42" />
          <ellipse cx="28.8" cy="14.2" rx="2.1" ry="1.35" transform="rotate(14 28.8 14.2)" fill="#c97b42" />
          {/* Glossy Expressive Eyes + Catchlights */}
          <circle cx="18.8" cy="18.6" r="2.2" fill="#09090b" />
          <circle cx="18.2" cy="17.8" r="0.85" fill="#ffffff" />
          <circle cx="29.2" cy="18.6" r="2.2" fill="#09090b" />
          <circle cx="28.6" cy="17.8" r="0.85" fill="#ffffff" />
          {/* Tan Snout / Muzzle Cheeks */}
          <path d="M14.8 24.5C14.8 20.6 19.1 19.4 24 19.4C28.9 19.4 33.2 20.6 33.2 24.5C33.2 29.2 28.9 32.8 24 32.8C19.1 32.8 14.8 29.2 14.8 24.5Z" fill="#c97b42" stroke="#8c4e24" strokeWidth="0.9" />
          {/* Bridge Fur Stripe */}
          <path d="M21.2 19.4C22.4 21.8 25.6 21.8 26.8 19.4" fill="#1c1917" />
          {/* Happy Little Pink Tongue (pops out on hover/click!) */}
          <path className="dog-tongue" d="M21.5 29.8C21.5 33.4 26.5 33.4 26.5 29.8L21.5 29.8Z" fill="#fb7185" stroke="#be123c" strokeWidth="0.7" />
          {/* Cute Smile */}
          <path d="M20.2 28.5C21.4 30.2 23.2 30.2 24 28.6C24.8 30.2 26.6 30.2 27.8 28.5" stroke="#292524" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
          {/* Shiny Button Nose (Exact Click Hotspot Center at x=24, y=25!) */}
          <ellipse cx="24" cy="25" rx="3.9" ry="2.8" fill="#09090b" />
          <ellipse cx="22.8" cy="24.0" rx="1.25" ry="0.65" fill="#ffffff" opacity="0.65" />
        </svg>
      </div>
      {/* 2. SKY BACKDROP, STARS, CLOUDS (Behind All Content), & 3D CANVAS */}
      <div id="sky-backdrop" aria-hidden="true"></div>
      <div id="starfield" aria-hidden="true"></div>
      <div id="cloud-layer" aria-hidden="true"></div>
      <canvas id="aviator-canvas" aria-hidden="true"></canvas>
      {/* Live Speech Bubble Following the Biplane */}
      <div id="plane-bubble" aria-hidden="true">
        <div className="relative px-3 py-1.5 rounded-2xl bg-white/95 text-slate-900 border border-slate-900/12 shadow-lg font-mono text-[11px] font-bold text-center whitespace-nowrap">
          <span id="plane-bubble-text">Woof! Click me to roll!</span>
          <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-slate-900/10 rotate-45"></span>
        </div>
      </div>
      {/* Margin Dashed SVG Flight Route (Desktop Scroll Progress Visualization) */}
      <div className="hidden xl:block fixed top-0 left-5 h-screen w-14 z-10 pointer-events-none" aria-hidden="true">
        <div className="relative w-full h-full">
          <svg id="flight-route-svg" viewBox="0 0 60 800" preserveAspectRatio="none" className="w-full h-full overflow-visible block">
            <path d="M30,70 C10,190 50,280 28,400 C12,510 50,610 30,730" fill="none" stroke="rgba(15,23,42,0.12)" strokeWidth="2" strokeDasharray="5 7" vectorEffect="non-scaling-stroke" />
            <path id="flight-route-progress" d="M30,70 C10,190 50,280 28,400 C12,510 50,610 30,730" fill="none" stroke="#df4e3c" strokeWidth="2.5" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" />
          </svg>
          {/* True circular HTML waypoint dots aligned programmatically via SVG getPointAtLength() */}
          <div id="route-waypoints" className="absolute inset-0 pointer-events-none">
            <span id="wp-0" className="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-colors duration-200" style={{ left: "50%", top: "8.75%", background: "#df4e3c" }}></span>
            <span id="wp-1" className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-colors duration-200" style={{ left: "49.6%", top: "29.4%", background: "#cbd5e1" }}></span>
            <span id="wp-2" className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-colors duration-200" style={{ left: "46.7%", top: "50%", background: "#cbd5e1" }}></span>
            <span id="wp-3" className="absolute w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-colors duration-200" style={{ left: "50.8%", top: "70.2%", background: "#cbd5e1" }}></span>
            <span id="wp-4" className="absolute w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm transition-colors duration-200" style={{ left: "50%", top: "91.25%", background: "#cbd5e1" }}></span>
          </div>
        </div>
      </div>
      {/* 3. STICKY NAVIGATION HEADER */}
      {/* 5. MAIN CONTENT (Daylight Takeoff -> Cruising -> Golden Hour -> Dusk) */}
      {/* 6. SLEEK PROJECT MODAL (Airplane Dog Banner + Live Demo Viewport) */}
      {/* Toast Notification */}
    </>
  );
}
