import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { calculateOSScore } from "../src/score.js";
import type { CaseStudy } from "../src/types.js";

const casesDir = path.resolve("data/cases");
const outputPath = path.resolve("docs/zh-CN/cases/index.md");

async function main(): Promise<void> {
  const files = (await readdir(casesDir)).filter((file) => file.endsWith(".case.json")).sort();
  const rows: string[] = [];

  for (const file of files) {
    const caseStudy = JSON.parse(await readFile(path.join(casesDir, file), "utf8")) as CaseStudy;
    const score = calculateOSScore(caseStudy.scorecard);

    rows.push(
      `| ${caseStudy.name} | ${caseStudy.domain} | ${caseStudy.caseType ?? "real"} | ${score.normalizedScore} | ${caseStudy.confidence} |`,
    );
  }

  const content = `# Case Index / 案例索引

This index is generated from \`data/cases/*.case.json\`.

> Scores are heuristic. They are not moral rankings, scientific measurements, or success guarantees.

| Name | Domain | Type | Score | Confidence |
|---|---|---:|---:|---|
${rows.join("\n")}
`;

  await writeFile(outputPath, content);
  console.log(`Generated ${outputPath}`);
}

await main();
