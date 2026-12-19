import { setMetronomeEnabled, stopPlayback } from "./finger-reader.js";
import { $, $$ } from "../utils/dom.js";

const BPM_MIN = 50;
const BPM_MAX = 140;
const BPM_STEP = 1;
const TEMPO_MARKINGS = [
  { max: 59, name: "Lento" },
  { max: 65, name: "Larghetto" },
  { max: 75, name: "Adagio" },
  { max: 107, name: "Andante" },
  { max: 119, name: "Moderato" },
  { max: 140, name: "Allegro" },
];

// Navigation is the compatibility boundary for hash links and global actions.
let metronomeOn = true;

function updateBpmControl(value) {
  const bpm = Number(value);
  if (!Number.isInteger(bpm) || bpm < BPM_MIN || bpm > BPM_MAX) {
    throw new RangeError(`BPM fuera del rango previsto: ${value}`);
  }
  const marking = TEMPO_MARKINGS.find(({ max }) => bpm <= max);
  if (!marking) throw new RangeError(`BPM sin una indicación de tempo: ${value}`);

  $("#bpmValue").textContent = String(bpm);
  $("#bpmTempo").textContent = marking.name;
  $("#bpmDown").disabled = bpm === BPM_MIN;
  $("#bpmUp").disabled = bpm === BPM_MAX;
}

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
  const adjustBpm = (amount) => {
    const currentBpm = Number($("#bpmValue").textContent);
    const nextBpm = Math.max(BPM_MIN, Math.min(BPM_MAX, currentBpm + amount));
    updateBpmControl(nextBpm);
  };
  $("#bpmDown").addEventListener("click", () => adjustBpm(-BPM_STEP));
  $("#bpmUp").addEventListener("click", () => adjustBpm(BPM_STEP));
  updateBpmControl($("#bpmValue").textContent);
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
