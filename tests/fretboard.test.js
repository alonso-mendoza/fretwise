import { describe, expect, it } from "vitest";
import {
  STANDARD_TUNING_HIGH_TO_LOW,
  noteAtFret,
  toChordDiagramOrder,
} from "../src/theory/tunings.js";
import { createFretboardModel } from "../src/components/fretboard.js";

describe("fretboard theory", () => {
  it("keeps high e at the top", () => {
    const renderedRows = createFretboardModel(STANDARD_TUNING_HIGH_TO_LOW, 12);
    expect(renderedRows.map((row) => row.string.label))
      .toEqual(["e", "B", "G", "D", "A", "E"]);
    expect(renderedRows[0].frets).toHaveLength(13);
  });

  it("returns the open-string pitch classes", () => {
    expect(STANDARD_TUNING_HIGH_TO_LOW.map((string) => noteAtFret(string, 0)))
      .toEqual([4, 11, 7, 2, 9, 4]);
  });

  it("makes fret 12 octave-equivalent on every string", () => {
    for (const string of STANDARD_TUNING_HIGH_TO_LOW) {
      expect(noteAtFret(string, 12)).toBe(noteAtFret(string, 0));
    }
  });

  it("converts explicitly to low-to-high chord-diagram order", () => {
    expect(toChordDiagramOrder(STANDARD_TUNING_HIGH_TO_LOW).map((string) => string.label))
      .toEqual(["E", "A", "D", "G", "B", "e"]);
  });
});
