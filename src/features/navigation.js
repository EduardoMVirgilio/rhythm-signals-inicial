import { setMetronomeEnabled, stopPlayback } from "./finger-reader.js";
import { $, $$ } from "../utils/dom.js";

// Navigation is the compatibility boundary for hash links and global actions.
let metronomeOn = true;

export function showTab(name) {
  if (name === "dedos") name = "lectura";
  if (name !== "senas" && name !== "lectura") name = "senas";
  if (name !== "lectura") stopPlayback();

  ["senas", "lectura"].forEach((tabName) => {
    const selected = tabName === name;
    $(`#p-${tabName}`).hidden = !selected;
    $(`#ctl-${tabName}`).hidden = !selected;
    $(`#t-${tabName}`).setAttribute("aria-selected", String(selected));
    $(`#t-${tabName}`).tabIndex = selected ? 0 : -1;
  });

  history.replaceState(null, "", `#${name}`);
  window.scrollTo(0, 0);
}

export function initNavigation() {
  $("#bpm").addEventListener("input", (event) => {
    $("#bpmOut").textContent = event.target.value;
    event.target.setAttribute(
      "aria-valuetext",
      `${event.target.value} pulsos por minuto`,
    );
  });
  $("#metro").addEventListener("click", (event) => {
    metronomeOn = !metronomeOn;
    event.currentTarget.setAttribute("aria-pressed", String(metronomeOn));
    setMetronomeEnabled(metronomeOn);
  });
  $("#stopBtn").addEventListener("click", stopPlayback);
  $("#printBtn").addEventListener("click", () => {
    stopPlayback();
    window.print();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") stopPlayback();
  });

  $$(".tab").forEach((tab) => {
    tab.addEventListener("click", () => showTab(tab.dataset.tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const tabs = $$(".tab");
      const current = tabs.indexOf(tab);
      let next = current;
      if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      showTab(tabs[next].dataset.tab);
      tabs[next].focus();
    });
  });

  showTab(location.hash.slice(1));
}
