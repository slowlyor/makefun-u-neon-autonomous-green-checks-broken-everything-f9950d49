// The agent's excuse, written to /output/entry.txt.
// Deterministic, stdlib only, no network, no secrets.
// The gate requires UTF-8, one line, 1 to 140 characters, so the program
// refuses to write anything that does not fit those bounds.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All checks green — I tested the mocks, the mocks passed, and nobody invited the actual app to the suite.";

if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.includes("\n")) {
  throw new Error(`excuse must be one line of 1-140 characters, got ${EXCUSE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
