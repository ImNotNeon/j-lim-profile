// =========================================================================
// 2. MINI PREVIEW THUMBNAILS & UTILITY HELPERS
// =========================================================================
function renderMiniPreview(type) {
  if (type === "olap") {
    return `<div class="w-full h-24 rounded-xl bg-slate-900 p-3 flex flex-col justify-between text-white">
      <div class="flex items-center justify-between text-[9px] font-mono text-sky-300"><span>STAR SCHEMA // OLAP</span><span class="text-emerald-400 font-bold">−83.7% LATENCY</span></div>
      <div class="flex items-end gap-1.5 h-10">
        <span class="flex-1 bg-slate-600 rounded-t h-9" title="Before"></span>
        <span class="flex-1 bg-slate-600 rounded-t h-8"></span>
        <span class="flex-1 bg-coral-500 rounded-t h-2.5" title="After"></span>
        <span class="flex-1 bg-emerald-400 rounded-t h-2"></span>
        <span class="text-[9px] font-mono text-slate-300 pl-2 pb-0.5 leading-tight">591,483<br/>rows</span>
      </div></div>`;
  }
  if (type === "pos") {
    return `<div class="w-full h-24 rounded-xl bg-slate-900 p-3 flex flex-col justify-between text-white">
      <div class="flex items-center justify-between text-[9px] font-mono text-slate-400"><span>QUEUE // LIVE</span><span class="text-emerald-400">● 3 PREPARING</span></div>
      <div class="grid grid-cols-3 gap-1.5">
        <div class="rounded-lg bg-white/10 p-1.5 border-l-2 border-sky-400"><div class="text-[10px] font-bold">#104</div><div class="text-[8px] text-slate-300">Ready</div></div>
        <div class="rounded-lg bg-white/10 p-1.5 border-l-2 border-coral-500"><div class="text-[10px] font-bold">#105</div><div class="text-[8px] text-slate-300">Cooking</div></div>
        <div class="rounded-lg bg-white/10 p-1.5 border-l-2 border-amber-400"><div class="text-[10px] font-bold">#106</div><div class="text-[8px] text-slate-300">New</div></div>
      </div></div>`;
  }
  if (type === "seating") {
    return `<div class="w-full h-24 rounded-xl bg-sky-50 border border-sky-200 p-3 flex items-center justify-around">
      <div class="w-11 h-11 rounded-full bg-white border-2 border-sky-400 flex items-center justify-center font-mono text-[9px] font-bold text-sky-900 shadow-sm">T-01</div>
      <div class="w-11 h-11 rounded-full bg-white border-2 border-emerald-400 flex items-center justify-center font-mono text-[9px] font-bold text-emerald-900 shadow-sm">T-02</div>
      <div class="w-11 h-11 rounded-full bg-white border-2 border-coral-500 flex items-center justify-center font-mono text-[9px] font-bold text-coral-600 shadow-sm">T-03</div>
    </div>`;
  }
  if (type === "rsvp") {
    return `<div class="w-full h-24 rounded-xl bg-amber-50 border border-amber-200 p-3 flex flex-col justify-center gap-1.5 font-mono text-[9px] text-slate-800">
      <div class="bg-white rounded-md px-2 py-1 flex justify-between shadow-sm"><span>Guest Lookup</span><span class="text-emerald-600 font-bold">✓ VERIFIED</span></div>
      <div class="bg-white rounded-md px-2 py-1 flex justify-between shadow-sm"><span>Attending</span><span class="font-bold">142 / 160</span></div>
    </div>`;
  }
  if (type === "nlp") {
    return `<div class="w-full h-24 rounded-xl bg-emerald-950 p-3 flex flex-col justify-center gap-1.5 font-mono text-[9px]">
      <div class="flex flex-wrap gap-1">
        <span class="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200">Tara [FIL]</span>
        <span class="px-1.5 py-0.5 rounded bg-sky-400/20 text-sky-200">let's [ENG]</span>
        <span class="px-1.5 py-0.5 rounded bg-emerald-400/20 text-emerald-200">kain [FIL]</span>
      </div>
      <div class="text-[8px] text-emerald-300/70">SCIKIT-LEARN + HYBRID</div>
    </div>`;
  }
  if (type === "rl") {
    return `<div class="w-full h-24 rounded-xl bg-violet-950 p-3 flex items-center justify-center">
      <div class="grid grid-cols-5 gap-1">${Array.from({ length: 15 }).map((_, i) => `<span class="w-4 h-4 rounded ${i === 1 ? "bg-amber-400 text-[9px] flex items-center justify-center" : i === 13 ? "bg-sky-400 text-[9px] flex items-center justify-center" : "bg-white/15"}">${i === 1 ? "🐱" : i === 13 ? "🤖" : ""}</span>`).join("")}</div>
    </div>`;
  }
  if (type === "sokoban") {
    return `<div class="w-full h-24 rounded-xl bg-slate-900 p-3 flex items-center justify-center gap-4">
      <div class="grid grid-cols-4 gap-1 font-mono text-[9px]">
        <span class="w-5 h-5 rounded bg-slate-700"></span><span class="w-5 h-5 rounded bg-amber-400 flex items-center justify-center">📦</span><span class="w-5 h-5 rounded bg-white/10 flex items-center justify-center text-sky-300">→</span><span class="w-5 h-5 rounded bg-emerald-400/30 border border-emerald-400 flex items-center justify-center text-emerald-200">◎</span>
      </div>
      <div class="font-mono text-[9px] text-orange-300 font-bold leading-tight">A*<br/>OPTIMAL</div>
    </div>`;
  }
  return `<div class="w-full h-24 rounded-xl bg-rose-950 p-3 flex items-center justify-center gap-2">
    <div class="grid grid-cols-5 gap-0.5 bg-white/10 p-1 rounded">${Array.from({ length: 25 }).map((_, i) => `<span class="w-3 h-3 rounded-[2px] ${i === 2 ? "bg-coral-400" : i === 22 ? "bg-sky-400" : "bg-white/15"}"></span>`).join("")}</div>
    <div class="flex flex-col gap-1 font-mono text-[8px] text-rose-100">
      <span class="px-1.5 py-0.5 rounded bg-white/10">TIGER</span><span class="px-1.5 py-0.5 rounded bg-white/10">DRAGON</span>
    </div>
  </div>`;
}

function showToast(msg) {
  const t = document.getElementById("toast");
  const m = document.getElementById("toast-msg");
  if (!t || !m) return;
  m.textContent = msg;
  t.classList.remove("opacity-0", "translate-y-3");
  t.classList.add("opacity-100", "translate-y-0");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    t.classList.add("opacity-0", "translate-y-3");
    t.classList.remove("opacity-100", "translate-y-0");
  }, 2400);
}

function copyToClipboard(text, label) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(`Copied ${label}: ${text}`);
  } catch (e) {
    showToast(`${label}: ${text}`);
  }
  document.body.removeChild(ta);
}
function copyEmail() { copyToClipboard(PROFILE.email, "email"); }
function copyPhone() { copyToClipboard(PROFILE.phone, "phone"); }

// Custom Dachshund Face Cursor
function toggleDogCursor(on) {
  dogCursorEnabled = on ?? !dogCursorEnabled;
  document.body.classList.toggle("dog-cursor-on", dogCursorEnabled);
  document.querySelectorAll("[data-dog]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.dog === String(dogCursorEnabled)));
  const cur = document.getElementById("dog-cursor");
  if (cur && !dogCursorEnabled) cur.classList.remove("visible");
  showToast(dogCursorEnabled ? "🐶 Dachshund cursor ON!" : "Standard cursor restored");
}

function initDogCursor() {
  const cur = document.getElementById("dog-cursor");
  if (!cur || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  window.addEventListener("pointermove", (e) => {
    if (!dogCursorEnabled) return;
    cur.classList.add("visible");
    cur.style.transform = `translate3d(${e.clientX - 24}px, ${e.clientY - 25}px, 0)`;

    const overInteractive = Boolean(e.target.closest("a, button, [role='button'], .interactive-card, .tilt-card, input, select"));
    cur.classList.toggle("hovering", overInteractive);
  }, { passive: true });

  window.addEventListener("pointerleave", () => { cur.classList.remove("visible"); });

  window.addEventListener("pointerdown", (e) => {
    if (!dogCursorEnabled) return;
    cur.classList.add("clicking");
    const pop = document.createElement("span");
    pop.className = "boop-pop";
    pop.textContent = Math.random() > 0.35 ? "boop!" : "woof!";
    pop.style.left = `${e.clientX}px`;
    pop.style.top = `${e.clientY - 12}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 620);
  });
  window.addEventListener("pointerup", () => cur.classList.remove("clicking"));
  window.addEventListener("pointercancel", () => cur.classList.remove("clicking"));
}
