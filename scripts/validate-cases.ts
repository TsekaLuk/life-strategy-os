import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { calculateOSScore } from "../src/score.js";
import { scoreDimensions, type CaseStudy } from "../src/types.js";

const casesDir = path.resolve("data/cases");

function assertString(value: unknown, field: string): void {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${field} must be a non-empty string`);
  }
}

function assertStringArray(value: unknown, field: string): void {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${field} must be a non-empty array`);
  }

  for (const [index, item] of value.entries()) {
    assertString(item, `${field}[${index}]`);
  }
}

function validateCaseStudy(data: unknown, filePath: string): CaseStudy {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`${filePath} must contain a JSON object`);
  }

  const candidate = data as Partial<CaseStudy>;
  const requiredStringFields = [
    "name",
    "domain",
    "era",
    "mainBet",
    "earlySignal",
    "educationSignal",
    "eraBeta",
    "structuralHole",
    "artifactCredit",
    "organizationLeverage",
    "resourceBase",
    "iterativeBetting",
    "narrativeLegitimacy",
    "ethicalCaveats",
  ] as const;

  for (const field of requiredStringFields) {
    assertString(candidate[field], `${filePath}.${field}`);
  }

  assertStringArray(candidate.transferableMechanisms, `${filePath}.transferableMechanisms`);
  assertStringArray(candidate.nonTransferableAdvantages, `${filePath}.nonTransferableAdvantages`);

  if (!candidate.scorecard || typeof candidate.scorecard !== "object") {
    throw new Error(`${filePath}.scorecard must be an object`);
  }

  calculateOSScore(candidate.scorecard);

  if (!Array.isArray(candidate.sources) || candidate.sources.length === 0) {
    throw new Error(`${filePath}.sources must contain at least one source`);
  }

  for (const [index, source] of candidate.sources.entries()) {
    assertString(source.title, `${filePath}.sources[${index}].title`);
    assertString(source.url, `${filePath}.sources[${index}].url`);
    assertString(source.type, `${filePath}.sources[${index}].type`);
  }

  if (!["low", "medium", "high"].includes(candidate.confidence ?? "")) {
    throw new Error(`${filePath}.confidence must be low, medium, or high`);
  }

  for (const dimension of scoreDimensions) {
    if (!(dimension in candidate.scorecard)) {
      throw new Error(`${filePath}.scorecard is missing ${dimension}`);
    }
  }

  return candidate as CaseStudy;
}

async function main(): Promise<void> {
  const files = (await readdir(casesDir)).filter((file) => file.endsWith(".case.json")).sort();

  if (files.length === 0) {
    throw new Error("No case files found in data/cases");
  }

  for (const file of files) {
    const filePath = path.join(casesDir, file);
    const json = JSON.parse(await readFile(filePath, "utf8")) as unknown;
    validateCaseStudy(json, filePath);
  }

  console.log(`Validated ${files.length} case file(s).`);
}

await main();
