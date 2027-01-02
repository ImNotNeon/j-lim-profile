// The animation code (plane, sky, deck, modal). It is plain JavaScript that shares
// global variables, so each file is loaded as a normal script, in this order,
// after React has put the page on screen. You rarely need to edit these.
import state from "./state.js?raw";
import previews from "./previews.js?raw";
import render from "./render.js?raw";
import deck from "./deck.js?raw";
import modal from "./modal.js?raw";
import sky from "./sky.js?raw";
import plane3d from "./plane3d.js?raw";
import remote from "./remote.js?raw";
import boot from "./boot.js?raw";

export function startEngine(data) {
  if (window.__engineStarted) return; // StrictMode runs effects twice
  window.__engineStarted = true;
  Object.assign(window, data);
  [state, previews, render, deck, modal, sky, plane3d, remote, boot].forEach((code) => {
    const script = document.createElement("script");
    script.textContent = code;
    document.body.appendChild(script);
  });
}
