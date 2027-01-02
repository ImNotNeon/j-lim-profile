var deckIndex = 0, deckCategory = null;
const deckCards = () => [...document.querySelectorAll("#projects-grid > article")];
function layoutDeck() {
  const cards = deckCards(), len = cards.length, grid = document.getElementById("projects-grid");
  deckIndex = len ? ((deckIndex % len) + len) % len : 0;
  const cw = cards[0]?.offsetWidth || 390;
  const spread = Math.max(cw * 0.28, Math.min(cw * 0.78, (grid.offsetWidth - cw * 0.64) / 4));
  cards.forEach((el, i) => {
    // shortest way round the loop, so the deck never runs out on either side
    let d = (i - deckIndex + len) % len;
    if (d > len / 2) d -= len;
    const a = Math.abs(d), hide = a > 2;
    el.style.transform = `translateX(calc(-50% + ${d * spread}px)) perspective(1000px) rotateY(${-Math.sign(d) * 18}deg) scale(${Math.max(0.5, 1 - a * 0.18)})`;
    el.style.opacity = hide ? 0 : 1 - a * 0.25;
    el.style.visibility = hide ? "hidden" : "visible";
    el.style.zIndex = 20 - a;
    el.classList.toggle("front", d === 0);
  });
  const n = document.getElementById("deck-count");
  if (n) n.textContent = len ? `${deckIndex + 1} / ${len}` : "0 / 0";
}
const deckIsAll = () => document.getElementById("projects-grid").classList.contains("all");
function toggleDeckView(btn) {
  const all = document.getElementById("projects-grid").classList.toggle("all");
  btn.textContent = all ? "🃏 Back to carousel" : "▦ See all";
  document.querySelectorAll(".deck-nav, .deck-help").forEach((el) => { el.hidden = all; });
  sizeDeck();
}
function sizeDeck() {
  const cards = deckCards();
  cards.forEach((el) => { el.style.height = "auto"; });
  if (deckIsAll()) return;
  const h = Math.max(0, ...cards.map((el) => el.offsetHeight));
  cards.forEach((el) => { el.style.height = h + "px"; });
  document.getElementById("projects-grid").style.height = h + 60 + "px";
  layoutDeck();
}
function deckStep(step) {
  const len = deckCards().length;
  if (len) deckIndex += step;
  layoutDeck();
}
(function initDeck() {
  const deck = document.getElementById("projects-grid");
  let startX = null, dragged = false, wheelAt = 0;
  deck.addEventListener("pointerdown", (e) => { if (deckIsAll()) return; startX = e.clientX; dragged = false; });
  addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { dragged = true; deckStep(dx < 0 ? 1 : -1); }
  });
  addEventListener("pointercancel", () => { startX = null; });
  deck.addEventListener("click", (e) => {
    const card = e.target.closest("article");
    if (!card || deckIsAll()) return;
    const i = deckCards().indexOf(card);
    if (dragged || i !== deckIndex) {
      e.stopPropagation();
      if (!dragged) { deckIndex = i; layoutDeck(); }
      dragged = false;
    }
  }, true);
  // scrolling over the middle card spins the loop; scrolling anywhere else moves the page
  deck.addEventListener("wheel", (e) => {
    if (e.ctrlKey || deckIsAll() || !e.target.closest("article.front")) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!delta) return;
    e.preventDefault();
    if (Math.abs(delta) > 8 && performance.now() - wheelAt > 380) { wheelAt = performance.now(); deckStep(Math.sign(delta)); }
  }, { passive: false });
  deck.addEventListener("keydown", (e) => {
    if (deckIsAll()) return;
    if (e.key === "ArrowRight") { e.preventDefault(); deckStep(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); deckStep(-1); }
    if (e.key === "Enter") deckCards()[deckIndex]?.click();
  });
  addEventListener("resize", sizeDeck);
  document.fonts?.ready.then(sizeDeck);
})();
