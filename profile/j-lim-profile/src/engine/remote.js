function toggleRC(open) {
  const on = document.getElementById("rc-panel").classList.toggle("open", open);
  document.getElementById("rc-open").setAttribute("aria-expanded", on);
  document.getElementById("rc-hint").hidden = true;
}
addEventListener("scroll", () => {
  document.body.classList.toggle("night", scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) > 0.62);
}, { passive: true });
addEventListener("keydown", (e) => { if (e.key === "Escape") toggleRC(false); });
