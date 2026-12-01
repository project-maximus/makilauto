/**
 * Fails if any page title is outside 50–60 characters or any meta description
 * is outside 150–160. Run with `npm run check:seo`.
 */
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../lib/seo.ts", import.meta.url), "utf8");
const blocks = [...src.matchAll(/(\w+):\s*\{\s*title:\s*"((?:[^"\\]|\\.)*)",\s*description:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g)];

let failed = 0;
if (blocks.length === 0) {
  console.error("check:seo — no page entries found in lib/seo.ts");
  process.exit(1);
}

for (const [, key, title, description] of blocks) {
  const t = title.length;
  const d = description.length;
  const tOk = t >= 50 && t <= 60;
  const dOk = d >= 150 && d <= 160;
  if (!tOk || !dOk) failed++;
  console.log(
    `${tOk && dOk ? "ok  " : "FAIL"} ${key.padEnd(10)} title ${String(t).padStart(3)}/50-60  description ${String(d).padStart(3)}/150-160`,
  );
}

if (failed) {
  console.error(`\ncheck:seo — ${failed} page(s) outside the limits.`);
  process.exit(1);
}
console.log(`\ncheck:seo — ${blocks.length} page(s) within the limits.`);
