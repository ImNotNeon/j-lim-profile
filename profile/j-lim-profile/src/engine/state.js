// =========================================================================
// 1. CV, PORTFOLIO & PROJECT DATA (Synced to Latest Resume & Builds)
// =========================================================================












// Global State
let activeCategory = "All";
let activeJourneyTab = "All";
let pinnedSkill = null;
let hoveredSkill = null;
let dogCursorEnabled = true;
let flightMode = "autopilot"; // "autopilot" | "roam" | "follow"
let activeModalProject = null;
let modalViewportMode = "desktop";
let seatingDemoGuests = [
  { name: "Alice Santos", table: "T-01", seats: 2, checkedIn: true },
  { name: "Miguel Tan", table: "T-01", seats: 1, checkedIn: false },
  { name: "Bea Villanueva", table: "T-02", seats: 2, checkedIn: true },
  { name: "Ken Ong", table: "T-03", seats: 2, checkedIn: false },
  { name: "Chloe Lim", table: "T-03", seats: 1, checkedIn: true }
];
let rsvpDemoCount = 142;

// Shared 3D hooks (bound inside initAviatorScene)
window.planeWingDip = 0;
window.planeBoostRequest = 0;
window.triggerBarrelRoll = () => {};
window.triggerLoopDeLoop = () => {};
window.triggerAirdrop = () => {};
window.triggerSkywrite = () => {};
window.toggleTowBanner = () => {};
window.updateBannerMessage = () => {};
window.resetCustomRotation = () => {};
window.cycleFlightMode = () => {};
window.sayPlane = () => {};
window.toggleWindowShade = () => {};
window.resetPilotPhoto = () => {};
