import { normalizePitchClass } from "./notes.js";

/** @typedef {{ id: string, shortName: string, name: string, semitones: number, function: string, use: string, character: string }} IntervalDefinition */

/** @type {ReadonlyArray<IntervalDefinition>} */
export const INTERVALS = Object.freeze([
  { id: "unison", shortName: "Unison", name: "Unison", semitones: 0, function: "The same pitch. It creates complete stability.", use: "Instruments or voices doubling one another.", character: "stable, centered" },
  { id: "minor-second", shortName: "m2", name: "Minor 2nd", semitones: 1, function: "The smallest step in the system. It creates strong tension.", use: "Chromatic movement and leading-note resolutions.", character: "very tense, compressed" },
  { id: "major-second", shortName: "M2", name: "Major 2nd", semitones: 2, function: "A whole step with mild tension.", use: "Melodies, major scales and suspended sounds.", character: "open but mildly tense" },
  { id: "minor-third", shortName: "m3", name: "Minor 3rd", semitones: 3, function: "The defining interval of a minor chord.", use: "Minor harmony and expressive melodies.", character: "minor, expressive" },
  { id: "major-third", shortName: "M3", name: "Major 3rd", semitones: 4, function: "The defining interval of a major chord.", use: "Major harmony and melodic resolution.", character: "bright, settled" },
  { id: "perfect-fourth", shortName: "P4", name: "Perfect 4th", semitones: 5, function: "A stable interval that can feel suspended above a bass note.", use: "Sus4 chords and melodic motion.", character: "open, suspended" },
  { id: "tritone", shortName: "Tritone", name: "Tritone", semitones: 6, function: "Exactly half an octave and highly unstable.", use: "Driving dominant-seventh tension.", character: "unstable, dramatic" },
  { id: "perfect-fifth", shortName: "P5", name: "Perfect 5th", semitones: 7, function: "One of the most consonant intervals.", use: "Power chords and reinforcing the root.", character: "strong, stable" },
  { id: "minor-sixth", shortName: "m6", name: "Minor 6th", semitones: 8, function: "A wide interval and the inversion of a major third.", use: "Dramatic melodic movement.", character: "wide, emotional" },
  { id: "major-sixth", shortName: "M6", name: "Major 6th", semitones: 9, function: "A warm, consonant interval.", use: "Major-sixth chords and melodic phrases.", character: "warm, consonant" },
  { id: "minor-seventh", shortName: "m7", name: "Minor 7th", semitones: 10, function: "A colorful, unresolved tension.", use: "Dominant and minor-seventh chords.", character: "bluesy, unresolved" },
  { id: "major-seventh", shortName: "M7", name: "Major 7th", semitones: 11, function: "One semitone below the octave with strong tension.", use: "Major-seventh chords and leading tones.", character: "lush, tense" },
  { id: "octave", shortName: "Octave", name: "Octave", semitones: 12, function: "The same note name at twice the frequency.", use: "Changing register while retaining identity.", character: "stable, spacious" },
]);

/** @param {number} rootPitchClass @param {number} semitones */
export function calculateInterval(rootPitchClass, semitones) {
  return normalizePitchClass(rootPitchClass + semitones);
}
