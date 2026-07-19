import { describe, expect, it } from "vitest";
import {
  getNote,
  MAJOR_KEY_ROOT_NAMES,
  MINOR_KEY_ROOT_NAMES,
} from "../src/theory/notes.js";
import { SCALES, generateScalePitchClasses, spellScale } from "../src/theory/scales.js";

describe("scale generation", () => {
  it("generates C major", () => {
    expect(generateScalePitchClasses(0, SCALES.major)).toEqual([0, 2, 4, 5, 7, 9, 11]);
  });

  it("wraps roots near B", () => {
    expect(generateScalePitchClasses(11, SCALES.major)).toEqual([11, 1, 3, 4, 6, 8, 10]);
  });

  it("spells flat-key scales by musical letter", () => {
    expect(spellScale(getNote("E♭"), SCALES.major).map((note) => note.displayName))
      .toEqual(["E♭", "F", "G", "A♭", "B♭", "C", "D"]);
  });

  it("spells F major with B flat", () => {
    expect(spellScale(getNote("F"), SCALES.major).map((note) => note.displayName))
      .toEqual(["F", "G", "A", "B♭", "C", "D", "E"]);
  });

  it("supports all 15 conventional key signatures and their relative minors", () => {
    for (const rootName of MAJOR_KEY_ROOT_NAMES) {
      expect(spellScale(getNote(rootName), SCALES.major)).toHaveLength(7);
    }
    for (const rootName of MINOR_KEY_ROOT_NAMES) {
      expect(spellScale(getNote(rootName), SCALES.minor)).toHaveLength(7);
    }
  });
});
