import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Brown-butter maple-bacon donuts: exact amounts, timed method, maple glaze.
const LINE =
  "Brown-Butter Maple-Bacon Donuts (makes 12). Dough: 500g bread flour, 60g sugar, 10g instant yeast, 8g salt, 2 eggs, 180ml milk at 40C, 60g brown butter. Mix, knead 8 minutes, proof 90 minutes until doubled. Roll 1.5cm thick, cut 12 rings, proof 30 minutes. Fry at 175C for 90 seconds a side until golden, drain 5 minutes. Glaze: whisk 120ml maple syrup with 150g icing sugar and a pinch of salt; dip warm donuts, top with 40g crisp bacon bits. Eat within 2 hours, still warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-1000 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 1000 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
