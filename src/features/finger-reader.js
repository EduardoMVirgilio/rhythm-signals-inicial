import { ACCENT, CELLS, FINGER, INK, ROUTINES, SUB } from "../data/finger-data.js";
import { $, $$ } from "../utils/dom.js";
import { handSVG } from "../utils/svg.js";

// Feature-owned playback state keeps audio, visual timing and laboratory controls together.
const ICON_PLAY =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z"/></svg>';
const ICON_STOP =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';

let audioContext = null;
let metronomeOn = true;
let timer = null;
let playing = null;
let labTwoHands = true;
const lab1 = [1, 0, 0, 1];
const lab2 = [1, 0, 1, 0];

function sentence(value) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playHit(hand, downbeat) {
  const context = getAudioContext();
  const start = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.connect(gain);
  gain.connect(context.destination);
  const mode = $("#sound").value;

  if (mode === "clave") {
    const frequency = hand === 1 ? (downbeat ? 1150 : 980) : 640;
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.7, start + 0.04);
    gain.gain.setValueAtTime(0.35, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.055);
    oscillator.start(start);
    oscillator.stop(start + 0.06);
  } else if (mode === "conga") {
    const frequency = hand === 1 ? 260 : 145;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.55, start + 0.12);
    gain.gain.setValueAtTime(0.45, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
    oscillator.start(start);
    oscillator.stop(start + 0.15);
  } else {
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(hand === 1 ? 880 : 520, start);
    gain.gain.setValueAtTime(0.25, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.07);
    oscillator.start(start);
    oscillator.stop(start + 0.08);
  }
}

function playMetronomeClick(firstBeat) {
  if (!metronomeOn) return;
  const context = getAudioContext();
  const start = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(firstBeat ? 1500 : 1000, start);
  gain.gain.setValueAtTime(0.05, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + 0.025);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.03);
}

function setPlaybackUI() {
  $$("[data-play]").forEach((button) => {
    const isPlaying = button.dataset.play === playing;
    const cardTitle =
      button.closest("[data-card]")?.querySelector("header")?.textContent.trim() ||
      "laboratorio";
    button.innerHTML =
      (isPlaying ? ICON_STOP : ICON_PLAY) +
      (isPlaying ? "Detener" : "Reproducir");
    button.setAttribute("aria-pressed", String(isPlaying));
    button.setAttribute(
      "aria-label",
      isPlaying
        ? `Detener reproducción de ${cardTitle}`
        : `Reproducir ${cardTitle}`,
    );
  });
  $$("[data-card]").forEach((card) =>
    card.classList.toggle("playing", card.dataset.card === playing),
  );
  $("#stopBtn").hidden = !playing;
  const status = $("#playbackStatus");
  if (status) {
    status.textContent = playing ? "Reproducción iniciada." : "Reproducción detenida.";
  }
}

export function stopPlayback() {
  clearTimeout(timer);
  timer = null;
  playing = null;
  setPlaybackUI();
  paintAll();
}

export function setMetronomeEnabled(enabled) {
  metronomeOn = enabled;
}

function startLoop(id, getBeats, { sequenceHands = false } = {}) {
  if (playing === id) {
    stopPlayback();
    return;
  }

  stopPlayback();
  playing = id;
  getAudioContext();
  setPlaybackUI();

  let step = 0;
  let next = performance.now();

  const tick = () => {
    if (playing !== id) return;
    const { h1, h2 } = getBeats();
    const stepsPerHand = h1.length * 4;
    const sequentialHands = Boolean(sequenceHands && h2);
    const hand =
      sequentialHands && Math.floor(step / stepsPerHand) % 2 === 1 ? 2 : 1;
    const handStep = sequentialHands ? step % stepsPerHand : step;
    const beat = Math.floor(handStep / 4) % h1.length;
    const subdivision = handStep % 4;

    if (subdivision === 0) playMetronomeClick(beat === 0);
    if (sequentialHands) {
      const pattern = hand === 1 ? h1[beat] : h2[beat];
      if (pattern && pattern[subdivision]) playHit(hand, subdivision === 0);
    } else {
      if (h1[beat][subdivision]) playHit(1, subdivision === 0);
      if (h2 && h2[beat] && h2[beat][subdivision]) playHit(2, subdivision === 0);
    }
    paint(id, beat, subdivision, sequentialHands ? hand : null);

    step = (step + 1) % (stepsPerHand * (sequentialHands ? 2 : 1));
    next += 60000 / +$("#bpm").value / 4;
    timer = setTimeout(tick, Math.max(0, next - performance.now()));
  };
  tick();
}

function renderCells() {
  $("#cells").innerHTML = CELLS.map(
    (cell) => `
      <article class="card cell" data-card="cell-${cell.id}">
        <header><span>${cell.id}</span>${sentence(cell.name)}</header>
        <div class="row">
          <div class="hand" id="hand-cell-${cell.id}">${handSVG(cell.pattern)}</div>
          <div class="info">
            <p class="phon mono">${cell.phon}</p>
            <p class="use">${cell.use}</p>
            <button type="button" class="btn sm no-print" data-play="cell-${cell.id}"></button>
          </div>
        </div>
      </article>`,
  ).join("");

  $$("#cells [data-play]").forEach((button) => {
    const cell = CELLS.find((item) => `cell-${item.id}` === button.dataset.play);
    button.addEventListener("click", () =>
      startLoop(button.dataset.play, () => ({ h1: [cell.pattern], h2: null })),
    );
  });
}

function renderRoutines() {
  const beatsHTML = (routine, hand) =>
    (hand === 1 ? routine.beats1 : routine.beats2)
      .map(
        (beats, index) => `
          <div class="beat">
            <span>Tiempo ${index + 1}</span>
            <div class="hand" id="hand-${routine.id}-${hand}-${index}">${handSVG(beats)}</div>
          </div>`,
      )
      .join("");

  $("#routines").innerHTML = ROUTINES.map(
    (routine) => `
      <article class="card routine" data-card="${routine.id}">
        <header>
          <div>
            <h3>${routine.title.replace(/^EJERCICIO (\d+):\s*/, "$1. ")}</h3>
            <p>${routine.level} · ${routine.style} · ${routine.hands === 2 ? "2 manos" : "1 mano"}</p>
          </div>
          <button type="button" class="btn sm no-print" data-play="${routine.id}"></button>
        </header>
        <div class="body">
          ${routine.hands === 2 ? '<p class="label">Mano 1 (derecha)</p>' : ""}
          <div class="beats">${beatsHTML(routine, 1)}</div>
          ${routine.beats2 ? `<p class="label">Mano 2 (izquierda)</p><div class="beats">${beatsHTML(routine, 2)}</div>` : ""}
        </div>
      </article>`,
  ).join("");

  $$("#routines [data-play]").forEach((button) => {
    const routine = ROUTINES.find((item) => item.id === button.dataset.play);
    button.addEventListener("click", () =>
      startLoop(routine.id, () => ({ h1: routine.beats1, h2: routine.beats2 || null })),
    );
  });
}

function paint(id, beat, subdivision, activeHand = null) {
  if (id.startsWith("cell-")) {
    const cell = CELLS.find((item) => `cell-${item.id}` === id);
    $(`#hand-${id}`).innerHTML = handSVG(cell.pattern, subdivision);
  } else if (id === "lab") {
    $$("#labPads1 .pad").forEach((pad, index) =>
      pad.classList.toggle(
        "now",
        index === subdivision && (activeHand === null || activeHand === 1),
      ),
    );
    $$("#labPads2 .pad").forEach((pad, index) =>
      pad.classList.toggle(
        "now",
        labTwoHands &&
          index === subdivision &&
          (activeHand === null || activeHand === 2),
      ),
    );
  } else {
    const routine = ROUTINES.find((item) => item.id === id);
    routine.beats1.forEach((beats, index) => {
      $(`#hand-${id}-1-${index}`).innerHTML = handSVG(
        beats,
        index === beat ? subdivision : -1,
        ACCENT,
      );
    });
    if (routine.beats2) {
      routine.beats2.forEach((beats, index) => {
        $(`#hand-${id}-2-${index}`).innerHTML = handSVG(
          beats,
          index === beat ? subdivision : -1,
          INK,
        );
      });
    }
  }
}

function paintAll() {
  CELLS.forEach((cell) => {
    $(`#hand-cell-${cell.id}`).innerHTML = handSVG(cell.pattern);
  });
  ROUTINES.forEach((routine) => {
    routine.beats1.forEach((beats, index) => {
      $(`#hand-${routine.id}-1-${index}`).innerHTML = handSVG(beats);
    });
    if (routine.beats2) {
      routine.beats2.forEach((beats, index) => {
        $(`#hand-${routine.id}-2-${index}`).innerHTML = handSVG(beats);
      });
    }
  });
  $$(".pad.now").forEach((pad) => pad.classList.remove("now"));
}

function renderLab() {
  const patternText = (pattern) =>
    pattern.map((value, index) => (value ? SUB[index] : "-")).join(" ");

  $("#labTxt1").textContent = patternText(lab1);
  $("#labTxt2").textContent = patternText(lab2);
  $("#labHand2").hidden = !labTwoHands;
  $("#mode1").setAttribute("aria-pressed", String(!labTwoHands));
  $("#mode2").setAttribute("aria-pressed", String(labTwoHands));

  const pads = (pattern, hand) =>
    pattern
      .map(
        (active, index) => `
          <button type="button" class="pad" aria-pressed="${!!active}" aria-label="Mano ${hand}, ${FINGER[index]}: ${active ? "golpe activo" : "silencio"}" data-hand="${hand}" data-i="${index}">
            <b>${SUB[index]}</b><small>${FINGER[index]}</small>
          </button>`,
      )
      .join("");

  $("#labPads1").innerHTML = pads(lab1, 1);
  $("#labPads2").innerHTML = pads(lab2, 2);
}

export function initFingerReader() {
  $("#refHand").innerHTML = handSVG([1, 1, 1, 1]);
  $(".lab").addEventListener("click", (event) => {
    const pad = event.target.closest(".pad");
    if (!pad) return;
    const pattern = pad.dataset.hand === "1" ? lab1 : lab2;
    const index = +pad.dataset.i;
    pattern[index] = pattern[index] ? 0 : 1;
    renderLab();
  });
  $("#mode1").addEventListener("click", () => {
    labTwoHands = false;
    renderLab();
  });
  $("#mode2").addEventListener("click", () => {
    labTwoHands = true;
    renderLab();
  });
  $("#labPlay").addEventListener("click", () =>
    startLoop("lab", () => ({
      h1: [lab1],
      h2: labTwoHands ? [lab2] : null,
    }), { sequenceHands: true }),
  );

  renderLab();
  renderCells();
  renderRoutines();
  setPlaybackUI();
}
