import fs from "node:fs";

const oldBn = "শাহনাজ: একটি কবিতা, কিছু অপ্রকাশিত জীবনকথা এবং ভালোবাসার পাঠ";
const newBn = "কবিতার ভাঁজে ভাঁজে লুকিয়ে থাকা তোর জীবনকথা";
const oldEn = "Shahnaz: A Poem, Some Untold Life Stories, and a Reading of Love";
const newEn = "Your Life Story Hidden Within the Folds of the Poem";

for (const f of [
  "scripts/publish-shahnaz.mjs",
  "scripts/insert-shahnaz.sql",
  "src/integrations/d1/seed-data.ts",
  "src/lib/staticArticlesMeta.ts",
]) {
  let content = fs.readFileSync(f, "utf8");
  if (!content.includes(oldBn)) {
    throw new Error("Missing oldBn in " + f);
  }
  content = content.replaceAll(oldBn, newBn).replaceAll(oldEn, newEn);
  fs.writeFileSync(f, content, { encoding: "utf8" });
  const buf = fs.readFileSync(f);
  console.log(f, "updated; BOM?", buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf);
}
