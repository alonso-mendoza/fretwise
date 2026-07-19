import { letterAt, normalizePitchClass, spellPitchClass } from "./notes.js";

/** @typedef {{ id: string, name: string, semitones: ReadonlyArray<number>, degreeSteps: ReadonlyArray<number>, formula: string }} ChordDefinition */

/** @type {Readonly<Record<string, ChordDefinition>>} */
export const CHORDS = Object.freeze({
  major: { id: "major", name: "Major", semitones: [0, 4, 7], degreeSteps: [0, 2, 4], formula: "1–3–5" },
  minor: { id: "minor", name: "Minor", semitones: [0, 3, 7], degreeSteps: [0, 2, 4], formula: "1–♭3–5" },
  dim: { id: "dim", name: "Diminished", semitones: [0, 3, 6], degreeSteps: [0, 2, 4], formula: "1–♭3–♭5" },
  aug: { id: "aug", name: "Augmented", semitones: [0, 4, 8], degreeSteps: [0, 2, 4], formula: "1–3–♯5" },
  sus2: { id: "sus2", name: "Suspended 2", semitones: [0, 2, 7], degreeSteps: [0, 1, 4], formula: "1–2–5" },
  sus4: { id: "sus4", name: "Suspended 4", semitones: [0, 5, 7], degreeSteps: [0, 3, 4], formula: "1–4–5" },
  dom7: { id: "dom7", name: "Dominant 7", semitones: [0, 4, 7, 10], degreeSteps: [0, 2, 4, 6], formula: "1–3–5–♭7" },
  maj7: { id: "maj7", name: "Major 7", semitones: [0, 4, 7, 11], degreeSteps: [0, 2, 4, 6], formula: "1–3–5–7" },
  min7: { id: "min7", name: "Minor 7", semitones: [0, 3, 7, 10], degreeSteps: [0, 2, 4, 6], formula: "1–♭3–5–♭7" },
  halfDim7: { id: "halfDim7", name: "Half-diminished 7", semitones: [0, 3, 6, 10], degreeSteps: [0, 2, 4, 6], formula: "1–♭3–♭5–♭7" },
});

/** @param {number} rootPitchClass @param {ChordDefinition} chord */
export function generateChordPitchClasses(rootPitchClass, chord) {
  return chord.semitones.map((semitones) => normalizePitchClass(rootPitchClass + semitones));
}

/**
 * @param {import("./notes.js").Note} root
 * @param {ChordDefinition} chord
 */
export function spellChord(root, chord) {
  return chord.semitones.map((semitones, index) => {
    const letter = letterAt(root.letter, chord.degreeSteps[index]);
    const note = spellPitchClass(root.pitchClass + semitones, letter);
    if (!note) throw new RangeError(`Chord requires an out-of-scope accidental at tone ${index + 1}`);
    return note;
  });
}
