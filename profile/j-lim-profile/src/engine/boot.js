// =========================================================================
// 7. BOOTSTRAP ON WINDOW LOAD
// =========================================================================
(function boot() {
  initDogCursor();
  generateStars();
  generateClouds();
  renderFilters();
  renderProjects();
  renderSkills();
  renderJourneyTabs();
  renderJourneyList();
  initFlyInObserver();
  initStampObserver();
  positionRouteWaypoints();
  updateSkyAndRoute();
  initPilotWindow();
  initAviatorScene();
  setTimeout(() => window.sayPlane("Woof! Click me to roll!"), 900);
})();
