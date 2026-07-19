import { normalizePitchClass } from "./notes.js";

/** @typedef {{ label: string, pitchClass: number, octave: number }} TuningString */

/** High-to-low, matching the fretboard's visual order. */
/** @type {ReadonlyArray<TuningString>} */
export const STANDARD_TUNING_HIGH_TO_LOW = Object.freeze([
  { label: "e", pitchClass: 4, octave: 4 },
  { label: "B", pitchClass: 11, octave: 3 },
  { label: "G", pitchClass: 7, octave: 3 },
  { label: "D", pitchClass: 2, octave: 3 },
  { label: "A", pitchClass: 9, octave: 2 },
  { label: "E", pitchClass: 4, octave: 2 },
]);

/** @param {ReadonlyArray<TuningString>} tuning */
export function toChordDiagramOrder(tuning) {
  return [...tuning].reverse();
}

/** @param {TuningString} string @param {number} fret */
export function noteAtFret(string, fret) {
  if (!Number.isInteger(fret) || fret < 0) {
    throw new RangeError("Fret must be a non-negative integer");
  }
  return normalizePitchClass(string.pitchClass + fret);
}

/** @param {TuningString} string @param {number} fret */
export function frequencyAtFret(string, fret) {
  const midi = 12 * (string.octave + 1) + string.pitchClass + fret;
  return 440 * 2 ** ((midi - 69) / 12);
}
