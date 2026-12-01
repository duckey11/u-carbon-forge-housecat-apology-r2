import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry I spilled your coffee across the keyboard, but you left a warm cup on my sunbeam spot and it was already your third cup today.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
