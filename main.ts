// Save the Oversalted Soup — entry writer.
// Emits a short, numbered rescue plan for a pot of vegetable soup
// that came out far too salty, sized for the twenty minutes before
// guests arrive and for an ordinary kitchen's staples.

import { mkdirSync, writeFileSync } from "node:fs";

function step(number: number, text: string): string {
  return `${number}. ${text}`;
}

function buildPlan(): string {
  const steps: string[] = [
    step(
      1,
      "Ladle one-third of the broth into a jar for tomorrow's stock. " +
        "Refill the pot with hot water (about 1 litre per 3 litres). Simmer 2 minutes.",
    ),
    step(
      2,
      "Stir in unsalted bulk: 400g diced potato or 150g rinsed red lentils — " +
        "bulk, not a magic salt sponge. Simmer 10 minutes. Taste.",
    ),
    step(
      3,
      "Still salty? Add 250ml water, 1 tbsp lemon juice or vinegar, 1 tsp sugar. " +
        "Simmer 1 minute. Taste again.",
    ),
    step(
      4,
      "Stir in 1 tbsp butter or 3 tbsp cream, plus herbs or black pepper — no more salt. " +
        "Serve over unsalted rice or plain bread. Ready in about 15 minutes.",
    ),
  ];

  const reason =
    "Why: swapping salty broth for water and unsalted bulk lowers salt concentration; " +
    "acid and fat soften its bite.";

  return [...steps, reason].join("\n") + "\n";
}

const plan = buildPlan();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
