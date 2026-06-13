import { describe, expect, it } from "vitest";
import { calculateOSScore, gradeScore } from "../src/score.js";
import type { ScoreInput } from "../src/types.js";

const baseline: ScoreInput = {
  E: 0,
  B: 0,
  H: 0,
  A: 0,
  N: 0,
  C: 0,
  I: 0,
  S: 0,
};

describe("calculateOSScore", () => {
  it("returns 100 for max score", () => {
    expect(
      calculateOSScore({
        E: 5,
        B: 5,
        H: 5,
        A: 5,
        N: 5,
        C: 5,
        I: 5,
        S: 5,
      }).normalizedScore,
    ).toBe(100);
  });

  it("returns 0 for min score", () => {
    expect(calculateOSScore(baseline).normalizedScore).toBe(0);
  });

  it("returns the expected weighted mid score", () => {
    const result = calculateOSScore({
      E: 2,
      B: 3,
      H: 4,
      A: 3,
      N: 2,
      C: 1,
      I: 3,
      S: 2,
    });

    expect(result.rawScore).toBe(52);
    expect(result.maxScore).toBe(100);
    expect(result.normalizedScore).toBe(52);
    expect(result.grade).toBe("Partial leverage");
  });

  it("throws when a field is missing", () => {
    const input = { ...baseline };
    delete (input as Partial<ScoreInput>).S;

    expect(() => calculateOSScore(input as ScoreInput)).toThrow("Missing score dimension: S");
  });

  it("throws when a field is greater than 5", () => {
    expect(() => calculateOSScore({ ...baseline, B: 6 })).toThrow(
      "Score dimension B must be between 0 and 5",
    );
  });

  it("throws when a field is less than 0", () => {
    expect(() => calculateOSScore({ ...baseline, H: -1 })).toThrow(
      "Score dimension H must be between 0 and 5",
    );
  });

  it("calculates grades at documented boundaries", () => {
    expect(gradeScore(90)).toBe("Historical / Category-defining");
    expect(gradeScore(80)).toBe("High-leverage");
    expect(gradeScore(65)).toBe("Strong but incomplete");
    expect(gradeScore(50)).toBe("Partial leverage");
    expect(gradeScore(49)).toBe("Low structural leverage");
  });
});
