// One-Sentence Moon Restaurant Review
// Writes a single-sentence restaurant review of the Moon to /output/entry.txt.
// Gate: UTF-8 text, 1-240 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The Earthrise over the crater rim is the only thing that justifies the freeze-dried soup, the cutlery drifting off the table, and a bill itemised by the kilo of air you breathed — four stars for the view, none for the soup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
