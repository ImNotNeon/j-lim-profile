// =========================================================================
// 4. SLEEK PROJECT MODAL + EMBEDDED LIVE DEMO SIMULATOR / IFRAME
// =========================================================================
const modal = document.getElementById("project-modal");
const modalQuips = ["Nice build! ✈", "Woof! Clean code!", "Ship it! 🐾", "Zero bloat!", "Approved! ★"];

window.modalDogQuip = () => {
  const el = document.getElementById("modal-dog-bubble");
  if (el) el.textContent = modalQuips[Math.floor(Math.random() * modalQuips.length)];
  window.planeWingDip = 0.9;
};

window.setModalViewport = (mode) => {
  modalViewportMode = mode;
  const frame = document.getElementById("live-demo-frame");
  const bd = document.getElementById("vp-desktop");
  const bm = document.getElementById("vp-mobile");
  if (frame) {
    frame.style.maxWidth = mode === "mobile" ? "340px" : "100%";
  }
  if (bd && bm) {
    bd.className = mode === "desktop" ? "px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold" : "px-2 py-0.5 rounded-md text-slate-600 hover:bg-slate-200 font-mono text-[10px]";
    bm.className = mode === "mobile" ? "px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold" : "px-2 py-0.5 rounded-md text-slate-600 hover:bg-slate-200 font-mono text-[10px]";
  }
};

window.reloadModalDemo = () => {
  const iframe = document.getElementById("modal-live-iframe");
  if (iframe && iframe.src) iframe.src = iframe.src;
  showToast("Live preview reloaded");
};

window.filterSeatingDemo = (query) => {
  const list = document.getElementById("seating-demo-rows");
  if (!list) return;
  const q = (query || "").toLowerCase();
  list.innerHTML = seatingDemoGuests
    .filter((g) => g.name.toLowerCase().includes(q) || g.table.toLowerCase().includes(q))
    .map((g, i) => `
      <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white border border-slate-200/80 text-xs">
        <div>
          <div class="font-bold text-slate-900">${g.name}</div>
          <div class="text-[10px] font-mono text-slate-500">${g.table} &middot; ${g.seats} seat(s)</div>
        </div>
        <button type="button" onclick="window.toggleGuestCheckIn('${g.name}')" class="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold transition-colors ${g.checkedIn ? "bg-emerald-100 text-emerald-800 border border-emerald-300" : "bg-slate-900 text-white hover:bg-coral-500"}">
          ${g.checkedIn ? "✓ Checked In" : "Check In"}
        </button>
      </div>
    `).join("");
};

window.toggleGuestCheckIn = (name) => {
  const g = seatingDemoGuests.find((x) => x.name === name);
  if (g) g.checkedIn = !g.checkedIn;
  const inp = document.getElementById("seating-demo-search");
  window.filterSeatingDemo(inp ? inp.value : "");
};

window.submitRsvpDemo = (e) => {
  e.preventDefault();
  const inp = document.getElementById("rsvp-demo-name");
  const name = inp && inp.value.trim() ? inp.value.trim() : "Guest";
  rsvpDemoCount++;
  const out = document.getElementById("rsvp-demo-status");
  if (out) out.textContent = `✓ Confirmed ${name}! Headcount: ${rsvpDemoCount} / 160`;
  if (inp) inp.value = "";
  showToast(`RSVP logged for ${name} (interactive preview)`);
};

function buildLivePreviewMarkup(p) {
  if (!p.hasLivePreview) return renderMiniPreview(p.mockUI);
  const urlText = p.demoUrl || `preview.jenricklim.dev/${p.id}`;
  let innerBody = "";
  if (p.demoUrl) {
    innerBody = `<iframe id="modal-live-iframe" src="${p.demoUrl}" class="w-full h-72 border-0 bg-white" loading="lazy" title="${p.title} Live Demo"></iframe>`;
  } else if (p.previewKind === "seating") {
    innerBody = `
      <div class="p-4 bg-sky-50/70 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[10px] font-bold text-sky-900">INTERACTIVE PREVIEW &middot; LIVE CHECK-IN</span>
          <span class="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Synced Demo</span>
        </div>
        <input id="seating-demo-search" type="text" placeholder="Search guest or table (e.g. T-01)..." oninput="window.filterSeatingDemo(this.value)" class="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-coral-500" />
        <div id="seating-demo-rows" class="space-y-2 max-h-44 overflow-y-auto pr-1"></div>
      </div>`;
  } else if (p.previewKind === "rsvp") {
    innerBody = `
      <div class="p-4 bg-amber-50/70 space-y-3">
        <div class="flex items-center justify-between">
          <span class="font-mono text-[10px] font-bold text-amber-900">INTERACTIVE PREVIEW &middot; WEDDING RSVP</span>
          <span id="rsvp-demo-status" class="text-[10px] font-mono font-bold text-emerald-700">Attending: ${rsvpDemoCount} / 160</span>
        </div>
        <form onsubmit="window.submitRsvpDemo(event)" class="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input id="rsvp-demo-name" type="text" required placeholder="Full Name" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-coral-500" />
          <select class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-coral-500">
            <option>No Dietary Restrictions</option>
            <option>Vegetarian</option>
            <option>Halal</option>
            <option>Allergy Note</option>
          </select>
          <button type="submit" class="px-3 py-2 rounded-xl bg-slate-900 hover:bg-coral-500 text-white font-mono text-xs font-bold transition-colors">Confirm RSVP</button>
        </form>
        <p class="text-[10px] text-slate-500 font-mono">Try confirming a guest above — in production, this writes straight to Google Sheets via Apps Script.</p>
      </div>`;
  }

  return `
    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
        <span class="font-bold uppercase tracking-wider text-emerald-700">● Live Demo Viewport</span>
        <div class="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg">
          <button id="vp-desktop" type="button" onclick="window.setModalViewport('desktop')" class="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[10px] font-bold">Desktop</button>
          <button id="vp-mobile" type="button" onclick="window.setModalViewport('mobile')" class="px-2 py-0.5 rounded-md text-slate-600 hover:bg-slate-200 font-mono text-[10px]">Mobile</button>
          ${p.demoUrl ? `<button type="button" onclick="window.reloadModalDemo()" class="px-2 py-0.5 rounded-md text-slate-600 hover:bg-slate-200 font-mono text-[10px]" title="Reload">↻</button>` : ""}
          ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer" class="px-2 py-0.5 rounded-md text-coral-600 hover:bg-slate-200 font-mono text-[10px] font-bold">↗</a>` : ""}
        </div>
      </div>
      <div id="live-demo-frame" class="mx-auto w-full rounded-2xl border border-slate-300/80 overflow-hidden shadow-inner transition-all duration-300 bg-white">
        <div class="px-3 py-1.5 bg-slate-100 border-b border-slate-200 flex items-center gap-2">
          <span class="flex gap-1"><span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span></span>
          <span class="ml-2 flex-1 truncate font-mono text-[10px] bg-white px-2.5 py-0.5 rounded-md border border-slate-200 text-slate-500">${urlText}</span>
        </div>
        ${innerBody}
      </div>
    </div>`;
}

function openProjectModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  activeModalProject = p;
  modalViewportMode = "desktop";

  document.getElementById("modal-header-meta").innerHTML = `
    <div class="font-mono text-[10px] font-bold uppercase tracking-widest text-coral-600">${p.category} &middot; ${p.date}</div>
    <h3 id="modal-title" class="text-2xl sm:text-3xl font-extrabold text-slate-900">${p.title}</h3>
    <div class="font-mono text-[11px] font-semibold text-slate-600">${p.stats}</div>
  `;

  document.getElementById("modal-body").innerHTML = `
    ${buildLivePreviewMarkup(p)}
    <p class="text-sm text-slate-700 leading-relaxed">${p.impact}</p>
    <ul class="space-y-2 text-xs sm:text-sm text-slate-700">
      ${p.points.map((pt) => `<li class="flex items-start gap-2"><span class="text-coral-500 font-bold">✦</span><span>${pt}</span></li>`).join("")}
    </ul>
    <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-900/10">
      <div class="flex flex-wrap gap-1.5">
        ${p.tags.map((t) => `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-mono font-semibold">${t}</span>`).join("")}
      </div>
      <div class="flex items-center gap-2">
        <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full bg-slate-900 hover:bg-coral-500 text-white text-xs font-bold transition-colors">GitHub &#8599;</a>
      </div>
    </div>
  `;

  if (p.previewKind === "seating" && !p.demoUrl) {
    window.filterSeatingDemo("");
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}
document.getElementById("close-modal-btn").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
  if (e.target.closest("input, textarea, select")) return;
  const k = e.key.toLowerCase();
  if (k === "r") window.triggerBarrelRoll();
  else if (k === "l") window.triggerLoopDeLoop();
  else if (k === "a") window.triggerAirdrop();
  else if (k === "s") window.triggerSkywrite();
});
