import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Jar: 100g coarse coffee (sea-salt grind), 600g 20°C water (1:6), 0.5g salt vs bitterness. Stir 10s, cover, steep 16h. Filter twice; never squeeze grounds. Dilute 1:2 over ice.";

const required = ["100g", "600g", "grind", "16h", "1:6", "1:2", "bitterness"];
const length = [...recipe].length;
if (!recipe.trim() || length < 1 || length > 180) {
  throw new Error(`Recipe must be 1-180 characters, got ${length}`);
}
for (const part of required) {
  if (!recipe.includes(part)) {
    throw new Error(`Recipe is missing required detail: ${part}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe);
console.log(`${[...recipe].length} characters`);
