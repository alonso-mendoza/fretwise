/**
 * @typedef {"A"|"B"|"C"|"D"|"E"|"F"|"G"} NoteLetter
 * @typedef {"flat"|"natural"|"sharp"} Accidental
 * @typedef {{ pitchClass: number, letter: NoteLetter, accidental: Accidental, displayName: string }} Note
 */

export const SHARP_NOTE_NAMES = Object.freeze([
  "C", "C♯", "D", "D♯", "E", "F",
  "F♯", "G", "G♯", "A", "A♯", "B",
]);

/** The 15 conventional major keys, from seven flats through seven sharps. */
export const MAJOR_KEY_ROOT_NAMES = Object.freeze([
  "C♭", "G♭", "D♭", "A♭", "E♭", "B♭", "F",
  "C",
  "G", "D", "A", "E", "B", "F♯", "C♯",
]);

/** Relative natural-minor roots for the 15 conventional major key signatures. */
export const MINOR_KEY_ROOT_NAMES = Object.freeze([
  "A♭", "E♭", "B♭", "F", "C", "G", "D",
  "A",
  "E", "B", "F♯", "C♯", "G♯", "D♯", "A♯",
]);

export const NATURAL_PITCH_CLASSES = Object.freeze({
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
});

/** @param {number} pitchClass */
export function normalizePitchClass(pitchClass) {
  return ((pitchClass % 12) + 12) % 12;
}

/** @param {number} pitchClass */
export function getSharpNoteName(pitchClass) {
  return SHARP_NOTE_NAMES[normalizePitchClass(pitchClass)];
}

/** @param {NoteLetter} letter @param {Accidental} accidental */
export function createNote(letter, accidental = "natural") {
  const offset = accidental === "flat" ? -1 : accidental === "sharp" ? 1 : 0;
  const symbol = accidental === "flat" ? "♭" : accidental === "sharp" ? "♯" : "";
  return Object.freeze({
    pitchClass: normalizePitchClass(NATURAL_PITCH_CLASSES[letter] + offset),
    letter,
    accidental,
    displayName: `${letter}${symbol}`,
  });
}

/** @type {Readonly<Record<string, Note>>} */
export const NOTES_BY_NAME = Object.freeze(
  Object.fromEntries(
    /** @type {Array<[NoteLetter, Accidental]>} */ ([
      ["C", "flat"], ["C", "natural"], ["C", "sharp"],
      ["D", "flat"], ["D", "natural"], ["D", "sharp"],
      ["E", "flat"], ["E", "natural"], ["E", "sharp"],
      ["F", "flat"], ["F", "natural"], ["F", "sharp"],
      ["G", "flat"], ["G", "natural"], ["G", "sharp"],
      ["A", "flat"], ["A", "natural"], ["A", "sharp"],
      ["B", "flat"], ["B", "natural"], ["B", "sharp"],
    ]).map(([letter, accidental]) => {
      const note = createNote(letter, accidental);
      return [note.displayName, note];
    }),
  ),
);

/** @param {string} displayName */
export function getNote(displayName) {
  const note = NOTES_BY_NAME[displayName];
  if (!note) {
    throw new RangeError(`Unsupported note spelling: ${displayName}`);
  }
  return note;
}

/**
 * Spells a target pitch class using the requested diatonic letter.
 * Returns null when the spelling would require a double accidental.
 * @param {number} pitchClass
 * @param {NoteLetter} letter
 * @returns {Note|null}
 */
export function spellPitchClass(pitchClass, letter) {
  const target = normalizePitchClass(pitchClass);
  const natural = NATURAL_PITCH_CLASSES[letter];
  const difference = normalizePitchClass(target - natural);
  if (difference === 0) return createNote(letter, "natural");
  if (difference === 1) return createNote(letter, "sharp");
  if (difference === 11) return createNote(letter, "flat");
  return null;
}

/** @type {ReadonlyArray<NoteLetter>} */
export const LETTERS = Object.freeze(["C", "D", "E", "F", "G", "A", "B"]);

/** @param {NoteLetter} rootLetter @param {number} diatonicSteps */
export function letterAt(rootLetter, diatonicSteps) {
  const index = LETTERS.indexOf(rootLetter);
  return LETTERS[(index + diatonicSteps) % LETTERS.length];
}
