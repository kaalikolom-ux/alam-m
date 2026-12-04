import fs from "node:fs";

const oldDate = "2026-11-05T06:00:00.000Z";
const newDate = "2026-12-04T06:00:00.000Z";

// 1. Update scripts/publish-shahnaz.mjs and scripts/insert-shahnaz.sql
for (const f of ["scripts/publish-shahnaz.mjs", "scripts/insert-shahnaz.sql"]) {
  let content = fs.readFileSync(f, "utf8");
  if (!content.includes(oldDate)) {
    throw new Error(`Missing ${oldDate} in ${f}`);
  }
  content = content.replaceAll(oldDate, newDate);
  fs.writeFileSync(f, content, { encoding: "utf8" });
}

// 2. Update src/integrations/d1/seed-data.ts cleanly via JSON lookup
const seedPath = "src/integrations/d1/seed-data.ts";
const seedRaw = fs.readFileSync(seedPath, "utf8");
const prefix = "// Auto-generated initial seed data from Supabase for Cloudflare D1 (SQLite)\nexport const INITIAL_SEED_DATA = ";
const suffix = " as const;";
const seedData = JSON.parse(seedRaw.slice(prefix.length, seedRaw.lastIndexOf(suffix)));
const targetArt = seedData.articles.find((a) => a.id === "b2c3d4e5-f6a7-4890-8123-bcdef0123456");
if (!targetArt) throw new Error("Article not found in seed-data.ts");
targetArt.published_at = newDate;
fs.writeFileSync(seedPath, prefix + JSON.stringify(seedData, null, 2) + suffix + "\n", { encoding: "utf8" });

// 3. Update src/lib/staticArticlesMeta.ts cleanly via JSON lookup
const metaPath = "src/lib/staticArticlesMeta.ts";
const metaRaw = fs.readFileSync(metaPath, "utf8");
const metaPrefix = "// Auto-generated static metadata for articles (UTF-8 without BOM)\nexport const STATIC_ARTICLES_META = ";
const metaSuffix = " as const;";
const metaList = JSON.parse(metaRaw.slice(metaPrefix.length, metaRaw.lastIndexOf(metaSuffix)));
const targetMeta = metaList.find((m) => m.id === "b2c3d4e5-f6a7-4890-8123-bcdef0123456");
if (!targetMeta) throw new Error("Article not found in staticArticlesMeta.ts");
targetMeta.published_at = newDate;
targetMeta.created_at = newDate;
fs.writeFileSync(metaPath, metaPrefix + JSON.stringify(metaList, null, 2) + metaSuffix + "\n", { encoding: "utf8" });

for (const f of ["scripts/publish-shahnaz.mjs", "scripts/insert-shahnaz.sql", seedPath, metaPath, "scripts/update-shahnaz-date-dec4.sql"]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
