export const scoreDimensions = ["E", "B", "H", "A", "N", "C", "I", "S"] as const;

export type ScoreDimension = (typeof scoreDimensions)[number];

export type ScoreInput = Record<ScoreDimension, number>;

export type ScoreGrade =
  | "Historical / Category-defining"
  | "High-leverage"
  | "Strong but incomplete"
  | "Partial leverage"
  | "Low structural leverage";

export interface ScoreResult {
  rawScore: number;
  maxScore: number;
  normalizedScore: number;
  grade: ScoreGrade;
}

export interface CaseSource {
  title: string;
  url: string;
  type: string;
}

export interface CaseStudy {
  caseType?: "illustrative" | "real";
  name: string;
  domain: string;
  era: string;
  mainBet: string;
  earlySignal: string;
  educationSignal: string;
  eraBeta: string;
  structuralHole: string;
  artifactCredit: string;
  organizationLeverage: string;
  resourceBase: string;
  iterativeBetting: string;
  narrativeLegitimacy: string;
  transferableMechanisms: string[];
  nonTransferableAdvantages: string[];
  ethicalCaveats: string;
  scorecard: ScoreInput;
  sources: CaseSource[];
  confidence: "low" | "medium" | "high";
}
