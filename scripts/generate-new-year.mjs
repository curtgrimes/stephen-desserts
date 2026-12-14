#!/usr/bin/env node
// Scaffolds a new year's dessert data file and regenerates data/desserts/index.ts
// so the new year becomes current. Usage: pnpm generate-new-year <YYYY>
import { readdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "desserts");

const [yearArg] = process.argv.slice(2);
if (!/^\d{4}$/.test(yearArg ?? "")) {
  console.error("Usage: pnpm generate-new-year <YYYY>   (e.g. pnpm generate-new-year 2026)");
  process.exit(1);
}
const year = Number(yearArg);

const existingYears = readdirSync(dataDir)
  .filter((f) => /^\d{4}\.ts$/.test(f))
  .map((f) => Number(f.slice(0, 4)))
  .sort((a, b) => a - b);

if (existingYears.includes(year)) {
  console.error(`data/desserts/${year}.ts already exists — refusing to overwrite.`);
  process.exit(1);
}

const template = `import { Dessert } from "interfaces";

export default [] as Dessert[];

// Example entry — uncomment, fill in, and delete this block:
// {
//   name: "Sugar Cookies",
//   slug: "sugar-cookies",
//   description: "A short, appetizing description.",
//   model: {
//     path: "/static/models/${year}/sugar-cookies/sugar-cookies.gltf",
//     scale: 1,
//     rotation: { x: 0, y: 0, z: 0 },
//   },
//   refrigerationRecommended: false,
//   stephensFavorite: false,
//   curtsFavorite: false,
//   recipe: "## Ingredients\\n\\n...\\n",
// },
`;

writeFileSync(join(dataDir, `${year}.ts`), template);

// Regenerate index.ts from every year file on disk (deterministic output):
// imports in ascending order, years map, and currentYear = latest year.
const allYears = [...existingYears, year].sort((a, b) => a - b);
let index = allYears.map((y) => `import desserts${y} from "./${y}";`).join("\n") + "\n";
index += `\nconst desserts = {\n  currentYear: ${allYears[allYears.length - 1]},\n  years: {\n`;
for (const y of allYears) {
  index += `    ${y}: {\n      desserts: desserts${y},\n    },\n`;
}
index += "  },\n};\n\nexport default desserts;\n";
writeFileSync(join(dataDir, "index.ts"), index);

console.log(`Created data/desserts/${year}.ts and regenerated index.ts (currentYear: ${year}).`);
console.log("");
console.log("Next steps:");
console.log(`  1. Fill in dessert entries in data/desserts/${year}.ts (see the commented example).`);
console.log(`  2. Add 3D models to public/static/models/${year}/<slug>/ and point each entry's model.path at them.`);
console.log("  Nothing else needs changing — navigation, landing redirect, and headings follow the data.");
