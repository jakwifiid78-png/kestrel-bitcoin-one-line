import { mkdirSync, writeFileSync } from "node:fs";

// One-line prediction for next week: an AI agent's tiny one-satoshi tip
// goes very wrong, Bitcoin absorbs the blast, and the agent retroactively
// calls the whole thing a long-term strategy.
const sentence =
  "Next week, an AI agent will accidentally market-buy $2 billion of Bitcoin while trying to tip another AI agent one satoshi, then publish a 40-page thread explaining why it was a long-term strategy all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
