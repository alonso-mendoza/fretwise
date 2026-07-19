import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/fretboard.css";

import { playPitchClassSequence, playTone } from "./audio/audio-engine.js";
import { Fretboard } from "./components/fretboard.js";
import { CHORDS, generateChordPitchClasses } from "./theory/chords.js";
import { INTERVALS, calculateInterval } from "./theory/intervals.js";
import { getSharpNoteName, SHARP_NOTE_NAMES } from "./theory/notes.js";
import { SCALES, generateScalePitchClasses } from "./theory/scales.js";
import { frequencyAtFret, STANDARD_TUNING_HIGH_TO_LOW } from "./theory/tunings.js";

/** @template {HTMLElement} T @param {string} id @returns {T} */
function byId(id) {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Missing required element #${id}`);
  return /** @type {T} */ (found);
}

/** @param {HTMLElement} target @param {string} message @param {"neutral"|"good"|"bad"} [kind] */
function setStatus(target, message, kind = "neutral") {
  target.className = `status${kind === "neutral" ? "" : ` ${kind}`}`;
  target.textContent = message;
}

/** @param {HTMLElement} target @param {string} title @param {string} formula @param {ReadonlyArray<string>} notes */
function renderTheoryFormula(target, title, formula, notes) {
  const heading = document.createElement("strong");
  heading.textContent = title;
  target.replaceChildren(
    heading,
    document.createElement("br"),
    `Formula: ${formula}`,
    document.createElement("br"),
    `Notes: ${notes.join(" – ")}`,
  );
}

/** @param {HTMLElement} panel @param {number} selectedIndex */
function updateActiveChoice(panel, selectedIndex) {
  [...panel.querySelectorAll("button")].forEach((button, index) => {
    button.classList.toggle("active", index === selectedIndex);
    button.setAttribute("aria-pressed", String(index === selectedIndex));
  });
}

/** @param {HTMLSelectElement} select */
function addNoteOptions(select) {
  SHARP_NOTE_NAMES.forEach((name, pitchClass) => select.add(new Option(name, String(pitchClass))));
}

/** @template {{ name: string }} T @param {HTMLSelectElement} select @param {Readonly<Record<string, T>>} definitions */
function addDefinitionOptions(select, definitions) {
  Object.values(definitions).forEach((definition) => {
    const id = /** @type {T & { id: string }} */ (definition).id;
    select.add(new Option(definition.name, id));
  });
}

/** @param {number} length */
function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

/** @param {string} pageId @param {boolean} [moveFocus] */
function showPage(pageId, moveFocus = true) {
  const requested = document.getElementById(pageId);
  const page = requested?.classList.contains("page") ? requested : byId("home");
  document.querySelectorAll(".page").forEach((candidate) => {
    const active = candidate === page;
    candidate.toggleAttribute("hidden", !active);
    candidate.classList.toggle("active", active);
  });
  document.querySelectorAll(".nav-link").forEach((button) => {
    const active = button.getAttribute("data-page-link") === page.id;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (moveFocus) {
    window.scrollTo(0, 0);
    byId("main-content").focus({ preventScroll: true });
  }
}

document.querySelectorAll("[data-page-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const pageId = /** @type {HTMLElement} */ (link).dataset.pageLink ?? "home";
    if (window.location.hash === `#${pageId}`) showPage(pageId);
    else window.location.hash = pageId;
  });
});
window.addEventListener("hashchange", () => showPage(window.location.hash.slice(1) || "home"));
showPage(window.location.hash.slice(1) || "home", false);

// Fretboard learner
let learnerMode = "all";
const fretboardLearner = new Fretboard(byId("fretboard-learn"), {
  showNotes: true,
  onCellClick(cell) {
    if (learnerMode !== "hide") return;
    const isHidden = cell.button.classList.contains("empty");
    fretboardLearner.setCell(cell, isHidden ? "show" : "empty");
    if (isHidden) playTone(frequencyAtFret(STANDARD_TUNING_HIGH_TO_LOW[cell.stringIndex], cell.fret));
  },
});
byId("show-all").addEventListener("click", () => {
  learnerMode = "all";
  fretboardLearner.showWhere(() => true);
});
byId("hide-all").addEventListener("click", () => {
  learnerMode = "hide";
  fretboardLearner.clear();
});
byId("show-naturals").addEventListener("click", () => {
  learnerMode = "naturals";
  fretboardLearner.showWhere((cell) => !getSharpNoteName(cell.pitchClass).includes("♯"));
});

// Fretboard trainer
let assignedPitchClass = 0;
const notePanel = byId("note-panel");
SHARP_NOTE_NAMES.forEach((name, pitchClass) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `choice-button${pitchClass === 0 ? " active" : ""}`;
  button.textContent = name;
  button.setAttribute("aria-pressed", String(pitchClass === 0));
  button.addEventListener("click", () => {
    assignedPitchClass = pitchClass;
    updateActiveChoice(notePanel, pitchClass);
  });
  notePanel.append(button);
});
const fretboardTrainerStatus = byId("fretboard-status");
const fretboardTrainer = new Fretboard(byId("fretboard-train"), {
  onCellClick(cell) {
    const correct = cell.pitchClass === assignedPitchClass;
    fretboardTrainer.setCell(cell, correct ? "correct" : "wrong");
    setStatus(
      fretboardTrainerStatus,
      correct ? "Correct." : `This fret is ${getSharpNoteName(cell.pitchClass)}.`,
      correct ? "good" : "bad",
    );
    playTone(frequencyAtFret(STANDARD_TUNING_HIGH_TO_LOW[cell.stringIndex], cell.fret));
  },
});
byId("fretboard-reset").addEventListener("click", () => {
  fretboardTrainer.clear();
  setStatus(fretboardTrainerStatus, "Select a note, then choose a fret.");
});

// Interval learner
let intervalRoot = /** @type {number|null} */ (null);
let selectedIntervalIndex = 0;
const intervalPanel = byId("interval-panel");
const intervalStatus = byId("interval-status");
const intervalDetail = byId("interval-detail");
const intervalLearner = new Fretboard(byId("interval-learn"), {
  onCellClick(cell) {
    intervalRoot = cell.pitchClass;
    updateIntervalLearner();
    playTone(frequencyAtFret(STANDARD_TUNING_HIGH_TO_LOW[cell.stringIndex], cell.fret));
  },
});
INTERVALS.forEach((interval, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `choice-button${index === 0 ? " active" : ""}`;
  button.textContent = interval.shortName;
  button.title = `${interval.semitones} semitones`;
  button.setAttribute("aria-pressed", String(index === 0));
  button.addEventListener("click", () => {
    selectedIntervalIndex = index;
    updateActiveChoice(intervalPanel, index);
    updateIntervalLearner();
  });
  intervalPanel.append(button);
});

function updateIntervalLearner() {
  if (intervalRoot === null) return;
  const interval = INTERVALS[selectedIntervalIndex];
  const target = calculateInterval(intervalRoot, interval.semitones);
  intervalLearner.cells.forEach((cell) => {
    if (cell.pitchClass === target) intervalLearner.setCell(cell, "scale");
    else if (cell.pitchClass === intervalRoot) intervalLearner.setCell(cell, "root");
    else intervalLearner.setCell(cell, "empty");
  });
  setStatus(
    intervalStatus,
    `${interval.name} above ${getSharpNoteName(intervalRoot)} is ${getSharpNoteName(target)}.`,
    "good",
  );
  intervalDetail.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = `${interval.name} · ${interval.semitones} semitone${interval.semitones === 1 ? "" : "s"}`;
  const character = document.createElement("span");
  character.className = "muted-detail";
  character.textContent = `Typical character: ${interval.character}.`;
  intervalDetail.append(heading, document.createElement("br"), `${interval.function} ${interval.use}`, document.createElement("br"), character);
}

// Interval trainer
let intervalQuestion = { root: 0, semitones: 1, name: "m2" };
const intervalTrainerStatus = byId("interval-trainer-status");
const intervalTrainer = new Fretboard(byId("interval-train"), {
  onCellClick(cell) {
    const target = calculateInterval(intervalQuestion.root, intervalQuestion.semitones);
    const correct = cell.pitchClass === target;
    intervalTrainer.setCell(cell, correct ? "correct" : "wrong");
    setStatus(
      intervalTrainerStatus,
      correct ? "Correct." : `That is ${getSharpNoteName(cell.pitchClass)}.`,
      correct ? "good" : "bad",
    );
  },
});
function newIntervalQuestion() {
  const choices = INTERVALS.filter((interval) => interval.semitones > 0 && interval.semitones < 12);
  const interval = choices[randomIndex(choices.length)];
  intervalQuestion = { root: randomIndex(12), semitones: interval.semitones, name: interval.shortName };
  byId("interval-question").textContent = `Find the note a ${interval.shortName} above ${getSharpNoteName(intervalQuestion.root)}.`;
  intervalTrainer.clear();
  setStatus(intervalTrainerStatus, "Choose the correct note.");
}
byId("interval-new").addEventListener("click", newIntervalQuestion);
byId("interval-retry").addEventListener("click", () => {
  intervalTrainer.clear();
  setStatus(intervalTrainerStatus, "Try again.");
});
newIntervalQuestion();

// Scale learner
/** @type {HTMLSelectElement} */
const scaleRoot = byId("scale-root");
/** @type {HTMLSelectElement} */
const scaleType = byId("scale-type");
addNoteOptions(scaleRoot);
addDefinitionOptions(scaleType, SCALES);
const scaleLearner = new Fretboard(byId("scale-learn"), {
  onCellClick(cell) {
    playTone(frequencyAtFret(STANDARD_TUNING_HIGH_TO_LOW[cell.stringIndex], cell.fret));
  },
});
function updateScaleLearner() {
  const root = Number(scaleRoot.value);
  const scale = SCALES[scaleType.value];
  const pitchClasses = generateScalePitchClasses(root, scale);
  renderTheoryFormula(
    byId("scale-formula"),
    `${getSharpNoteName(root)} ${scale.name}`,
    scale.formula,
    pitchClasses.map(getSharpNoteName),
  );
  scaleLearner.highlightPitchClasses(pitchClasses, root, "scale");
}
scaleRoot.addEventListener("change", updateScaleLearner);
scaleType.addEventListener("change", updateScaleLearner);
byId("scale-play").addEventListener("click", () => {
  const scale = SCALES[scaleType.value];
  playPitchClassSequence(Number(scaleRoot.value), [...scale.semitones, 12]);
});
updateScaleLearner();

// Scale trainer
let scaleQuestion = { root: 0, scaleId: "major", step: 0 };
const scaleTrainerStatus = byId("scale-status");
const scaleTrainer = new Fretboard(byId("scale-train"), {
  onCellClick(cell) {
    const scale = SCALES[scaleQuestion.scaleId];
    const answers = generateScalePitchClasses(scaleQuestion.root, scale);
    if (cell.pitchClass === answers[scaleQuestion.step]) {
      scaleTrainer.setCell(cell, scaleQuestion.step === 0 ? "root" : "correct");
      scaleQuestion.step += 1;
      renderScaleSequence();
      setStatus(
        scaleTrainerStatus,
        scaleQuestion.step === answers.length ? "Scale complete." : "Correct. Continue.",
        "good",
      );
    } else {
      scaleTrainer.setCell(cell, "wrong");
      setStatus(scaleTrainerStatus, "Wrong pitch. Try again.", "bad");
      window.setTimeout(() => scaleTrainer.setCell(cell, "empty"), 650);
    }
  },
});
function renderScaleSequence() {
  const sequence = byId("scale-sequence");
  const answers = generateScalePitchClasses(scaleQuestion.root, SCALES[scaleQuestion.scaleId]);
  sequence.replaceChildren(...answers.map((pitchClass, index) => {
    const step = document.createElement("div");
    step.className = `sequence-step${index < scaleQuestion.step ? " done" : ""}`;
    step.textContent = index < scaleQuestion.step ? getSharpNoteName(pitchClass) : String(index + 1);
    return step;
  }));
}
function newScaleQuestion() {
  const scaleIds = Object.keys(SCALES);
  scaleQuestion = { root: randomIndex(12), scaleId: scaleIds[randomIndex(scaleIds.length)], step: 0 };
  byId("scale-question").textContent = `Build ${getSharpNoteName(scaleQuestion.root)} ${SCALES[scaleQuestion.scaleId].name} in ascending order.`;
  scaleTrainer.clear();
  renderScaleSequence();
  setStatus(scaleTrainerStatus, "Select the root first.");
}
byId("scale-new").addEventListener("click", newScaleQuestion);
byId("scale-retry").addEventListener("click", () => {
  scaleQuestion.step = 0;
  scaleTrainer.clear();
  renderScaleSequence();
  setStatus(scaleTrainerStatus, "Select the root first.");
});
newScaleQuestion();

// Chord learner
/** @type {HTMLSelectElement} */
const chordRoot = byId("chord-root");
/** @type {HTMLSelectElement} */
const chordType = byId("chord-type");
addNoteOptions(chordRoot);
addDefinitionOptions(chordType, CHORDS);
const chordLearner = new Fretboard(byId("chord-learn"), {
  onCellClick(cell) {
    playTone(frequencyAtFret(STANDARD_TUNING_HIGH_TO_LOW[cell.stringIndex], cell.fret));
  },
});
function updateChordLearner() {
  const root = Number(chordRoot.value);
  const chord = CHORDS[chordType.value];
  const pitchClasses = generateChordPitchClasses(root, chord);
  renderTheoryFormula(
    byId("chord-formula"),
    `${getSharpNoteName(root)} ${chord.name}`,
    chord.formula,
    pitchClasses.map(getSharpNoteName),
  );
  chordLearner.highlightPitchClasses(pitchClasses, root, "chord");
}
chordRoot.addEventListener("change", updateChordLearner);
chordType.addEventListener("change", updateChordLearner);
byId("chord-play").addEventListener("click", () => {
  const chord = CHORDS[chordType.value];
  playPitchClassSequence(Number(chordRoot.value), chord.semitones, { together: true });
});
updateChordLearner();

// Chord trainer
let chordQuestion = { root: 0, chordId: "major" };
/** @type {Map<number, import("./components/fretboard.js").FretboardCell>} */
const selectedChordCells = new Map();
const chordTrainerStatus = byId("chord-status");
const chordTrainer = new Fretboard(byId("chord-train"), {
  onCellClick(cell) {
    const existing = selectedChordCells.get(cell.pitchClass);
    if (existing) {
      chordTrainer.setCell(existing, "empty");
      selectedChordCells.delete(cell.pitchClass);
      return;
    }
    selectedChordCells.set(cell.pitchClass, cell);
    chordTrainer.setCell(cell, "selected");
  },
});
function resetChordSelection(message = "Select one fret for each distinct chord tone.") {
  selectedChordCells.clear();
  chordTrainer.clear();
  setStatus(chordTrainerStatus, message);
}
function newChordQuestion() {
  const chordIds = Object.keys(CHORDS);
  chordQuestion = { root: randomIndex(12), chordId: chordIds[randomIndex(chordIds.length)] };
  byId("chord-question").textContent = `Select the distinct notes in ${getSharpNoteName(chordQuestion.root)} ${CHORDS[chordQuestion.chordId].name}.`;
  resetChordSelection();
}
byId("chord-new").addEventListener("click", newChordQuestion);
byId("chord-reset").addEventListener("click", () => resetChordSelection());
byId("chord-check").addEventListener("click", () => {
  const answers = new Set(generateChordPitchClasses(chordQuestion.root, CHORDS[chordQuestion.chordId]));
  const correct = answers.size === selectedChordCells.size && [...answers].every((pitchClass) => selectedChordCells.has(pitchClass));
  for (const [pitchClass, cell] of selectedChordCells) {
    chordTrainer.setCell(cell, answers.has(pitchClass) ? "correct" : "wrong");
  }
  setStatus(
    chordTrainerStatus,
    correct
      ? `Correct: ${[...answers].map(getSharpNoteName).join(" – ")}`
      : `Not yet. Selected: ${[...selectedChordCells.keys()].map(getSharpNoteName).join(" – ") || "none"}`,
    correct ? "good" : "bad",
  );
});
newChordQuestion();

// Rhythm lab
/** @type {HTMLInputElement} */
const bpm = byId("bpm");
/** @type {HTMLOutputElement} */
const bpmValue = byId("bpm-value");
const beatLight = byId("beat-light");
const metronomeToggle = byId("metronome-toggle");
let metronomeTimer = /** @type {number|null} */ (null);
let metronomeStep = 0;
bpm.addEventListener("input", () => {
  bpmValue.textContent = bpm.value;
  if (metronomeTimer !== null) {
    stopMetronome();
    startMetronome();
  }
  if (patternTimer !== null) {
    stopPattern();
    startPattern();
  }
});
function metronomeTick() {
  beatLight.classList.add("flash");
  playTone(metronomeStep % 4 ? 850 : 1100, 0.05, 0, 0.07);
  window.setTimeout(() => beatLight.classList.remove("flash"), 90);
  metronomeStep += 1;
}
function startMetronome() {
  metronomeTick();
  metronomeTimer = window.setInterval(metronomeTick, 60000 / Number(bpm.value));
  metronomeToggle.textContent = "Stop";
  byId("metronome-status").textContent = `Metronome running at ${bpm.value} BPM.`;
}
function stopMetronome() {
  if (metronomeTimer !== null) window.clearInterval(metronomeTimer);
  metronomeTimer = null;
  metronomeToggle.textContent = "Start";
  byId("metronome-status").textContent = "Metronome stopped.";
}
metronomeToggle.addEventListener("click", () => {
  if (metronomeTimer === null) startMetronome();
  else stopMetronome();
});

const rhythmGrid = byId("rhythm-grid");
const patternToggle = byId("pattern-toggle");
const rhythmLabels = ["1", "&", "2", "&", "3", "&", "4", "&"];
let pattern = [true, false, true, false, true, false, true, false];
let patternTimer = /** @type {number|null} */ (null);
let patternStep = 0;
function renderPattern() {
  rhythmGrid.replaceChildren(...rhythmLabels.map((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `beat${pattern[index] ? " on" : ""}`;
    button.textContent = label;
    button.setAttribute("aria-label", `${index % 2 === 0 ? "Beat" : "And after beat"} ${Math.floor(index / 2) + 1}, ${pattern[index] ? "active" : "inactive"}`);
    button.setAttribute("aria-pressed", String(pattern[index]));
    button.addEventListener("click", () => {
      pattern[index] = !pattern[index];
      renderPattern();
    });
    return button;
  }));
}
function patternTick() {
  if (pattern[patternStep]) playTone(patternStep % 2 ? 520 : 650, 0.05, 0, 0.07);
  patternStep = (patternStep + 1) % 8;
}
function startPattern() {
  patternTick();
  patternTimer = window.setInterval(patternTick, 30000 / Number(bpm.value));
  patternToggle.textContent = "Stop pattern";
  byId("pattern-status").textContent = "Pattern playing.";
}
function stopPattern() {
  if (patternTimer !== null) window.clearInterval(patternTimer);
  patternTimer = null;
  patternToggle.textContent = "Play pattern";
  byId("pattern-status").textContent = "Pattern stopped.";
}
patternToggle.addEventListener("click", () => {
  if (patternTimer === null) startPattern();
  else stopPattern();
});
byId("pattern-clear").addEventListener("click", () => {
  pattern = Array(8).fill(false);
  renderPattern();
});
renderPattern();
