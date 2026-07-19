import { getSharpNoteName } from "../theory/notes.js";
import { STANDARD_TUNING_HIGH_TO_LOW, noteAtFret } from "../theory/tunings.js";

/** @typedef {"empty"|"show"|"root"|"scale"|"chord"|"correct"|"wrong"|"selected"|"inactive"} CellState */
/** @typedef {{ button: HTMLButtonElement, stringIndex: number, fret: number, pitchClass: number, stringLabel: string }} FretboardCell */

/**
 * Pure row model used by the renderer and tests.
 * @param {ReadonlyArray<import("../theory/tunings.js").TuningString>} tuning
 * @param {number} fretCount
 */
export function createFretboardModel(tuning, fretCount) {
  return tuning.map((string, stringIndex) => ({
    string,
    stringIndex,
    frets: Array.from({ length: fretCount + 1 }, (_, fret) => ({
      fret,
      pitchClass: noteAtFret(string, fret),
    })),
  }));
}

export class Fretboard {
  /**
   * @param {HTMLElement} container
   * @param {{ tuning?: ReadonlyArray<import("../theory/tunings.js").TuningString>, fretCount?: number, showNotes?: boolean, onCellClick?: (cell: FretboardCell) => void }} [options]
   */
  constructor(container, options = {}) {
    this.container = container;
    this.tuning = options.tuning ?? STANDARD_TUNING_HIGH_TO_LOW;
    this.fretCount = options.fretCount ?? 12;
    this.onCellClick = options.onCellClick ?? (() => {});
    /** @type {FretboardCell[]} */
    this.cells = [];
    this.render(options.showNotes ?? false);
  }

  /** @param {boolean} showNotes */
  render(showNotes) {
    this.container.replaceChildren();
    const shell = document.createElement("div");
    shell.className = "fretboard-shell";
    const toolbar = document.createElement("div");
    toolbar.className = "fretboard-toolbar";
    const orientation = document.createElement("span");
    orientation.textContent = "Player view · high e on top";
    const scrollHint = document.createElement("span");
    scrollHint.className = "scroll-hint";
    scrollHint.textContent = "Scroll to explore →";
    toolbar.append(orientation, scrollHint);

    const viewport = document.createElement("div");
    viewport.className = "fretboard-scroll";
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Interactive guitar fretboard. Scroll horizontally for more frets.");

    const board = document.createElement("div");
    board.className = "fretboard";
    board.style.setProperty("--fret-columns", String(this.fretCount + 1));

    createFretboardModel(this.tuning, this.fretCount).forEach(({ string, stringIndex, frets }) => {
      const label = document.createElement("div");
      label.className = "string-label";
      label.textContent = string.label;
      label.setAttribute("aria-hidden", "true");
      board.append(label);

      frets.forEach(({ fret, pitchClass }) => {
        const fretElement = document.createElement("div");
        fretElement.className = `fret${fret === 0 ? " open-fret" : ""}`;
        fretElement.style.setProperty("--string-weight", `${1 + stringIndex * 0.34}px`);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "fret-button";
        const position = fret === 0 ? "open string" : `fret ${fret}`;
        button.dataset.string = String(stringIndex);
        button.dataset.fret = String(fret);
        button.dataset.pitchClass = String(pitchClass);
        button.dataset.baseLabel = `${string.label} string, ${position}`;
        const cell = { button, stringIndex, fret, pitchClass, stringLabel: string.label };
        button.addEventListener("click", () => this.onCellClick(cell));
        fretElement.append(button);
        board.append(fretElement);
        this.cells.push(cell);
        this.setCell(cell, showNotes ? "show" : "empty");
      });
    });

    const numbers = document.createElement("div");
    numbers.className = "fret-numbers";
    numbers.style.setProperty("--fret-columns", String(this.fretCount + 1));
    numbers.append(document.createElement("div"));
    for (let fret = 0; fret <= this.fretCount; fret += 1) {
      const number = document.createElement("div");
      number.className = fret === 12 ? "double-marker" : [3, 5, 7, 9].includes(fret) ? "single-marker" : "";
      number.textContent = fret === 0 ? "open" : String(fret);
      numbers.append(number);
    }
    viewport.append(board, numbers);
    shell.append(toolbar, viewport);
    this.container.append(shell);
  }

  /** @param {FretboardCell} cell @param {CellState} state @param {string} [label] */
  setCell(cell, state, label) {
    const shownLabel = label ?? getSharpNoteName(cell.pitchClass);
    cell.button.className = `fret-button ${state}`;
    const isVisible = state !== "empty" && state !== "inactive";
    cell.button.textContent = isVisible ? shownLabel : "";
    cell.button.setAttribute(
      "aria-label",
      `${cell.button.dataset.baseLabel}${isVisible ? `, ${shownLabel}, ${state}` : ""}`,
    );
    cell.button.setAttribute("aria-pressed", state === "selected" ? "true" : "false");
    cell.button.disabled = state === "inactive";
  }

  clear() {
    this.cells.forEach((cell) => this.setCell(cell, "empty"));
  }

  /** @param {(cell: FretboardCell) => boolean} predicate @param {CellState} state */
  showWhere(predicate, state = "show") {
    this.cells.forEach((cell) => this.setCell(cell, predicate(cell) ? state : "empty"));
  }

  /** @param {ReadonlyArray<number>} pitchClasses @param {number} rootPitchClass @param {CellState} state */
  highlightPitchClasses(pitchClasses, rootPitchClass, state) {
    this.cells.forEach((cell) => {
      if (!pitchClasses.includes(cell.pitchClass)) {
        this.setCell(cell, "empty");
      } else {
        this.setCell(cell, cell.pitchClass === rootPitchClass ? "root" : state);
      }
    });
  }
}
