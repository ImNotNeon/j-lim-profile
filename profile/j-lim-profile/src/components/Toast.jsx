export default function Toast() {
  return (
    <>
      <div id="toast" role="status" aria-live="polite" className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 translate-y-3 transition-all duration-300">
        <div className="px-4 py-2.5 rounded-full bg-slate-900/95 text-white text-xs font-semibold shadow-2xl border border-white/15 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-coral-500"></span>
          <span id="toast-msg">Updated!</span>
        </div>
      </div>
    </>
  );
}
