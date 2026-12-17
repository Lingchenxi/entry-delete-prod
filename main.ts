// Delete Prod, Say Please — make.fun entry.
// Writes one polite line to /output/entry.txt.
// Angle: catastrophic blunder, tiny courteous note, kettle on.
// Warm and gracious first, comedy in the understatement.
// Revised once for rhythm before submitting.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Terribly sorry: production has been deleted, the backups are being located with great urgency, and I have put the kettle on while we wait.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
