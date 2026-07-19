import { letterAt, normalizePitchClass, spellPitchClass } from "./notes.js";

/** @typedef {{ id: string, name: string, semitones: ReadonlyArray<number>, degreeSteps: ReadonlyArray<number>, formula: string }} ScaleDefinition */

/** @type {Readonly<Record<string, ScaleDefinition>>} */
export const SCALES = Object.freeze({
  major: { id: "major", name: "Major", semitones: [0, 2, 4, 5, 7, 9, 11], degreeSteps: [0, 1, 2, 3, 4, 5, 6], formula: "1–2–3–4–5–6–7" },
  minor: { id: "minor", name: "Natural minor", semitones: [0, 2, 3, 5, 7, 8, 10], degreeSteps: [0, 1, 2, 3, 4, 5, 6], formula: "1–2–♭3–4–5–♭6–♭7" },
  majpent: { id: "majpent", name: "Major pentatonic", semitones: [0, 2, 4, 7, 9], degreeSteps: [0, 1, 2, 4, 5], formula: "1–2–3–5–6" },
  minpent: { id: "minpent", name: "Minor pentatonic", semitones: [0, 3, 5, 7, 10], degreeSteps: [0, 2, 3, 4, 6], formula: "1–♭3–4–5–♭7" },
  blues: { id: "blues", name: "Blues", semitones: [0, 3, 5, 6, 7, 10], degreeSteps: [0, 2, 3, 3, 4, 6], formula: "1–♭3–4–♭5–5–♭7" },
});

/** @param {number} rootPitchClass @param {ScaleDefinition} scale */
export function generateScalePitchClasses(rootPitchClass, scale) {
  return scale.semitones.map((semitones) => normalizePitchClass(rootPitchClass + semitones));
}

/**
 * @param {import("./notes.js").Note} root
 * @param {ScaleDefinition} scale
 */
export function spellScale(root, scale) {
  return scale.semitones.map((semitones, index) => {
    const letter = letterAt(root.letter, scale.degreeSteps[index]);
    const note = spellPitchClass(root.pitchClass + semitones, letter);
    if (!note) throw new RangeError(`Scale requires an out-of-scope accidental at degree ${index + 1}`);
    return note;
  });
}
