import fs from "node:fs";

const oldBn = "কবিতার ভাঁজে ভাঁজে লুকিয়ে থাকা তোর জীবনকথা";
const newBn = "শাহনাজ: একটি কবিতা, কিছু অপ্রকাশিত জীবনকথা এবং ভালোবাসার পাঠ";
const oldEn = "Your Life Story Hidden Within the Folds of the Poem";
const newEn = "Shahnaz: A Poem, Some Untold Life Stories, and a Reading of Love";
const oldDate = "2026-12-04T02:59:00.000Z";
const newDate = "2026-11-05T06:00:00.000Z";

// 1. Update scripts/publish-shahnaz.mjs cleanly (preserving body <h2>)
{
  const f = "scripts/publish-shahnaz.mjs";
  let content = fs.readFileSync(f, "utf8");
  content = content
    .replace(`const publishedAt = "${oldDate}";`, `const publishedAt = "${newDate}";`)
    .replace(`const titleBn = "${oldBn}";`, `const titleBn = "${newBn}";`)
    .replace(`const titleEn = "${oldEn}";`, `const titleEn = "${newEn}";`);
  fs.writeFileSync(f, content, { encoding: "utf8" });
}

// 2. Update scripts/insert-shahnaz.sql cleanly (preserving body <h2>)
{
  const f = "scripts/insert-shahnaz.sql";
  let content = fs.readFileSync(f, "utf8");
  content = content
    .replace(`  '${oldBn}',\n`, `  '${newBn}',\n`)
    .replace(`  '${oldBn}',\r\n`, `  '${newBn}',\r\n`)
    .replace(`  '${oldEn}',\n`, `  '${newEn}',\n`)
    .replace(`  '${oldEn}',\r\n`, `  '${newEn}',\r\n`)
    .replace(`'${oldDate}'`, `'${newDate}'`);
  fs.writeFileSync(f, content, { encoding: "utf8" });
}

// 3. Update seed-data.ts cleanly via JSON object lookup
const seedPath = "src/integrations/d1/seed-data.ts";
let seedRaw = fs.readFileSync(seedPath, "utf8");
const prefix = "// Auto-generated initial seed data from Supabase for Cloudflare D1 (SQLite)\nexport const INITIAL_SEED_DATA = ";
const suffix = " as const;";
const seedData = JSON.parse(seedRaw.slice(prefix.length, seedRaw.lastIndexOf(suffix)));

const targetArt = seedData.articles.find((a) => a.id === "b2c3d4e5-f6a7-4890-8123-bcdef0123456");
if (!targetArt) throw new Error("Article not found in seed-data.ts");
targetArt.title_bn = newBn;
targetArt.title_en = newEn;
targetArt.published_at = newDate;

fs.writeFileSync(seedPath, prefix + JSON.stringify(seedData, null, 2) + suffix + "\n", { encoding: "utf8" });

// 4. Update staticArticlesMeta.ts cleanly via JSON object lookup (preserving `as const;`)
const metaPath = "src/lib/staticArticlesMeta.ts";
let metaRaw = fs.readFileSync(metaPath, "utf8");
const metaPrefix = "// Auto-generated static metadata for articles (UTF-8 without BOM)\nexport const STATIC_ARTICLES_META = ";
const metaSuffix = " as const;";
const metaJsonStr = metaRaw.slice(metaPrefix.length, metaRaw.lastIndexOf(metaSuffix));
const metaList = JSON.parse(metaJsonStr);

const targetMeta = metaList.find((m) => m.id === "b2c3d4e5-f6a7-4890-8123-bcdef0123456");
if (!targetMeta) throw new Error("Article not found in staticArticlesMeta.ts");
targetMeta.title_bn = newBn;
targetMeta.title_en = newEn;
targetMeta.published_at = newDate;
targetMeta.created_at = newDate;

fs.writeFileSync(metaPath, metaPrefix + JSON.stringify(metaList, null, 2) + metaSuffix + "\n", { encoding: "utf8" });

for (const f of ["scripts/publish-shahnaz.mjs", "scripts/insert-shahnaz.sql", seedPath, metaPath, "scripts/revert-title-and-date.sql"]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
