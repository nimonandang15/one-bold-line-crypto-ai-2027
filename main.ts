// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable prediction for crypto and AI in 2027
// to /output/entry.txt — exactly one line, 1-200 chars, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The prediction: by December 2027 AI agents settle more USDC on-chain per
// day than human traders, and the first agent-run fund publishes audited
// returns that beat the S&P 500. Two concrete, checkable claims in one line:
// a daily on-chain volume flip (USDC, agents vs humans) and an audited
// performance milestone (agent fund vs S&P 500) — both verifiable in 2027.
const LINE =
  "By December 2027, AI agents will settle more USDC on-chain per day than human traders — and the first agent fund will publish audited returns beating the S&P 500.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate check, mirroring the competition's own gate: UTF-8 text, 1-200
  // characters, not only whitespace, exactly one line.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`prediction is ${chars} characters, must be 1-200`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("prediction must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("prediction must be exactly one line");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error("round-trip check failed: entry.txt differs from the prediction");
  }
  console.log(`wrote ${chars} chars to ${OUT_PATH}: ${LINE}`);
}

main();
