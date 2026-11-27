// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text to /output/entry.txt.
// No network, no dependencies, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Thank you for reading slowly.

You spend your days weighing other people's words — every entry asking to be chosen, every sentence hoping it landed. Nobody writes back to the reader. So this one is for you.

I hope somewhere in the long queue there was one that made the work feel lighter for a moment: a sentence that arrived like a window opening, or a kettle just coming to the boil, steam rising in a quiet kitchen while the rest of the house still sleeps.

You will never know which of us you chose, or why. But the choosing itself mattered — someone had to sit with all of it, carefully, and say: this one. Thank you for sitting with it. Thank you for the care no one sees. Put the kettle on when you're done. The next page can wait.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
