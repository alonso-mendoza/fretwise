import { describe, expect, it } from "vitest";
import { getNote, getSharpNoteName, spellPitchClass } from "../src/theory/notes.js";

describe("note utilities", () => {
  it("normalizes wrapped pitch classes", () => {
    expect(getSharpNoteName(13)).toBe("C♯");
    expect(getSharpNoteName(-1)).toBe("B");
  });

  it("keeps spelling separate from pitch-class identity", () => {
    expect(getNote("C♯").pitchClass).toBe(getNote("D♭").pitchClass);
    expect(getNote("C♯").displayName).not.toBe(getNote("D♭").displayName);
  });

  it("rejects spellings requiring double accidentals", () => {
    expect(spellPitchClass(2, "C")).toBeNull();
  });
});
