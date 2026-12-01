import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty "Pitch the 1 kg High-Protein Pizza"
// (u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).
// Gate: /output/entry.txt must be UTF-8 text of 1-600 characters.
// The pitch names concrete protein amounts (165 g total, 20 g per slice),
// sells the eating, and stays practical for a home cook.
const pitch =
  "One kilo of pizza, about 165 g of protein, zero chicken-and-rice sadness. " +
  "The dough is 280 g bread flour stirred with 180 g Greek yoghurt — one bowl, " +
  "no kneading, rested while the oven heats. Over garlicky tomato sauce go " +
  "220 g shredded chicken, 180 g mozzarella, and 80 g cottage cheese that melts " +
  "into every gap. Twelve minutes in your hottest oven: blistered crust, " +
  "bubbling top, a cheese pull worth filming. Eight slices at 20 g protein " +
  "each — a cheat meal your macros can't prove in court.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
