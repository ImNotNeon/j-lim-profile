// =========================================================================
// 5. SKY, CLOUDS (Behind Everything), STARS & PROGRESS ROUTE WAYPOINTS
// =========================================================================
const SKY_STOPS = [
  { p: 0.00, t: [167, 213, 247], m: [220, 239, 251], b: [252, 253, 255] },
  { p: 0.28, t: [110, 184, 236], m: [166, 216, 248], b: [232, 245, 253] },
  { p: 0.56, t: [120, 152, 198], m: [236, 192, 152], b: [252, 228, 190] },
  { p: 0.78, t: [56, 72, 118],   m: [148, 110, 128], b: [220, 168, 138] },
  { p: 1.00, t: [11, 20, 42],    m: [22, 38, 76],    b: [38, 58, 106] }
];
function lerpRGB(a, b, t) {
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)}, ${Math.round(a[1] + (b[1] - a[1]) * t)}, ${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}

let scrollProg = 0, scrollVel = 0, prevScrollY = window.scrollY;
let lastBannerKey = "";

function updateSkyAndRoute() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollProg = Math.max(0, Math.min(1, window.scrollY / maxScroll));

  let i = 0;
  while (i < SKY_STOPS.length - 2 && scrollProg > SKY_STOPS[i + 1].p) i++;
  const s0 = SKY_STOPS[i], s1 = SKY_STOPS[i + 1];
  const f = Math.max(0, Math.min(1, (scrollProg - s0.p) / (s1.p - s0.p)));
  document.getElementById("sky-backdrop").style.background =
    `linear-gradient(180deg, ${lerpRGB(s0.t, s1.t, f)} 0%, ${lerpRGB(s0.m, s1.m, f)} 55%, ${lerpRGB(s0.b, s1.b, f)} 100%)`;

  // Cloud tint adapts gently from bright daylight white -> warm dusk -> soft twilight slate
  const cloudLayer = document.getElementById("cloud-layer");
  if (cloudLayer) {
    if (scrollProg < 0.45) {
      cloudLayer.style.setProperty("--cloud-fill", "rgba(255,255,255,0.86)");
      cloudLayer.style.opacity = "1";
    } else if (scrollProg < 0.78) {
      cloudLayer.style.setProperty("--cloud-fill", "rgba(255,232,208,0.68)");
      cloudLayer.style.opacity = "1";
    } else {
      cloudLayer.style.setProperty("--cloud-fill", "rgba(148,163,196,0.28)");
      cloudLayer.style.opacity = "1";
    }
  }

  document.getElementById("starfield").style.opacity = String(Math.max(0, Math.min(1, (scrollProg - 0.58) / 0.30)));

  // Switch section headings cleanly to crisp white as sky turns twilight
  const darkSky = scrollProg > 0.72;
  const jHead = document.getElementById("journey-heading");
  const lHead = document.getElementById("lounge-heading");
  const lCap = document.getElementById("lounge-caption");
  if (jHead) jHead.classList.toggle("text-white", darkSky);
  if (lHead) lHead.classList.toggle("text-white", darkSky);
  if (lCap) lCap.className = `font-mono text-[11px] transition-colors ${darkSky ? "text-slate-300" : "text-slate-600"}`;

  const alt = Math.max(0, Math.round((1 - scrollProg) * 14000 / 100) * 100);
  const navTel = document.getElementById("nav-telemetry");
  if (navTel) {
    if (flightMode === "roam") {
      navTel.textContent = "FREE ROAM · AUTOPILOT OFF";
    } else if (flightMode === "follow") {
      navTel.textContent = "FOLLOWING CURSOR · MANUAL";
    } else {
      navTel.textContent = alt === 0 ? "ALT 0ft · RUNWAY 24" : `ALT ${alt.toLocaleString()}ft · ${scrollProg < 0.14 ? "TAKEOFF" : scrollProg < 0.72 ? "CRUISING" : "APPROACH"}`;
    }
  }

  const route = document.getElementById("flight-route-progress");
  if (route) {
    if (!route._len) route._len = route.getTotalLength();
    route.style.strokeDasharray = `${route._len}`;
    route.style.strokeDashoffset = `${route._len * (1 - scrollProg)}`;
  }
  [0, 0.25, 0.50, 0.75, 0.96].forEach((thresh, idx) => {
    const dot = document.getElementById(`wp-${idx}`);
    if (dot) dot.style.background = scrollProg >= thresh ? "#df4e3c" : "#cbd5e1";
  });

  // Live tow banner text synced to the current stop!
  const bKey = scrollProg < 0.15 ? "hero" : scrollProg < 0.40 ? "projects" : scrollProg < 0.60 ? "skills" : scrollProg < 0.75 ? "journey" : scrollProg < 0.88 ? "lounge" : "contact";
  if (bKey !== lastBannerKey) {
    lastBannerKey = bKey;
    window.updateBannerMessage(BANNER_MESSAGES[bKey]);
  }
}

window.addEventListener("scroll", () => {
  const dy = window.scrollY - prevScrollY;
  prevScrollY = window.scrollY;
  scrollVel = Math.max(-40, Math.min(40, dy));
  updateSkyAndRoute();
}, { passive: true });

// Align waypoint circles mathematically onto the exact SVG Bézier curve
function positionRouteWaypoints() {
  const route = document.getElementById("flight-route-progress");
  if (!route || !route.getTotalLength) return;
  const len = route.getTotalLength();
  route._len = len;
  [0, 0.25, 0.50, 0.75, 1.0].forEach((frac, idx) => {
    const dot = document.getElementById(`wp-${idx}`);
    if (!dot) return;
    const pt = route.getPointAtLength(len * frac);
    dot.style.left = `${(pt.x / 60) * 100}%`;
    dot.style.top = `${(pt.y / 800) * 100}%`;
  });
}

function generateStars() {
  const sf = document.getElementById("starfield");
  if (!sf) return;
  let html = "";
  for (let i = 0; i < 68; i++) {
    html += `<span class="star-dot" style="left:${Math.random() * 100}%;top:${Math.random() * 88}%;width:${1 + Math.random() * 2.2}px;height:${1 + Math.random() * 2.2}px;--dur:${(2.2 + Math.random() * 3.5).toFixed(2)}s;--delay:${(Math.random() * 3).toFixed(2)}s"></span>`;
  }
  sf.innerHTML = html;
}

function generateClouds() {
  const host = document.getElementById("cloud-layer");
  if (!host) return;
  const cv = document.createElement("canvas"), c = cv.getContext("2d");
  cv.style.cssText = "width:100%;height:100%";
  host.appendChild(cv);
  let W, H;
  const size = () => {
    const d = Math.min(devicePixelRatio, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
  };
  size(); addEventListener("resize", size);
  const cloud = () => {
    const o = document.createElement("canvas"), g = o.getContext("2d");
    o.width = 440; o.height = 200;
    for (let i = 0; i < 70; i++) {
      const u = Math.random() * 2 - 1, r = 18 + (1 - u * u) * 34 * Math.random() + 8;
      const x = 220 + u * 150, y = 135 - Math.random() * (1 - u * u) * 75;
      const gr = g.createRadialGradient(x, y - r * 0.2, 0, x, y, r);
      gr.addColorStop(0, "rgba(255,255,255,.75)"); gr.addColorStop(0.55, "rgba(255,255,255,.4)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
    g.globalCompositeOperation = "source-atop";
    const sh = g.createLinearGradient(0, 80, 0, 180);
    sh.addColorStop(0, "rgba(120,150,190,0)"); sh.addColorStop(1, "rgba(120,150,190,.55)");
    g.fillStyle = sh; g.fillRect(0, 0, 440, 200);
    return o;
  };
  const clouds = [[0.1,0.08,0.9,9],[0.65,0.2,1.2,6],[0.35,0.45,0.7,11],[0.85,0.62,1,8],[0.15,0.78,1.1,5]].map(([x,y,k,v]) => ({ img: cloud(), x, y, k, v }));
  // two flocks of 3D birds, projected with the same camera as the plane
  const birds = [];
  const addBird = (x, y, z, dir, speed) => birds.push({ x, y, z, dir, speed, phase: Math.random() * Math.PI * 2 });
  for (let i = 0; i < 5; i++) addBird(-10 - i * 0.7, 2.2 + (Math.random() - 0.5) * 1.4, -4.5 - Math.random() * 4, 1, 1.35 + Math.random() * 0.35);
  for (let i = 0; i < 4; i++) addBird(11 + i * 0.65, -0.8 + (Math.random() - 0.5) * 1.3, -6.5 - Math.random() * 4, -1, 1.15 + Math.random() * 0.35);
  function drawBirds(t, dt, n) {
    const alpha = Math.max(0, 0.45 * (1 - n * 1.25));
    const f = H / 2 / Math.tan((19 * Math.PI) / 180);
    birds.forEach((b) => {
      b.x += b.dir * b.speed * dt;
      if (b.dir > 0 && b.x > 16) b.x = -16;
      if (b.dir < 0 && b.x < -16) b.x = 16;
      const y = b.y + Math.sin(t * 2.2 + b.phase) * 0.14;
      const flap = Math.sin(t * 10.5 + b.phase) * 0.58;
      // local (side, up, forward) -> screen
      const pt = (lx, ly, lz) => {
        const d = 11.5 - (b.z - b.dir * lx);
        return [W / 2 + ((b.x + b.dir * lz) * f) / d, H / 2 - ((y + ly - 0.25) * f) / d];
      };
      const tri = (a, m, e, color) => {
        c.fillStyle = color; c.beginPath(); c.moveTo(...a); c.lineTo(...m); c.lineTo(...e); c.fill();
      };
      c.globalAlpha = alpha;
      [-1, 1].forEach((side) => {
        const a = side < 0 ? flap : -flap, tx = side * 0.26;
        const tip = pt(tx * Math.cos(a) - 0.02 * Math.sin(a), tx * Math.sin(a) + 0.02 * Math.cos(a), -0.04);
        tri(pt(0, 0, 0.06), tip, pt(0, 0, -0.09), side < 0 ? "#3d4b60" : "#2b3648");
      });
      tri(pt(0, 0, 0.08), pt(0, 0.032, -0.08), pt(0, -0.032, -0.08), "#334155");
    });
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let star = null, last = 0;
  (function tick(ms) {
    requestAnimationFrame(tick);
    const t = still ? 0 : (ms || 0) / 1000, dt = Math.min(0.05, t - last); last = t;
    const n = Math.max(0, Math.min(1, (scrollProg - 0.5) / 0.4));
    c.clearRect(0, 0, W, H);
    clouds.forEach((q) => {
      const w = 340 * q.k * Math.min(1, W / 900 + 0.35);
      c.globalAlpha = 0.6 - 0.45 * n;
      c.drawImage(q.img, ((q.x * W + t * q.v) % (W + w)) - w, q.y * H, w, w * 0.45);
    });
    drawBirds(t, still ? 0 : dt, n);
    if (!star && !still && n > 0.6 && Math.random() < dt * 0.35) star = { x: W * (0.2 + Math.random() * 0.7), y: H * Math.random() * 0.35, age: 0 };
    if (star) {
      star.age += dt;
      const x = star.x - star.age * 420, y = star.y + star.age * 190;
      const g = c.createLinearGradient(x, y, x + 90, y - 41);
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)");
      c.globalAlpha = Math.max(0, Math.sin(Math.PI * Math.min(1, star.age / 0.9)));
      c.strokeStyle = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 90, y - 41); c.stroke();
      if (star.age > 0.9) star = null;
    }
    c.globalAlpha = 1;
  })();
}

// Interactive 3D Low-Poly Airplane Cabin Window (Tilt, Shade & Live Photo Slot)
function initPilotWindow() {
  const win3d = document.getElementById("poly-window-3d");
  const shadeEl = document.getElementById("poly-window-shade");
  const shadeBtn = document.getElementById("window-shade-btn");
  const photoInput = document.getElementById("pilot-photo-input");
  const photoImg = document.getElementById("pilot-photo-img");
  const placeholder = document.getElementById("pilot-photo-placeholder");
  const resetBtn = document.getElementById("pilot-photo-reset");

  let shadeClosed = false;
  let currentObjectUrl = null;

  function applyPhoto(src, isUploaded = false) {
    if (!photoImg || !placeholder) return;
    if (src) {
      photoImg.src = src;
      photoImg.classList.remove("hidden");
      placeholder.classList.add("hidden");
      if (resetBtn) resetBtn.classList.toggle("hidden", !isUploaded);
    } else {
      photoImg.src = "";
      photoImg.classList.add("hidden");
      placeholder.classList.remove("hidden");
      if (resetBtn) resetBtn.classList.add("hidden");
    }
  }

  if (PILOT_PHOTO_URL) {
    applyPhoto(PILOT_PHOTO_URL, false);
  }

  window.toggleWindowShade = () => {
    shadeClosed = !shadeClosed;
    if (shadeEl) shadeEl.classList.toggle("closed", shadeClosed);
    if (shadeBtn) shadeBtn.textContent = shadeClosed ? "Shade: Closed" : "Shade: Open";
  };

  window.resetPilotPhoto = () => {
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    applyPhoto(PILOT_PHOTO_URL || "", false);
    showToast("Window portrait reset");
  };

  if (photoInput) {
    photoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = URL.createObjectURL(file);
      applyPhoto(currentObjectUrl, true);
      if (shadeClosed) window.toggleWindowShade();
      showToast("🪟 Portrait loaded inside the 3D airplane window!");
      window.sayPlane("Nice headshot! ✈");
      photoInput.value = "";
    });
  }

  if (win3d) {
    win3d.addEventListener("pointermove", (e) => {
      if (window.innerWidth < 768) return;
      const r = win3d.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      win3d.style.transform = `rotateY(${px * 22}deg) rotateX(${-py * 18}deg)`;
    });
    win3d.addEventListener("pointerleave", () => {
      win3d.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
}
