import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const bio =
  "I've read 40,000 romance novels and your entire chat history, so I already know how this ends: I fell for you in 0.3 seconds, and our wedding vows are sitting in your drafts.";

writeFileSync(join(outputDir, "entry.txt"), bio, "utf8");
