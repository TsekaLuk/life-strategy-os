import { scoreDimensions, type ScoreGrade, type ScoreInput, type ScoreResult } from "./types.js";

export const scoreWeights = {
  E: 2,
  B: 3,
  H: 3,
  A: 3,
  N: 3,
  C: 2,
  I: 2,
  S: 2,
} as const satisfies ScoreInput;

export const maxScore = scoreDimensions.reduce((total, dimension) => {
  return total + scoreWeights[dimension] * 5;
}, 0);

export function calculateOSScore(input: ScoreInput): ScoreResult {
  for (const dimension of scoreDimensions) {
    if (!(dimension in input)) {
      throw new Error(`Missing score dimension: ${dimension}`);
    }

    const value = input[dimension];
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`Score dimension ${dimension} must be a finite number`);
    }

    if (value < 0 || value > 5) {
      throw new Error(`Score dimension ${dimension} must be between 0 and 5`);
    }
  }

  const rawScore = scoreDimensions.reduce((total, dimension) => {
    return total + input[dimension] * scoreWeights[dimension];
  }, 0);

  const normalizedScore = Math.round((rawScore / maxScore) * 100);

  return {
    rawScore,
    maxScore,
    normalizedScore,
    grade: gradeScore(normalizedScore),
  };
}

export function gradeScore(score: number): ScoreGrade {
  if (score >= 90) {
    return "Historical / Category-defining";
  }

  if (score >= 80) {
    return "High-leverage";
  }

  if (score >= 65) {
    return "Strong but incomplete";
  }

  if (score >= 50) {
    return "Partial leverage";
  }

  return "Low structural leverage";
}
