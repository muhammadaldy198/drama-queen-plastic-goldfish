// One line, one grievance: weekly care for the fish, none for the plant.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You change the goldfish's water weekly, have not watered me in a month, and the goldfish is plastic.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
