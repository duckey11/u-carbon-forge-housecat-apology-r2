import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry I spilled your coffee across the keyboard, but you left a warm cup on my sunbeam spot and three cups is a cry for help, not a personality.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
