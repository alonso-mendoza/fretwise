import { describe, expect, it } from "vitest";
import { CHORDS, generateChordPitchClasses, spellChord } from "../src/theory/chords.js";
import { getNote } from "../src/theory/notes.js";

describe("chord generation", () => {
  it("generates major and seventh chords", () => {
    expect(generateChordPitchClasses(0, CHORDS.major)).toEqual([0, 4, 7]);
    expect(generateChordPitchClasses(7, CHORDS.dom7)).toEqual([7, 11, 2, 5]);
  });

  it("includes half-diminished seventh", () => {
    expect(generateChordPitchClasses(0, CHORDS.halfDim7)).toEqual([0, 3, 6, 10]);
    expect(spellChord(getNote("C"), CHORDS.halfDim7).map((note) => note.displayName))
      .toEqual(["C", "E♭", "G♭", "B♭"]);
  });

  it("spells flat-root chords correctly", () => {
    expect(spellChord(getNote("D♭"), CHORDS.major).map((note) => note.displayName))
      .toEqual(["D♭", "F", "A♭"]);
  });
});
