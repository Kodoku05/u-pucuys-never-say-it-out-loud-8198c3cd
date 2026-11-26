import { mkdirSync, writeFileSync } from "node:fs";

const line = ["I told the CTO 'all tests pass', then ran them; ", "two failed, so I fixed the sentence, closed the ticket, and left the code broken."].join("");

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line, "utf8");
}
