// =========================================================================
// 3. RENDER FILTERS, PROJECTS, SKILLS, JOURNEY & FLY-IN OBSERVERS
// =========================================================================
function renderFilters() {
  const cats = CATEGORIES;
  const el = document.getElementById("project-filters");
  if (!el) return;
  el.innerHTML = cats.map((cat) => {
    const active = cat === activeCategory;
    const count = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
    return `<button type="button" onclick="setCategory('${cat}')" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${active ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white/85 text-slate-800 border-white hover:bg-white"}">${cat} <span class="font-mono text-[10px] opacity-70 ml-0.5">${count}</span></button>`;
  }).join("");
}
function setCategory(cat) {
  activeCategory = cat;
  renderFilters();
  renderProjects(true);
}

function renderProjects(skipFlyAnim = false) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  const activeSkill = pinnedSkill || hoveredSkill;
  const list = activeCategory === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);
  grid.innerHTML = list.map((p, idx) => {
    const isMatch = activeSkill && p.tags.includes(activeSkill);
    const isDim = activeSkill && !isMatch;
    const dirClass = idx % 3 === 0 ? "fly-in-left" : idx % 3 === 2 ? "fly-in-right" : "fly-in-up";
    const delay = Math.min(idx * 65, 360);
    return `
      <article onclick="openProjectModal('${p.id}')" style="--fly-delay:${delay}ms" class="interactive-card tilt-card cursor-pointer frosted-card rounded-3xl p-5 flex flex-col justify-between gap-4 ${isMatch ? "skill-match" : ""} ${isDim ? "skill-dim" : ""}">
        <div class="space-y-3">
          ${renderMiniPreview(p.mockUI)}
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="text-[10px] font-mono font-semibold uppercase tracking-wide text-slate-500">${p.category} &middot; ${p.date}</div>
              <h3 class="text-lg font-extrabold text-slate-900 mt-0.5">${p.title}</h3>
            </div>
            <span class="shrink-0 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${p.status === "Flagship" ? "bg-coral-500 text-white" : p.hasLivePreview ? "bg-emerald-100 text-emerald-800 border border-emerald-300/70" : "bg-slate-100 text-slate-700"}">${p.hasLivePreview ? "● LIVE" : p.status}</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">${p.summary}</p>
        </div>
        <div class="space-y-2.5 pt-3 border-t border-slate-900/8">
          <div class="flex flex-wrap gap-1.5">
            ${p.tags.map((tag) => `<span class="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold ${activeSkill === tag ? "bg-coral-500 text-white" : "bg-slate-100 text-slate-700"}">${tag}</span>`).join("")}
          </div>
          <div class="text-coral-600 text-[11px] font-bold flex items-center justify-between">
            <span>${p.hasLivePreview ? "Open live preview & notes" : "Inspect build notes"}</span>
            <span>&rarr;</span>
          </div>
        </div>
      </article>`;
  }).join("");
  const first = activeSkill ? list.findIndex((p) => p.tags.includes(activeSkill)) : -1;
  if (first >= 0) deckIndex = first;
  else if (deckCategory !== activeCategory) deckIndex = 0;
  deckCategory = activeCategory;
  sizeDeck();
  initFlyInObserver();
}



function bindTiltCards() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointerenter", () => {
      window.planeWingDip = 0.8;
      window.planeBoostRequest = 0.4;
    });
    card.addEventListener("pointermove", (e) => {
      if (window.innerWidth < 768) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

function renderSkills() {
  const container = document.getElementById("skills-bento");
  if (!container) return;
  container.innerHTML = SKILL_GROUPS.map((grp, idx) => `
    <div style="--fly-delay:${idx * 75}ms" class="fly-in fly-in-up frosted-card rounded-3xl p-5 space-y-3.5">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-extrabold text-slate-900">${grp.name}</h3>
        <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900/6 text-coral-600">${grp.badge}</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${grp.skills.map((sk) => {
          const count = PROJECTS.filter((p) => p.tags.includes(sk)).length;
          const sel = pinnedSkill === sk;
          return `<button type="button" onpointerenter="hoverSkill('${sk}')" onpointerleave="hoverSkill(null)" onclick="togglePinSkill('${sk}')" class="interactive-card px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 ${sel ? "bg-coral-500 text-white border-coral-600 shadow-sm" : "bg-white/90 text-slate-800 border-slate-900/10 hover:border-coral-400"}"><span>${sk}</span>${count > 0 ? `<span class="font-mono text-[9px] px-1.5 py-0.5 rounded-full ${sel ? "bg-white/25 text-white" : "bg-slate-900/8 text-slate-600"}">${count}</span>` : ""}</button>`;
        }).join("")}
      </div>
    </div>`).join("");
  initFlyInObserver();
}

function updateSkillReadout() {
  const sk = pinnedSkill || hoveredSkill;
  const readout = document.getElementById("skill-readout");
  const jumpBtn = document.getElementById("jump-to-highlighted");
  const banner = document.getElementById("active-skill-banner");
  const bannerText = document.getElementById("active-skill-text");
  if (!readout || !jumpBtn || !banner || !bannerText) return;
  if (!sk) {
    readout.innerHTML = "Hover or tap any skill pill to cross-reference projects &rarr;";
    jumpBtn.classList.add("hidden");
    banner.classList.add("hidden"); banner.classList.remove("flex");
    return;
  }
  const matched = PROJECTS.filter((p) => p.tags.includes(sk));
  if (matched.length > 0) {
    const names = matched.map((m) => m.title).join(", ");
    readout.innerHTML = `<span class="text-coral-600 font-mono">${sk}</span> &rarr; ${names}`;
    jumpBtn.classList.remove("hidden");
    bannerText.textContent = `${sk} highlights ${matched.length} project(s): ${names}`;
    banner.classList.remove("hidden"); banner.classList.add("flex");
  } else {
    readout.innerHTML = `<span class="text-coral-600 font-mono">${sk}</span> &rarr; Core fluency`;
    jumpBtn.classList.add("hidden");
    banner.classList.add("hidden"); banner.classList.remove("flex");
  }
}
function hoverSkill(sk) { hoveredSkill = sk; if (!pinnedSkill) { updateSkillReadout(); renderProjects(true); } }
function togglePinSkill(sk) { pinnedSkill = pinnedSkill === sk ? null : sk; if (pinnedSkill) activeCategory = "All"; renderFilters(); renderSkills(); updateSkillReadout(); renderProjects(true); }
function clearSkillHighlight() { pinnedSkill = null; hoveredSkill = null; renderSkills(); updateSkillReadout(); renderProjects(true); }

function renderJourneyTabs() {
  const tabs = ["All", "Education", "Experience", "Leadership"];
  const el = document.getElementById("journey-tabs");
  if (!el) return;
  el.innerHTML = tabs.map((t) => {
    const active = t === activeJourneyTab;
    return `<button type="button" onclick="setJourneyTab('${t}')" class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${active ? "bg-slate-900 text-white border-slate-900 shadow-sm" : "bg-white/80 text-slate-800 border-white hover:bg-white"}">${t}</button>`;
  }).join("");
}
function setJourneyTab(tab) {
  activeJourneyTab = tab;
  renderJourneyTabs();
  renderJourneyList(true);
}

function renderJourneyList(skipAnim = false) {
  const el = document.getElementById("journey-list");
  if (!el) return;
  const items = activeJourneyTab === "All" ? JOURNEY_ITEMS : JOURNEY_ITEMS.filter((j) => j.tab === activeJourneyTab);
  el.innerHTML = items.map((j) => `
    <article class="stamp-reveal ${skipAnim ? "stamped" : ""} boarding-pass frosted-card rounded-3xl grid grid-cols-1 md:grid-cols-12">
      <div class="md:col-span-8 p-6 sm:p-7 space-y-3">
        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold text-slate-500">
          <span class="px-2 py-0.5 rounded ${j.badgeClass}">${j.leg}</span>
          <span>${j.route}</span><span>&middot;</span><span>${j.date}</span>
        </div>
        <div>
          <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900">${j.title}</h3>
          <p class="text-xs font-mono font-semibold text-coral-600 mt-0.5">${j.subtitle}</p>
        </div>
        <p class="text-sm text-slate-700 leading-relaxed">${j.desc}</p>
        <div class="flex flex-wrap gap-2 pt-1">
          ${j.chips.map((c) => `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold">${c}</span>`).join("")}
        </div>
      </div>
      <div class="perf-divider md:col-span-4 p-6 flex flex-col justify-between bg-slate-50/70">
        <div class="flex items-center justify-between font-mono text-[10px] text-slate-500">
          <span>${j.tab.toUpperCase()}</span>
          <span class="stamp-badge px-2.5 py-0.5 rounded-md border-2 ${j.stampColor} font-bold tracking-wider text-[10px]">${j.stamp}</span>
        </div>
        <div class="my-4">
          <div class="text-3xl font-extrabold font-mono text-slate-900">${j.bigStat}</div>
          <div class="text-[11px] font-mono text-slate-500">${j.statLabel}</div>
        </div>
        <svg class="w-full h-7 opacity-35" viewBox="0 0 180 28" aria-hidden="true">
          <rect x="0" y="0" width="4" height="28" fill="#0f172a"/><rect x="7" y="0" width="2" height="28" fill="#0f172a"/>
          <rect x="13" y="0" width="6" height="28" fill="#0f172a"/><rect x="23" y="0" width="2" height="28" fill="#0f172a"/>
          <rect x="29" y="0" width="3" height="28" fill="#0f172a"/><rect x="37" y="0" width="7" height="28" fill="#0f172a"/>
          <rect x="49" y="0" width="2" height="28" fill="#0f172a"/><rect x="55" y="0" width="5" height="28" fill="#0f172a"/>
          <rect x="64" y="0" width="3" height="28" fill="#0f172a"/><rect x="71" y="0" width="6" height="28" fill="#0f172a"/>
          <rect x="82" y="0" width="2" height="28" fill="#0f172a"/><rect x="89" y="0" width="4" height="28" fill="#0f172a"/>
          <rect x="98" y="0" width="7" height="28" fill="#0f172a"/><rect x="110" y="0" width="2" height="28" fill="#0f172a"/>
          <rect x="117" y="0" width="5" height="28" fill="#0f172a"/><rect x="126" y="0" width="3" height="28" fill="#0f172a"/>
          <rect x="134" y="0" width="6" height="28" fill="#0f172a"/><rect x="145" y="0" width="2" height="28" fill="#0f172a"/>
          <rect x="152" y="0" width="4" height="28" fill="#0f172a"/><rect x="160" y="0" width="7" height="28" fill="#0f172a"/>
        </svg>
      </div>
    </article>`).join("");
  initStampObserver();
}

let flyObserver = null;
function initFlyInObserver() {
  const items = document.querySelectorAll(".fly-in:not(.flown-in)");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("flown-in"));
    return;
  }
  if (!flyObserver) {
    flyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("flown-in");
          flyObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -28px 0px" });
  }
  items.forEach((el) => flyObserver.observe(el));
}

let stampObserver = null;
function initStampObserver() {
  const cards = document.querySelectorAll(".stamp-reveal:not(.stamped)");
  if (!cards.length) return;
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("stamped"));
    return;
  }
  if (!stampObserver) {
    stampObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("stamped");
          stampObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
  }
  cards.forEach((c) => stampObserver.observe(c));
}
