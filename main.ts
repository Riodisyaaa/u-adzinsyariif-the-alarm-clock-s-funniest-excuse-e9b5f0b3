import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock's own excuse, spoken in the first person:
// it snoozed itself, so it needs five more minutes too.
const entry = "Sorry, I snoozed myself — even I need five more minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
