// =========================================================================
// 6. THREE.JS r128: FIXED VINTAGE BIPLANE + DACHSHUND + CREATIVE TRICKS
// =========================================================================
function initAviatorScene() {
  const canvas = document.getElementById("aviator-canvas");
  if (!canvas || !window.THREE) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.25, 11.5);

  // Warm Daylight-to-Twilight Lighting Rig (pure lighting, no visible sun mesh)
  const hemi = new THREE.HemisphereLight(0xf8fcff, 0x93a8c4, 1.05);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff6e5, 1.35);
  keyLight.position.set(6, 9, 8);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.65);
  rimLight.position.set(-7, 3, -5);
  scene.add(rimLight);

  // Root Plane Hierarchy
  const planeRoot = new THREE.Group();
  scene.add(planeRoot);
  const rollPivot = new THREE.Group();
  planeRoot.add(rollPivot);

  // Materials
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.42, metalness: 0.06 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xdf4e3c, roughness: 0.36, metalness: 0.10 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a34a, roughness: 0.24, metalness: 0.85 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3f22, roughness: 0.50, metalness: 0.05 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x5c341d, roughness: 0.64, metalness: 0.04 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x17181d, roughness: 0.36, metalness: 0.12 });
  const tanMat = new THREE.MeshStandardMaterial({ color: 0xc27741, roughness: 0.48 });
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.12, metalness: 0.55, emissive: 0x38bdf8, emissiveIntensity: 0.25 });

  // Tapered Fuselage (+Z = nose, -Z = tail)
  const fusePts = [
    new THREE.Vector2(0.01, -1.72), new THREE.Vector2(0.14, -1.56),
    new THREE.Vector2(0.28, -0.95), new THREE.Vector2(0.42, -0.22),
    new THREE.Vector2(0.45, 0.35),  new THREE.Vector2(0.40, 0.86),
    new THREE.Vector2(0.30, 1.08),  new THREE.Vector2(0.01, 1.16)
  ];
  const fuseGeo = new THREE.LatheGeometry(fusePts, 18);
  fuseGeo.rotateX(Math.PI / 2);
  rollPivot.add(new THREE.Mesh(fuseGeo, creamMat));

  const cowl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.43, 0.44, 18), coralMat);
  cowl.rotation.x = Math.PI / 2;
  cowl.position.z = 0.88;
  rollPivot.add(cowl);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.11, 1.38), coralMat);
  stripe.position.set(0, 0.04, -0.28);
  rollPivot.add(stripe);

  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.32, 16), brassMat);
  spinner.rotation.x = Math.PI / 2;
  spinner.position.z = 1.24;
  rollPivot.add(spinner);

  // Cockpit rim positioned aft so the dachshund has FULL clear headroom!
  const cockpitRim = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.058, 10, 22), leatherMat);
  cockpitRim.rotation.x = Math.PI / 2;
  cockpitRim.position.set(0, 0.38, -0.22);
  rollPivot.add(cockpitRim);

  // Upper Wing staggered FORWARD (+Z = 0.44) & Lower Wing at (+Z = 0.20)
  function makeWing(span, chord, y, z) {
    const w = new THREE.Group();
    w.position.set(0, y, z);
    w.add(new THREE.Mesh(new THREE.BoxGeometry(span, 0.068, chord), creamMat));
    [-1, 1].forEach((side) => {
      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.074, chord * 0.99), coralMat);
      tip.position.x = side * (span / 2 - 0.18);
      w.add(tip);
    });
    return w;
  }
  rollPivot.add(makeWing(3.46, 0.72, 0.82, 0.44));
  rollPivot.add(makeWing(2.94, 0.62, -0.18, 0.20));

  // Cabane & Interplane Struts
  [[-1.12, 0.32], [1.12, 0.32], [-0.46, 0.34], [0.46, 0.34]].forEach(([sx, sz]) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.04, 8), woodMat);
    strut.position.set(sx, 0.32, sz);
    strut.rotation.x = 0.22;
    rollPivot.add(strut);
  });

  // Tail Horizontal Stabilizer & Swept-Back Vertical Fin (trails properly backward!)
  const hStab = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.052, 0.46), creamMat);
  hStab.position.set(0, 0.08, -1.42);
  rollPivot.add(hStab);

  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(-0.56, 0);
  finShape.lineTo(-0.62, 0.66);
  finShape.lineTo(-0.34, 0.72);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 });
  finGeo.rotateY(-Math.PI / 2); // maps shape +X -> +Z, shape -X -> -Z (swept backward!)
  const vFin = new THREE.Mesh(finGeo, coralMat);
  vFin.position.set(0.03, 0.08, -1.16);
  rollPivot.add(vFin);

  // Fixed Landing Gear & Rubber Tires
  [-0.44, 0.44].forEach((gx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.56, 8), woodMat);
    leg.position.set(gx * 0.8, -0.45, 0.52);
    leg.rotation.z = gx > 0 ? 0.35 : -0.35;
    rollPivot.add(leg);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.072, 10, 18), tireMat);
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(gx, -0.68, 0.54);
    rollPivot.add(wheel);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), brassMat);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(gx, -0.68, 0.54);
    rollPivot.add(hub);
  });

  // Propeller + Translucent Motion Blur Disc
  const propGroup = new THREE.Group();
  propGroup.position.set(0, 0, 1.15);
  propGroup.add(new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.14, 0.045), woodMat));
  propGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.82, 0.045), woodMat));
  rollPivot.add(propGroup);

  const propBlurDisc = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.90, 28),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  propBlurDisc.position.set(0, 0, 1.155);
  rollPivot.add(propBlurDisc);

  // Cute Black-and-Tan Dachshund Pilot (seated cleanly in aft cockpit with FULL headroom!)
  const dog = new THREE.Group();
  dog.position.set(0, 0.46, -0.22);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.34, 12), coatMat);
  dog.add(chest);

  const dogHead = new THREE.Group();
  dogHead.position.set(0, 0.27, 0.03);
  dogHead.add(new THREE.Mesh(new THREE.SphereGeometry(0.20, 16, 14), coatMat));

  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.115, 0.31, 12), coatMat);
  snout.rotation.x = Math.PI / 2 + 0.08;
  snout.position.set(0, -0.04, 0.25);
  dogHead.add(snout);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), tireMat);
  nose.position.set(0, -0.025, 0.40);
  dogHead.add(nose);

  [-0.085, 0.085].forEach((gx) => {
    const gRim = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.02, 8, 16), brassMat);
    gRim.position.set(gx, 0.14, 0.16);
    dogHead.add(gRim);
    const gLens = new THREE.Mesh(new THREE.CircleGeometry(0.060, 14), lensMat);
    gLens.position.set(gx, 0.14, 0.172);
    dogHead.add(gLens);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.058, 8, 8), tanMat);
    cheek.scale.set(0.85, 0.72, 1.3);
    cheek.position.set(gx * 0.9, -0.065, 0.20);
    dogHead.add(cheek);
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), tanMat);
    brow.position.set(gx * 0.85, 0.065, 0.185);
    dogHead.add(brow);
  });

  const ears = [];
  [-1, 1].forEach((side) => {
    const earPivot = new THREE.Group();
    earPivot.position.set(side * 0.17, 0.03, -0.01);
    const earMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.36), coatMat);
    earMesh.position.set(side * 0.025, -0.05, -0.17);
    earPivot.add(earMesh);
    dogHead.add(earPivot);
    ears.push({ pivot: earPivot, side });
  });

  dog.add(dogHead);

  // Trailing Fluttering Scarf
  const scarfSegs = [];
  const scarfRoot = new THREE.Group();
  scarfRoot.position.set(0, 0.14, -0.18);
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.026, 0.16), coralMat);
    seg.position.set(0.03, 0, -i * 0.13);
    scarfRoot.add(seg);
    scarfSegs.push(seg);
  }
  dog.add(scarfRoot);
  rollPivot.add(dog);

  // =======================================================================
  // SKYWRITING: SOFT TAIL-SYNCED CLOUD-PUFF SPRITES
  // =======================================================================
  function createSmokePuffTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    grad.addColorStop(0.0, "rgba(255,255,255,1)");
    grad.addColorStop(0.7, "rgba(255,255,255,0.96)");
    grad.addColorStop(1.0, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }
  const smokeTex = createSmokePuffTexture();


  let skyWordIdx = 0;
  let skyWriteActive = false;
  let skyPhase = "idle"; // "approach" | "write" | "idle"
  let skyPhaseElapsed = 0;
  const skyStart = new THREE.Vector3();
  const skyEnd = new THREE.Vector3();
  const skyEntryOrigin = new THREE.Vector3();

  const LETTER_GLYPHS = {
    "H": ["1001", "1001", "1111", "1001", "1001"],
    "I": ["111", "010", "010", "010", "111"],
    "!": ["1", "1", "1", "0", "1"],
    "W": ["10001", "10001", "10101", "11011", "10001"],
    "O": ["0110", "1001", "1001", "1001", "0110"],
    "F": ["1111", "1000", "1110", "1000", "1000"],
    "R": ["1110", "1001", "1110", "1010", "1001"],
    "E": ["1111", "1000", "1110", "1000", "1111"],
    "M": ["10001", "11011", "10101", "10001", "10001"],
    " ": ["00", "00", "00", "00", "00"],
    "3": ["1110", "0001", "0110", "0001", "1110"],
    ".": ["0", "0", "0", "0", "1"],
    "6": ["0111", "1000", "1110", "1001", "0110"],
    "0": ["0110", "1001", "1001", "1001", "0110"]
  };
  const skyPuffs = [];

  window.triggerSkywrite = () => {
    if (isLooping) return;
    const word = SKY_WORDS[skyWordIdx % SKY_WORDS.length];
    skyWordIdx++;
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const halfW = Math.tan(vFov / 2) * camera.position.z * camera.aspect;
    const isMobile = window.innerWidth < 768;
    const chars = word.split("");
    const rawCols = chars.reduce((acc, ch) => acc + (LETTER_GLYPHS[ch] ? LETTER_GLYPHS[ch][0].length + 1.25 : 2), -1.25);
    const maxWordSpan = halfW * 1.48;
    const step = Math.min(isMobile ? 0.14 : 0.23, maxWordSpan / Math.max(1, rawCols));
    let cursorX = -(rawCols * step) / 2;
    const baseY = isMobile ? 1.15 : 1.05;

    skyEntryOrigin.copy(curPos);
    skyStart.set(cursorX - 1.15, baseY + 0.35, 1.0);
    skyEnd.set(-cursorX + 1.35, baseY + 0.35, 1.0);
    skyWriteActive = true;
    skyPhase = "approach";
    skyPhaseElapsed = 0;

    chars.forEach((ch) => {
      const grid = LETTER_GLYPHS[ch];
      if (!grid) return;
      grid.forEach((row, r) => {
        row.split("").forEach((bit, c) => {
          if (bit !== "1") return;
          const px = cursorX + c * step;
          const py = baseY + (4 - r) * step;
          const jx = px + (Math.random() - 0.5) * step * 0.08, jy = py + (Math.random() - 0.5) * step * 0.08;
          // a blue shadow puff under each white puff gives the letters a crisp edge
          [[0x3f6794, 0.25, 1.9, 1], [0xffffff, 0.68, 1.45, 2]].forEach(([color, alpha, size, order]) => {
            const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, color, transparent: true, opacity: alpha, depthWrite: false, depthTest: false }));
            sp.renderOrder = order;
            sp.position.set(jx, jy, 0.95);
            sp.scale.setScalar(0.01);
            sp.visible = false;
            scene.add(sp);
            skyPuffs.push({ mesh: sp, triggerX: px, spawned: false, age: 0, maxAge: 7, alpha, targetScale: step * size });
          });
        });
      });
      cursorX += (grid[0].length + 1.25) * step;
    });

    window.sayPlane(`Skywriting "${word}"!`);
    showToast(`☁️ Skywriting "${word}" from the tail wake!`);
  };

  // =======================================================================
  // 3-MODE FLIGHT CONTROLLER (Autopilot -> Free Roam -> Follow Cursor)
  // =======================================================================
  const FLIGHT_MODES = [
    { key: "autopilot", icon: "✈️", label: "Autopilot", classes: "border-sky-500/35 bg-sky-50/95 text-sky-900 hover:bg-sky-500 hover:text-white", quip: "Autopilot engaged! ✈" },
    { key: "roam",      icon: "🎲", label: "Free Roam", classes: "border-amber-500/45 bg-amber-100/95 text-amber-950 hover:bg-amber-500 hover:text-white", quip: "Wheee! Going off-course!" },
    { key: "follow",    icon: "🎯", label: "Follow Me", classes: "border-coral-500/45 bg-rose-50/95 text-coral-600 hover:bg-coral-500 hover:text-white", quip: "Following your cursor! 🐾" }
  ];
  const roamTarget = new THREE.Vector3(0, 0.4, 0.4);
  const roamVel = new THREE.Vector3(1.6, 0.2, 0);
  let roamTimer = 0;

  function pickRoamWaypoint(halfW, halfH) {
    const marginX = Math.max(1.2, halfW * 0.72);
    const marginY = Math.max(0.9, halfH * 0.62);
    let nx = 0, ny = 0;
    for (let tries = 0; tries < 6; tries++) {
      nx = (Math.random() * 2 - 1) * marginX;
      ny = (Math.random() * 2 - 1) * marginY;
      if (Math.hypot(nx - curPos.x, ny - curPos.y) > halfW * 0.48) break;
    }
    roamTarget.set(nx, ny, -0.35 + Math.random() * 1.15);
    roamTimer = 2.6 + Math.random() * 1.8;
  }

  function shortestAngleDiff(from, to) {
    return (((to - from) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
  }

  window.cycleFlightMode = (key) => {
    const idx = FLIGHT_MODES.findIndex((m) => m.key === flightMode);
    const next = FLIGHT_MODES.find((m) => m.key === key) || FLIGHT_MODES[(idx + 1) % FLIGHT_MODES.length];
    flightMode = next.key;
    if (skyWriteActive) {
      skyWriteActive = false;
      skyPhase = "idle";
    }
    dragYaw = 0;
    dragPitch = 0;
    if (resetBtn) resetBtn.classList.add("hidden");

    document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === flightMode));

    if (flightMode === "roam") {
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const halfH = Math.tan(vFov / 2) * camera.position.z;
      const halfW = halfH * camera.aspect;
      pickRoamWaypoint(halfW, halfH);
      roamVel.set(curPos.x >= 0 ? -2.4 : 2.4, 0.35, 0);
      window.planeBoostRequest = 0.9;
    } else if (flightMode === "follow") {
      roamVel.set(0, 0, 0);
      window.planeBoostRequest = 0.6;
    }

    updateSkyAndRoute();
    window.sayPlane(next.quip);
    showToast(`${next.icon} Flight Mode: ${next.label}`);
  };

  // =======================================================================
  // CREATIVE TRICK D: CLICKABLE PARACHUTE AIRDROP CRATES
  // =======================================================================
  const activeChutes = [];
  let chuteFactIdx = 0;
  window.triggerAirdrop = () => {
    const fact = AIRDROP_FACTS[chuteFactIdx % AIRDROP_FACTS.length];
    chuteFactIdx++;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "chute-crate flex flex-col items-center focus:outline-none";
    const from = planeRoot.position.clone().project(camera);
    const startX = Math.max(30, Math.min(window.innerWidth - 30, (from.x * 0.5 + 0.5) * window.innerWidth));
    const startY = Math.max(0, Math.min(window.innerHeight - 90, (-from.y * 0.5 + 0.5) * window.innerHeight));
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    el.innerHTML = `
      <svg class="w-14 h-12" viewBox="0 0 64 56" fill="none" aria-hidden="true">
        <path d="M8 26 C8 8 56 8 56 26 Z" fill="#df4e3c" stroke="#fff" stroke-width="1.5"/>
        <path d="M22 26 C22 10 42 10 42 26 Z" fill="#fffdf7"/>
        <line x1="12" y1="26" x2="26" y2="44" stroke="#475569" stroke-width="1.3"/>
        <line x1="52" y1="26" x2="38" y2="44" stroke="#475569" stroke-width="1.3"/>
        <rect x="20" y="38" width="24" height="16" rx="3" fill="#f59e0b" stroke="#78350f" stroke-width="1.5"/>
        <line x1="20" y1="46" x2="44" y2="46" stroke="#fff" stroke-width="2"/>
      </svg>
      <span class="px-2 py-0.5 rounded-full bg-slate-900/90 text-white font-mono text-[9px] font-bold shadow">TAP</span>
    `;
    const chuteObj = { el, y: startY, landed: 0, speed: 68 + Math.random() * 24, popped: false };
    el.onclick = () => {
      chuteObj.popped = true;
      el.remove();
      showToast(`📦 ${fact.tag}: ${fact.title} — ${fact.body}`);
      window.sayPlane(`${fact.title}!`);
    };
    document.body.appendChild(el);
    el.animate([{ scale: 0.15, opacity: 0.4 }, { scale: 1, opacity: 1 }], { duration: 600, easing: "ease-out" });
    activeChutes.push(chuteObj);
    window.sayPlane("Special delivery! 📦");
    showToast("🪂 Airdrop away! Click the falling crate!");
  };

  // Contrail Puff Pool
  const PUFF_COUNT = 84;
  const puffs = Array.from({ length: PUFF_COUNT }, () => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.52 })
    );
    m.visible = false;
    scene.add(m);
    return { mesh: m, life: 0, maxLife: 1.2, vx: 0, vy: 0, vz: 0 };
  });
  let puffIdx = 0;
  function emitPuff(worldPos, scaleBoost = 1, lifeBoost = 1) {
    const p = puffs[puffIdx];
    puffIdx = (puffIdx + 1) % PUFF_COUNT;
    p.mesh.position.copy(worldPos);
    p.mesh.scale.setScalar((0.6 + Math.random() * 0.4) * scaleBoost);
    p.mesh.visible = true;
    p.life = 0.01;
    p.maxLife = (0.85 + Math.random() * 0.45) * lifeBoost;
    p.vx = (Math.random() - 0.5) * (lifeBoost > 1.3 ? 0.08 : 0.35);
    p.vy = lifeBoost > 1.3 ? 0.06 : 0.16 + Math.random() * 0.22;
    p.vz = lifeBoost > 1.3 ? -0.05 : -0.28;
  }

  // Cursor Tracking, Hero Stage Drag-to-Rotate & Click-to-Roll
  let mouseNX = 0, mouseNY = 0;
  let dragYaw = 0, dragPitch = 0;
  let isDraggingStage = false, didDrag = false;
  let dragStartX = 0, dragStartY = 0;
  let isRolling = false, barrelRollProgress = 0;

  const resetBtn = document.getElementById("reset-angle-btn");
  window.resetCustomRotation = () => {
    dragYaw = 0;
    dragPitch = 0;
    if (resetBtn) resetBtn.classList.add("hidden");
    showToast("Plane angle reset");
  };

  window.triggerBarrelRoll = () => {
    if (isRolling || isLooping) return;
    isRolling = true;
    barrelRollProgress = 0;
    window.planeBoostRequest = 1.4;
    window.sayPlane("Wheee! Barrel Roll!");
    showToast("↻ Barrel Roll!");
  };

  // 360° Vertical Loop-de-Loop Stunt State & Trigger
  let isLooping = false;
  let loopProgress = 0;
  const loopCenter = new THREE.Vector3();

  const loopFrom = new THREE.Vector3();
  const qYaw = new THREE.Quaternion(), qPitch = new THREE.Quaternion();
  let loopR = 1.6, loopDir = 1;
  window.triggerLoopDeLoop = () => {
    if (isLooping || isRolling) return;
    skyWriteActive = false;
    skyPhase = "idle";
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.position.z;
    const halfW = halfH * camera.aspect;
    loopR = Math.min(1.7, halfH * 0.45, halfW * 0.36);
    const rx = Math.max(0, halfW - loopR * 1.9), ry = Math.max(0, halfH - loopR - 0.9);
    loopCenter.set((Math.random() * 2 - 1) * rx, (Math.random() * 2 - 1) * ry, 0);
    loopDir = Math.random() < 0.5 ? 1 : -1;
    loopFrom.copy(curPos);
    isLooping = true;
    loopProgress = 0;
    window.planeBoostRequest = 1.6;
    window.sayPlane("Rollercoaster time! 🎢");
    showToast("➰ Loop-de-Loop!");
  };

  // Speech Bubble Synced Above the 3D Biplane
  const bubbleEl = document.getElementById("plane-bubble");
  const bubbleTextEl = document.getElementById("plane-bubble-text");
  const projVec = new THREE.Vector3();
  let bubbleTimer = 0;

  window.sayPlane = (text, duration = 2.6) => {
    if (!bubbleEl || !bubbleTextEl) return;
    bubbleTextEl.textContent = text;
    bubbleEl.classList.add("show");
    bubbleTimer = duration;
  };

  // Vintage Airshow Tow Banner Trailing Behind the Tail
  const BANNER_W = 1.9;
  const BANNER_H = 0.44;
  const ropeLen = 0.42;

  const bannerCanvas = document.createElement("canvas");
  bannerCanvas.width = 512;
  bannerCanvas.height = 128;
  const bannerCtx = bannerCanvas.getContext("2d");
  const bannerTex = new THREE.CanvasTexture(bannerCanvas);
  bannerTex.encoding = THREE.sRGBEncoding;

  let bannerMsg = "", bannerScroll = 0;
  function paintBanner() {
    if (!bannerCtx) return;
    const w = bannerCanvas.width, h = bannerCanvas.height;
    bannerCtx.fillStyle = "#fffdf7";
    bannerCtx.fillRect(0, 0, w, h);
    bannerCtx.font = "800 52px 'JetBrains Mono', ui-monospace, monospace";
    bannerCtx.textAlign = "left";
    bannerCtx.textBaseline = "middle";
    const unit = bannerMsg + "  ✦  ";
    const period = bannerCtx.measureText(unit).width;
    bannerCtx.fillStyle = "#0f172a";
    for (let x = -(bannerScroll % period); x < w; x += period) bannerCtx.fillText(unit, x, h / 2 + 2);
    bannerCtx.strokeStyle = "#df4e3c";
    bannerCtx.lineWidth = 10;
    bannerCtx.strokeRect(5, 5, w - 10, h - 10);
    bannerTex.needsUpdate = true;
  }
  function drawBannerText(text) {
    bannerMsg = text || "HI, I'M JENRICK!";
    bannerScroll = 0;
    paintBanner();
  }

  const bannerGroup = new THREE.Group();
  bannerGroup.position.set(0, 0.08, -(1.68 + ropeLen + BANNER_W / 2));

  const cordMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
  const towCord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, ropeLen, 6), cordMat);
  towCord.rotation.x = Math.PI / 2;
  towCord.position.set(0, 0, BANNER_W / 2 + ropeLen / 2);
  bannerGroup.add(towCord);

  const bannerPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, BANNER_H + 0.14, 8), woodMat);
  bannerPole.position.set(0, 0, BANNER_W / 2);
  bannerGroup.add(bannerPole);

  const bannerFrontGeo = new THREE.PlaneGeometry(BANNER_W, BANNER_H, 14, 2);
  bannerFrontGeo.rotateY(Math.PI / 2);
  bannerFrontGeo.translate(0.002, 0, 0);

  const bannerBackGeo = new THREE.PlaneGeometry(BANNER_W, BANNER_H, 14, 2);
  bannerBackGeo.rotateY(-Math.PI / 2);
  bannerBackGeo.translate(-0.002, 0, 0);

  const baseXFront = Float32Array.from(bannerFrontGeo.attributes.position.array);
  const baseXBack = Float32Array.from(bannerBackGeo.attributes.position.array);

  const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex, side: THREE.FrontSide });
  bannerGroup.add(new THREE.Mesh(bannerFrontGeo, bannerMat));
  bannerGroup.add(new THREE.Mesh(bannerBackGeo, bannerMat));
  bannerGroup.visible = true;
  rollPivot.add(bannerGroup);

  window.updateBannerMessage = (msg) => drawBannerText(msg);
  window.toggleTowBanner = () => {
    bannerGroup.visible = !bannerGroup.visible;
    showToast(bannerGroup.visible ? "Airshow banner ON" : "Airshow banner OFF");
  };
  drawBannerText(BANNER_MESSAGES[lastBannerKey || "hero"]);

  // Hero Stage Drag-to-Rotate & Cursor Parallax Tracking
  const heroStage = document.getElementById("hero-stage");
  if (heroStage) {
    heroStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a")) return;
      isDraggingStage = true;
      didDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    });
  }

  window.addEventListener("pointermove", (e) => {
    mouseNX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseNY = (e.clientY / window.innerHeight - 0.5) * 2;
    if (isDraggingStage) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        didDrag = true;
        if (resetBtn) resetBtn.classList.remove("hidden");
      }
      dragYaw += dx * 0.012;
      dragPitch = Math.max(-0.85, Math.min(0.85, dragPitch + dy * 0.009));
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    }
  }, { passive: true });

  window.addEventListener("pointerup", () => { isDraggingStage = false; });
  window.addEventListener("pointercancel", () => { isDraggingStage = false; });

  // Click directly on the 3D biplane to trigger a barrel roll
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  window.addEventListener("click", (e) => {
    if (didDrag) { didDrag = false; return; }
    if (e.target.closest("#rc-panel, a, button, input, select, .interactive-card, .modal-panel, .chute-crate")) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.intersectObject(planeRoot, true).length > 0) {
      window.triggerBarrelRoll();
    }
  });

  function screenToWorld(sx, sy, halfW, halfH) {
    return {
      x: ((sx / window.innerWidth) * 2 - 1) * halfW,
      y: (-(sy / window.innerHeight) * 2 + 1) * halfH
    };
  }

  function resize() {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    positionRouteWaypoints();
  }
  resize();
  window.addEventListener("resize", resize);

  const gc = document.createElement("canvas");
  gc.width = gc.height = 64;
  const gx2 = gc.getContext("2d"), gg = gx2.createRadialGradient(32, 32, 0, 32, 32, 32);
  [[0, 1], [0.12, 0.85], [0.3, 0.22], [0.6, 0.06], [1, 0]].forEach(([p, a]) => gg.addColorStop(p, `rgba(255,255,255,${a})`));
  gx2.fillStyle = gg; gx2.fillRect(0, 0, 64, 64);
  const glowTex = new THREE.CanvasTexture(gc);
  const navLights = [];
  [[1.75, 0.82, 0.44, 0xff3344], [-1.75, 0.82, 0.44, 0x33ff88], [0, 0.82, -1.3, 0xffffff], [0, -0.28, 1.12, 0xffe2a0]].forEach(([x, y, z, color]) => {
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.set(x, y, z);
    glow.scale.setScalar(0.42);
    rollPivot.add(glow);
    navLights.push(glow);
  });
  const cabinLight = new THREE.PointLight(0xffb866, 0, 3);
  cabinLight.position.set(0, 1.1, 0.4);
  rollPivot.add(cabinLight);
  const nightBlue = new THREE.Color(0x3b4f86), dayHemi = new THREE.Color(0xf8fcff);
  function applyNight(t) {
    const n = Math.max(0, Math.min(1, (scrollProg - 0.5) / 0.4));
    hemi.intensity = 1.05 - 0.6 * n;
    hemi.color.copy(dayHemi).lerp(nightBlue, n);
    keyLight.intensity = 1.35 - 1.05 * n;
    rimLight.intensity = 0.65 + 0.3 * n;
    cabinLight.intensity = 0.45 * n;
    bannerMat.color.setScalar(1 - 0.35 * n);
    puffs.forEach((pf) => pf.mesh.material.color.setScalar(1 - 0.45 * n));
    navLights.forEach((l, i) => { l.material.opacity = n * (i === 2 ? 0.2 + 0.6 * Math.pow(Math.max(0, Math.sin(t * 3)), 8) : 0.75); });
  }

  // Main 3D Animation Loop State
  const clock = new THREE.Clock();
  const tailWorld = new THREE.Vector3();
  const curPos = new THREE.Vector3(2.8, 0.2, 0);
  const prevPlanePos = curPos.clone();
  const goalPos = new THREE.Vector3();
  let puffTimer = 0;
  let lastT = 0;
  let smoothRotY = -0.78;
  let smoothRotX = 0;
  let smoothRotZ = 0;
  let smoothVX = 0;
  let smoothVY = 0;

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const dt = Math.min(0.05, Math.max(0.001, t - lastT));
    lastT = t;

    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const halfH = Math.tan(vFov / 2) * camera.position.z;
    const halfW = halfH * camera.aspect;
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1200;
    const p = scrollProg;
    applyNight(t);

    let gx = 0, gy = 0, gScale = 0.92, parkYaw = -0.82, landEase = 0;

    // Priority 0: 360° Vertical Loop-de-Loop Stunt
    if (isLooping) {
      loopProgress += dt;
      const inDur = 0.7, loopDur = 2.3;
      const u = Math.min(1, loopProgress / inDur);
      const k = Math.max(0, Math.min(1, (loopProgress - inDur) / loopDur));
      const ang = (k * k * (3 - 2 * k) * 0.5 + k * 0.5) * Math.PI * 2;
      const startX = loopCenter.x - loopDir * loopR * 0.7;
      if (u < 1) {
        goalPos.set(startX, loopCenter.y - loopR, 0);
        curPos.lerpVectors(loopFrom, goalPos, u * u * (3 - 2 * u));
      } else {
        // full 360 with a little forward drift, like a coaster track
        curPos.set(startX + loopDir * (Math.sin(ang) * loopR + k * loopR * 1.4), loopCenter.y - Math.cos(ang) * loopR, 0);
      }
      planeRoot.position.copy(curPos);
      qYaw.setFromAxisAngle(new THREE.Vector3(0, 1, 0), loopDir * Math.PI / 2);
      qPitch.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -ang);
      planeRoot.quaternion.copy(qYaw).multiply(qPitch);
      smoothRotY = loopDir * Math.PI / 2;
      smoothRotX = smoothRotZ = 0;
      propGroup.rotation.z += dt * 42;
      puffTimer -= dt;
      if (puffTimer <= 0) {
        puffTimer = 0.03;
        tailWorld.set(0, 0.04, -1.82).applyMatrix4(planeRoot.matrixWorld);
        emitPuff(tailWorld, 1.15, 1.6);
      }
      if (k >= 1) isLooping = false;
    }
    // Priority 1: Tail-Synced Skywriting Swoop
    else if (skyWriteActive) {
      skyPhaseElapsed += dt;
      const approachDur = 0.42;
      const writeDur = 2.05;
      if (skyPhase === "approach") {
        const u = Math.min(1, skyPhaseElapsed / approachDur);
        const ease = u * u * (3 - 2 * u);
        curPos.lerpVectors(skyEntryOrigin, skyStart, ease);
        planeRoot.position.copy(curPos);
        const targetY = Math.PI / 2;
        smoothRotY += shortestAngleDiff(smoothRotY, targetY) * 0.14;
        smoothRotX += (0 - smoothRotX) * 0.14;
        smoothRotZ += (0 - smoothRotZ) * 0.14;
        planeRoot.rotation.set(smoothRotX, smoothRotY, smoothRotZ);
        planeRoot.scale.lerp(new THREE.Vector3(isMobile ? 0.54 : 0.78, isMobile ? 0.54 : 0.78, isMobile ? 0.54 : 0.78), 0.14);
        if (u >= 1) {
          skyPhase = "write";
          skyPhaseElapsed = 0;
        }
      } else {
        const k = Math.min(1, skyPhaseElapsed / writeDur);
        const sx = THREE.MathUtils.lerp(skyStart.x, skyEnd.x, k);
        const sy = skyStart.y + Math.sin(k * Math.PI * 5) * 0.22;
        curPos.lerp(new THREE.Vector3(sx, sy, 1.0), 0.28);
        planeRoot.position.copy(curPos);
        const pitchWeave = -Math.cos(k * Math.PI * 5) * 0.14;
        smoothRotY += shortestAngleDiff(smoothRotY, Math.PI / 2) * 0.2;
        smoothRotX += (pitchWeave - smoothRotX) * 0.18;
        smoothRotZ += (Math.sin(k * Math.PI * 5) * 0.08 - smoothRotZ) * 0.16;
        planeRoot.rotation.set(smoothRotX, smoothRotY, smoothRotZ);

        // Spawn puffs straight out of the plane's tail wake as it passes each column!
        tailWorld.set(0, 0.04, -1.65).applyMatrix4(planeRoot.matrixWorld);
        skyPuffs.forEach((sp) => {
          if (!sp.spawned && tailWorld.x >= sp.triggerX) {
            sp.spawned = true;
            sp.mesh.visible = true;
            sp.age = 0;
          }
        });

        if (k >= 1) {
          skyWriteActive = false;
          skyPhase = "idle";
          // Ensure any trailing edge puffs still materialize smoothly
          skyPuffs.forEach((sp) => {
            if (!sp.spawned) {
              sp.spawned = true;
              sp.mesh.visible = true;
              sp.age = 0;
            }
          });
        }
      }

      propGroup.rotation.z += dt * 36;
      propBlurDisc.rotation.z -= dt * 18;
      propBlurDisc.material.opacity = 0.82;
      puffTimer -= dt;
      if (puffTimer <= 0) {
        puffTimer = 0.05;
        tailWorld.set(0, 0.04, -1.82).applyMatrix4(planeRoot.matrixWorld);
        emitPuff(tailWorld, 0.95, 1.2);
      }
    }
    // Priority 2: Free Roam Mode (Autopilot OFF — flies randomly across the whole site!)
    else if (flightMode === "roam") {
      roamTimer -= dt;
      const dx = roamTarget.x - curPos.x;
      const dy = roamTarget.y - curPos.y;
      const dz = roamTarget.z - curPos.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 0.85 || roamTimer <= 0) {
        pickRoamWaypoint(halfW, halfH);
        if (!isRolling && Math.random() < 0.18) {
          window.triggerBarrelRoll();
        }
      }
      const speed = isMobile ? 2.6 : 4.2;
      const dNorm = Math.max(0.001, dist);
      const desVX = (dx / dNorm) * speed;
      const desVY = (dy / dNorm) * speed;
      const desVZ = (dz / dNorm) * speed;
      roamVel.x += (desVX - roamVel.x) * Math.min(1, dt * 2.1);
      roamVel.y += (desVY - roamVel.y) * Math.min(1, dt * 2.1);
      roamVel.z += (desVZ - roamVel.z) * Math.min(1, dt * 2.1);
      curPos.addScaledVector(roamVel, dt);
      curPos.y += Math.sin(t * 2.2) * dt * 0.25;
      planeRoot.position.copy(curPos);

      const rScale = isMobile ? 0.54 : 0.82;
      planeRoot.scale.lerp(new THREE.Vector3(rScale, rScale, rScale), 0.08);

      const targetRotY = Math.atan2(roamVel.x, roamVel.z);
      const horizSpd = Math.max(0.25, Math.hypot(roamVel.x, roamVel.z));
      const targetRotX = Math.max(-0.42, Math.min(0.42, -Math.atan2(roamVel.y, horizSpd)));
      const turnDiff = shortestAngleDiff(smoothRotY, targetRotY);
      const targetRotZ = Math.max(-0.56, Math.min(0.56, -turnDiff * 0.95));

      smoothRotY += turnDiff * Math.min(1, dt * 4.5);
      smoothRotX += (targetRotX - smoothRotX) * Math.min(1, dt * 4.2);
      smoothRotZ += (targetRotZ - smoothRotZ) * Math.min(1, dt * 4.8);
      planeRoot.rotation.set(smoothRotX, smoothRotY, smoothRotZ);

      if (isRolling) {
        barrelRollProgress += dt / 0.92;
        if (barrelRollProgress >= 1) { isRolling = false; rollPivot.rotation.z = 0; }
        else {
          const e = barrelRollProgress * barrelRollProgress * (3 - 2 * barrelRollProgress);
          rollPivot.rotation.z = e * Math.PI * 2;
        }
      }

      propGroup.rotation.z += dt * 30;
      propBlurDisc.rotation.z -= dt * 15;
      propBlurDisc.material.opacity = 0.78;
      ears.forEach((e, idx) => { e.pivot.rotation.x = Math.sin(t * 16 + idx) * 0.12; });
      scarfSegs.forEach((seg, idx) => {
        seg.position.y = Math.sin(t * 18 - idx * 0.85) * (0.035 + idx * 0.014);
        seg.rotation.x = Math.cos(t * 18 - idx * 0.85) * 0.18;
      });
      puffTimer -= dt;
      if (puffTimer <= 0) {
        puffTimer = 0.065;
        tailWorld.set(0, 0.04, -1.82).applyMatrix4(planeRoot.matrixWorld);
        emitPuff(tailWorld, 0.92, 1.15);
      }
    }
    // Priority 3: Follow Cursor Mode (actively swoops & orbits around your cursor!)
    else if (flightMode === "follow") {
      const cursorWX = mouseNX * halfW;
      const cursorWY = -mouseNY * halfH;
      const toDX = cursorWX - curPos.x;
      const toDY = cursorWY - curPos.y;
      const dCursor = Math.hypot(toDX, toDY);

      let targetX = cursorWX;
      let targetY = cursorWY;
      let targetZ = 0.55;
      if (dCursor < 1.15) {
        // Lazy graceful orbit right around a resting cursor!
        targetX = cursorWX + Math.cos(t * 2.1) * 1.05;
        targetY = cursorWY + Math.sin(t * 2.1) * 0.62;
        targetZ = 0.45 + Math.sin(t * 2.1) * 0.35;
      }

      const dx = targetX - curPos.x;
      const dy = targetY - curPos.y;
      const dz = targetZ - curPos.z;
      const d = Math.max(0.001, Math.hypot(dx, dy, dz));
      const maxSpd = Math.min(isMobile ? 5.2 : 8.2, Math.max(2.6, d * 2.4));
      const desVX = (dx / d) * maxSpd;
      const desVY = (dy / d) * maxSpd;
      const desVZ = (dz / d) * maxSpd;

      roamVel.x += (desVX - roamVel.x) * Math.min(1, dt * 4.4);
      roamVel.y += (desVY - roamVel.y) * Math.min(1, dt * 4.4);
      roamVel.z += (desVZ - roamVel.z) * Math.min(1, dt * 4.4);
      curPos.addScaledVector(roamVel, dt);
      planeRoot.position.copy(curPos);

      const fScale = isMobile ? 0.56 : 0.84;
      planeRoot.scale.lerp(new THREE.Vector3(fScale, fScale, fScale), 0.08);

      const targetRotY = Math.atan2(roamVel.x, roamVel.z);
      const horizSpd = Math.max(0.25, Math.hypot(roamVel.x, roamVel.z));
      const targetRotX = Math.max(-0.45, Math.min(0.45, -Math.atan2(roamVel.y, horizSpd)));
      const turnDiff = shortestAngleDiff(smoothRotY, targetRotY);
      const targetRotZ = Math.max(-0.58, Math.min(0.58, -turnDiff * 0.92));

      smoothRotY += turnDiff * Math.min(1, dt * 6.0);
      smoothRotX += (targetRotX - smoothRotX) * Math.min(1, dt * 5.2);
      smoothRotZ += (targetRotZ - smoothRotZ) * Math.min(1, dt * 5.8);
      planeRoot.rotation.set(smoothRotX, smoothRotY, smoothRotZ);

      if (isRolling) {
        barrelRollProgress += dt / 0.92;
        if (barrelRollProgress >= 1) { isRolling = false; rollPivot.rotation.z = 0; }
        else {
          const e = barrelRollProgress * barrelRollProgress * (3 - 2 * barrelRollProgress);
          rollPivot.rotation.z = e * Math.PI * 2;
        }
      }

      propGroup.rotation.z += dt * 32;
      propBlurDisc.rotation.z -= dt * 16;
      propBlurDisc.material.opacity = 0.82;
      ears.forEach((e, idx) => { e.pivot.rotation.x = Math.sin(t * 17 + idx) * 0.13; });
      scarfSegs.forEach((seg, idx) => {
        seg.position.y = Math.sin(t * 19 - idx * 0.85) * (0.036 + idx * 0.015);
        seg.rotation.x = Math.cos(t * 19 - idx * 0.85) * 0.18;
      });
      puffTimer -= dt;
      if (puffTimer <= 0) {
        puffTimer = 0.055;
        tailWorld.set(0, 0.04, -1.82).applyMatrix4(planeRoot.matrixWorld);
        emitPuff(tailWorld, 0.95, 1.05);
      }
    }
    // Default: Autopilot DOM-Anchored Open Gutter Flight Path
    else if (isMobile) {
      gScale = 0.52;
      if (p < 0.16) {
        const stageEl = document.getElementById("hero-stage");
        const sr = stageEl ? stageEl.getBoundingClientRect() : null;
        const pt = sr ? screenToWorld(sr.left + sr.width / 2, sr.top + sr.height / 2, halfW, halfH) : { x: 0, y: -1.7 };
        gx = pt.x; gy = pt.y; parkYaw = -0.82;
      } else if (p > 0.86) {
        gx = halfW * 0.35; gy = -2.1; parkYaw = -1.1;
      } else {
        gx = halfW * 0.62; gy = halfH * 0.58; parkYaw = -1.05;
      }
    } else {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const anchorY = vh * 0.48;
      const sections = [
        { id: "hero", el: document.getElementById("hero") },
        { id: "projects", el: document.getElementById("projects") },
        { id: "skills", el: document.getElementById("skills") },
        { id: "journey", el: document.getElementById("journey") },
        { id: "lounge", el: document.getElementById("lounge") },
        { id: "contact", el: document.getElementById("contact") }
      ];
      let activeId = "hero";
      let bestDist = Infinity;
      sections.forEach((sec) => {
        if (!sec.el) return;
        const r = sec.el.getBoundingClientRect();
        const d = anchorY >= r.top && anchorY <= r.bottom ? 0 : Math.min(Math.abs(r.top - anchorY), Math.abs(r.bottom - anchorY));
        if (d < bestDist) { bestDist = d; activeId = sec.id; }
      });

      const gutterRightX = Math.max(vw * 0.78, vw - 115);
      const gutterLeftX = Math.min(vw * 0.16, 128);
      const cruiseY = Math.max(150, Math.min(vh - 150, vh * 0.44));

      if (activeId === "hero") {
        const stageEl = document.getElementById("hero-stage");
        const sr = stageEl ? stageEl.getBoundingClientRect() : null;
        const pt = sr ? screenToWorld(sr.left + sr.width * 0.52, sr.top + sr.height * 0.5, halfW, halfH) : { x: halfW * 0.48, y: 0.1 };
        gx = pt.x; gy = pt.y;
        parkYaw = -0.78;
        gScale = isTablet ? 0.80 : 0.96;
      } else if (activeId === "projects") {
        const lane = document.getElementById("projects-lane");
        const lr = lane ? lane.getBoundingClientRect() : null;
        const sx = lr && vw >= 1200 ? Math.min(vw - 95, Math.max(gutterRightX, lr.right - 72)) : vw - 86;
        const pt = screenToWorld(sx, cruiseY, halfW, halfH);
        gx = pt.x; gy = pt.y;
        parkYaw = -1.16;
        gScale = isTablet ? 0.64 : 0.76;
      } else if (activeId === "skills") {
        const lane = document.getElementById("skills-lane");
        const lr = lane ? lane.getBoundingClientRect() : null;
        const sx = lr && vw >= 1200 ? Math.max(105, Math.min(gutterLeftX, lr.left + 72)) : 92;
        const pt = screenToWorld(sx, cruiseY, halfW, halfH);
        gx = pt.x; gy = pt.y;
        parkYaw = 1.16;
        gScale = isTablet ? 0.64 : 0.76;
      } else if (activeId === "journey" || activeId === "lounge") {
        const lane = document.getElementById(activeId === "journey" ? "journey-lane" : "lounge-lane");
        const lr = lane ? lane.getBoundingClientRect() : null;
        const sx = lr && vw >= 1200 ? Math.min(vw - 95, Math.max(gutterRightX, lr.right - 52)) : vw - 86;
        const pt = screenToWorld(sx, cruiseY, halfW, halfH);
        gx = pt.x; gy = pt.y;
        parkYaw = -1.16;
        gScale = isTablet ? 0.66 : 0.78;
      } else {
        gx = halfW * 0.52; gy = 0.0;
        parkYaw = -1.24;
        gScale = isTablet ? 0.80 : 0.94;
      }
    }

    // Bottom Limit Lock: align vertically dead-center with the "Cleared for landing." card!
    if (!isLooping && !skyWriteActive && flightMode === "autopilot") {
      const contactCardEl = document.getElementById("contact-card");
      const touchdownEl = document.getElementById("touchdown-zone");
      if (contactCardEl && touchdownEl && p >= 0.78) {
        const isLarge = window.innerWidth >= 1024;
        const cardRect = contactCardEl.getBoundingClientRect();
        const zoneRect = touchdownEl.getBoundingClientRect();
        const rawT = Math.min(1, Math.max(0, (p - 0.78) / 0.14));
        landEase = rawT * rawT * (3 - 2 * rawT);

        const targetMidY = isLarge
          ? Math.max(115, Math.min(window.innerHeight - 135, cardRect.top + cardRect.height / 2))
          : Math.max(120, Math.min(window.innerHeight - 125, zoneRect.top + zoneRect.height / 2));

        const targetMidX = isLarge
          ? Math.max(cardRect.right + 78, Math.min(window.innerWidth - 95, zoneRect.left + zoneRect.width / 2))
          : window.innerWidth * 0.5;

        const landWorldX = ((targetMidX / window.innerWidth) * 2 - 1) * halfW;
        const landWorldY = (-(targetMidY / window.innerHeight) * 2 + 1) * halfH;

        gx = THREE.MathUtils.lerp(gx, landWorldX, landEase);
        gy = THREE.MathUtils.lerp(gy, landWorldY, landEase);
        parkYaw = THREE.MathUtils.lerp(parkYaw, isLarge ? -1.22 : -0.92, landEase);
        if (isMobile) gScale = THREE.MathUtils.lerp(gScale, 0.56, landEase);
      }

      const bobScale = 1 - landEase * 0.85;
      const bob = Math.sin(t * 2.0) * (isMobile ? 0.07 : 0.14) * bobScale;
      goalPos.set(gx, gy + bob, skyWriteActive ? 0.4 : (p > 0.85 ? 0.35 : 0));

      prevPlanePos.copy(curPos);
      curPos.lerp(goalPos, skyWriteActive ? 0.14 : 0.068);
      planeRoot.position.copy(curPos);
      planeRoot.scale.lerp(new THREE.Vector3(gScale, gScale, gScale), 0.08);

      const instVX = (curPos.x - prevPlanePos.x) / dt;
      const instVY = (curPos.y - prevPlanePos.y) / dt;
      smoothVX += (instVX - smoothVX) * 0.12;
      smoothVY += (instVY - smoothVY) * 0.12;

      const transitBlend = skyWriteActive ? 0 : Math.max(0, Math.min(1, (Math.abs(smoothVX) - 0.85) / 3.2));
      const flightYaw = smoothVX >= 0 ? Math.PI / 2 - 0.16 : -Math.PI / 2 + 0.16;
      const gYaw = THREE.MathUtils.lerp(parkYaw, flightYaw, transitBlend);

      window.planeWingDip = Math.max(0, window.planeWingDip - dt * 1.6);
      window.planeBoostRequest = Math.max(0, window.planeBoostRequest - dt * 1.8);
      scrollVel *= 0.88;

      const climbPitch = Math.max(-0.26, Math.min(0.26, -smoothVY * 0.06));
      const turnBank = Math.max(-0.42, Math.min(0.42, -smoothVX * 0.055));
      const landingFlare = p > 0.88 ? 0.09 : 0;

      const targetRotY = gYaw + (skyWriteActive ? 0 : dragYaw + mouseNX * 0.18);
      const targetRotX = landingFlare + (skyWriteActive ? 0 : dragPitch + climbPitch + mouseNY * 0.08);
      const targetRotZ = turnBank - mouseNX * 0.08 + Math.sin(t * 1.3) * 0.04 + window.planeWingDip * 0.34;

      smoothRotY += (targetRotY - smoothRotY) * 0.09;
      smoothRotX += (targetRotX - smoothRotX) * 0.09;
      smoothRotZ += (targetRotZ - smoothRotZ) * 0.09;
      planeRoot.rotation.set(smoothRotX, smoothRotY, smoothRotZ);

      if (isRolling) {
        barrelRollProgress += dt / 0.92;
        if (barrelRollProgress >= 1) { isRolling = false; rollPivot.rotation.z = 0; }
        else {
          const e = barrelRollProgress * barrelRollProgress * (3 - 2 * barrelRollProgress);
          rollPivot.rotation.z = e * Math.PI * 2;
        }
      }

      const rpmBoost = 1 + Math.min(2.6, Math.abs(scrollVel) * 0.08 + Math.abs(smoothVX) * 0.18) + window.planeBoostRequest * 1.8;
      propGroup.rotation.z += dt * 16 * rpmBoost;
      propBlurDisc.rotation.z -= dt * 9 * rpmBoost;
      propBlurDisc.material.opacity = Math.min(0.88, 0.44 + rpmBoost * 0.18);

      ears.forEach((e, idx) => { e.pivot.rotation.x = Math.sin(t * 10 * rpmBoost + idx) * 0.10; });
      scarfSegs.forEach((seg, idx) => {
        seg.position.y = Math.sin(t * 12 * rpmBoost - idx * 0.85) * (0.03 + idx * 0.014);
        seg.rotation.x = Math.cos(t * 12 * rpmBoost - idx * 0.85) * 0.18;
      });

      puffTimer -= dt;
      if (puffTimer <= 0) {
        puffTimer = window.planeBoostRequest > 0.2 ? 0.045 : 0.14;
        tailWorld.set(0, 0.04, -1.82).applyMatrix4(planeRoot.matrixWorld);
        emitPuff(tailWorld, window.planeBoostRequest > 0.2 ? 1.35 : 0.9, 1);
      }
    }

    // Animate waving airshow tow banner ripple
    if (bannerGroup.visible) {
      bannerScroll += dt * 110;
      paintBanner();
      const bannerSpeed = isLooping ? 2.2 : 1.0;
      const fArr = bannerFrontGeo.attributes.position.array;
      const bArr = bannerBackGeo.attributes.position.array;
      for (let i = 0; i < fArr.length; i += 3) {
        const distFromPole = Math.max(0, (BANNER_W / 2 - fArr[i + 2]));
        const wave = Math.sin(t * 8.5 * bannerSpeed - distFromPole * 2.8) * (0.05 * (distFromPole / BANNER_W + 0.15));
        fArr[i] = baseXFront[i] + wave;
        bArr[i] = baseXBack[i] + wave;
      }
      bannerFrontGeo.attributes.position.needsUpdate = true;
      bannerBackGeo.attributes.position.needsUpdate = true;
    }

    // Animate Contrail Puffs
    puffs.forEach((pf) => {
      if (!pf.mesh.visible) return;
      pf.life += dt;
      if (pf.life >= pf.maxLife) { pf.mesh.visible = false; return; }
      const frac = pf.life / pf.maxLife;
      pf.mesh.position.x += pf.vx * dt;
      pf.mesh.position.y += pf.vy * dt;
      pf.mesh.position.z += pf.vz * dt;
      pf.mesh.scale.addScalar(dt * 0.42);
      pf.mesh.material.opacity = (1 - frac) * 0.52;
    });

    // Animate Skywriting Cloud-Puff Sprites (soft grow, gentle drift & dissipate)
    for (let si = skyPuffs.length - 1; si >= 0; si--) {
      const sp = skyPuffs[si];
      if (!sp.spawned) continue;
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        scene.remove(sp.mesh);
        sp.mesh.material.dispose();
        skyPuffs.splice(si, 1);
        continue;
      }
      const grow = Math.min(1, sp.age / 0.24);
      const expand = 1 + (sp.age / sp.maxAge) * 0.12;
      sp.mesh.scale.setScalar(sp.targetScale * grow * expand);
      sp.mesh.position.y += dt * 0.04;
      sp.mesh.position.x += dt * 0.02;
      sp.mesh.material.opacity = sp.alpha * Math.min(1, (sp.maxAge - sp.age) / 1.5);
    }

    // Animate Falling Interactive Parachute Crates
    for (let ci = activeChutes.length - 1; ci >= 0; ci--) {
      const ch = activeChutes[ci];
      if (ch.popped) { activeChutes.splice(ci, 1); continue; }
      const floor = window.innerHeight - 80;
      if (ch.y < floor) ch.y = Math.min(floor, ch.y + ch.speed * dt);
      else ch.landed += dt;
      ch.el.style.top = `${ch.y}px`;
      if (ch.landed > 4) {
        ch.el.remove();
        activeChutes.splice(ci, 1);
      }
    }

    // Sync 2D Speech Bubble cleanly right above the 3D Biplane
    if (bubbleTimer > 0 && bubbleEl) {
      bubbleTimer -= dt;
      projVec.copy(planeRoot.position);
      projVec.y += 1.35 * planeRoot.scale.y;
      projVec.project(camera);
      const bx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
      const by = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
      bubbleEl.style.transform = `translate3d(${Math.round(bx - bubbleEl.offsetWidth / 2)}px, ${Math.round(by - 28)}px, 0) scale(1)`;
      if (bubbleTimer <= 0) bubbleEl.classList.remove("show");
    }

    renderer.render(scene, camera);
  }
  animate();
}
