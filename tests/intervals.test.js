import { describe, expect, it } from "vitest";
import { INTERVALS, calculateInterval } from "../src/theory/intervals.js";

describe("interval calculation", () => {
  it("calculates every interval from every root modulo 12", () => {
    for (let root = 0; root < 12; root += 1) {
      for (const interval of INTERVALS) {
        expect(calculateInterval(root, interval.semitones)).toBe((root + interval.semitones) % 12);
      }
    }
  });

  it("treats the octave as pitch-class equivalent", () => {
    expect(calculateInterval(11, 12)).toBe(11);
  });
});
