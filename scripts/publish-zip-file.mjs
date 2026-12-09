import fs from "node:fs";
import path from "node:path";

const articleId = "e5f6a7b8-c9d0-4123-9456-ef0123456789";
const slug = "zip-filer-bhetor-tumi";
const categoryId = "fa17b7b2-a53b-4d67-b2bb-3828971b72ba"; // কবিতা
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-09T16:09:00.000Z";

const titleBn = "জিপ ফাইলের ভেতর তুমি";
const titleEn = "You Inside a Zip File";
const excerptBn =
  "যত সৌন্দর্য জিপ ফাইল করে রেখেছিলে, চল্লিশ পেরোতেই তার সব পাসওয়ার্ড খুলে গেল, তুমি নারী থেকে আরও বেশি নারী হয়ে গেলে।";
const excerptEn =
  "All the beauty you kept zipped away unlocked all its passwords the moment you crossed forty—and from a woman, you became all the more woman.";

const contentBn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>যত সৌন্দর্য জিপ ফাইল করে রেখেছিলে,<br>
চল্লিশ পেরোতেই তার সব পাসওয়ার্ড খুলে গেল,<br>
তুমি নারী থেকে আরও বেশি নারী হয়ে গেলে।<br>
যে সৌন্দর্য একদিন আড়ালে রাখতে,<br>
আজ তার গন্ধ নিজেই পথ চিনে নেয়।<br>
জিপ করা ফাইল থেকে মৃগয়ার সুগন্ধি<br>
আর যে লুকোনো থাকে না,<br>
তোমার চোখের ভেতরেও এখন তার আনাগোনা।</p>

  <p>বয়স তোমাকে কমায়নি একটুও,<br>
বরং শরীরের বর্ণমালায় যোগ করেছে নতুন স্বর,<br>
ঠোঁটে জমেছে না-বলা কত আহ্বান,<br>
চাহনিতে এসেছে এক অদ্ভুত আত্মবিশ্বাস।<br>
তুমি এখন আর কেবল সুন্দর নও,<br>
তোমার সৌন্দর্য জানে নিজের ক্ষমতা,<br>
জানে কখন নীরব থাকতে হয়,<br>
কখন একটুখানি হাসিতে কঠিন জবাব দিতে হয়।</p>

  <blockquote class="!mb-0 leading-loose text-foreground/95"><p class="!mb-0">চল্লিশ মানে ফুরিয়ে যাওয়া নয় নারী,<br>
চল্লিশ মানে নিজের ভেতর নিজেকে আবিষ্কার,<br>
তুমি নারী, চল্লিশে আরও মৃগয়া নারী হয়ে ওঠো,<br>
আর আমি তোমার সৌন্দর্যের কাছে<br>
প্রতিদিন একটু একটু করে আত্মসমর্পণ করি।</p></blockquote>
</div>

<p class="mt-8 font-semibold text-primary">©আলম <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">৯ ডিসেম্বর ২০২৬ইং, রাত ১০টা ৯মি.</span></p>`;

const contentEn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>All the beauty you kept packed inside a zip file<br>
Unlocked every password the moment you turned forty—<br>
From a woman, you grew into even more of a woman.<br>
The beauty you once kept hidden out of sight,<br>
Today its fragrance finds its own way out.<br>
From that zipped archive, the musk-like scent<br>
No longer stays concealed—<br>
Even within your eyes, it now quietly comes and goes.</p>

  <p>Age has not diminished you in the least;<br>
Rather, it added new vowels to the alphabet of your grace,<br>
Unspoken invitations gathered upon your lips,<br>
And a rare quiet confidence entered your gaze.<br>
You are no longer merely beautiful—<br>
Your beauty knows its own power,<br>
Knows when to keep silent,<br>
And when to answer firmly with the slightest smile.</p>

  <blockquote class="!mb-0 leading-loose text-foreground/95"><p class="!mb-0">Forty does not mean fading away, woman;<br>
Forty means discovering yourself within yourself.<br>
Woman, at forty you bloom into an even more alluring presence,<br>
While before your beauty,<br>
Day by day, little by little, I surrender.</p></blockquote>
</div>

<p class="mt-8 font-semibold text-primary">©Alam <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">9 December 2026, 10:09 PM</span></p>`;

const escapeSql = (str) => (str ? str.replace(/'/g, "''") : "");

const sqlContent = `INSERT OR REPLACE INTO articles (
  id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en, cover_image_url, published, published_at, author_id, created_at, updated_at
) VALUES (
  '${articleId}',
  '${escapeSql(slug)}',
  '${escapeSql(titleBn)}',
  '${escapeSql(titleEn)}',
  '${escapeSql(excerptBn)}',
  '${escapeSql(excerptEn)}',
  '${escapeSql(contentBn)}',
  '${escapeSql(contentEn)}',
  NULL,
  1,
  '${publishedAt}',
  '${authorId}',
  datetime('now'),
  datetime('now')
);

INSERT OR REPLACE INTO article_categories (article_id, category_id)
VALUES ('${articleId}', '${categoryId}');
`;

fs.writeFileSync("scripts/insert-zip-file.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-zip-file.sql successfully");

// Update src/integrations/d1/seed-data.ts
const seedPath = path.resolve("src/integrations/d1/seed-data.ts");
const seedRaw = fs.readFileSync(seedPath, "utf8");
const seedPrefix = "// Auto-generated initial seed data from Supabase for Cloudflare D1 (SQLite)\nexport const INITIAL_SEED_DATA = ";
const seedSuffix = " as const;";
const seedData = JSON.parse(seedRaw.slice(seedPrefix.length, seedRaw.lastIndexOf(seedSuffix)));

if (!seedData.articles.some((a) => a.slug === slug)) {
  seedData.articles.unshift({
    id: articleId,
    slug,
    title_bn: titleBn,
    title_en: titleEn,
    excerpt_bn: excerptBn,
    excerpt_en: excerptEn,
    content_bn: contentBn,
    content_en: contentEn,
    cover_image_url: null,
    published: 1,
    published_at: publishedAt,
    author_id: authorId,
  });
  seedData.article_categories.unshift({
    article_id: articleId,
    category_id: categoryId,
  });
  fs.writeFileSync(seedPath, seedPrefix + JSON.stringify(seedData, null, 2) + seedSuffix + "\n", { encoding: "utf8" });
  console.log("Updated src/integrations/d1/seed-data.ts");
}

// Update src/lib/staticArticlesMeta.ts
const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
const metaRaw = fs.readFileSync(metaPath, "utf8");
const metaPrefix = "// Auto-generated static metadata for articles (UTF-8 without BOM)\nexport const STATIC_ARTICLES_META = ";
const metaSuffix = " as const;";
const metaList = JSON.parse(metaRaw.slice(metaPrefix.length, metaRaw.lastIndexOf(metaSuffix)));

if (!metaList.some((m) => m.slug === slug)) {
  metaList.unshift({
    id: articleId,
    slug,
    title_bn: titleBn,
    title_en: titleEn,
    excerpt_bn: excerptBn,
    excerpt_en: excerptEn,
    cover_image_url: null,
    published: 1,
    published_at: publishedAt,
    created_at: publishedAt,
    author_name_bn: "আলম",
    author_name_en: "Alam",
    category_name_bn: "কবিতা",
    category_name_en: "Poetry",
    category_slug: "kobita",
  });
  fs.writeFileSync(metaPath, metaPrefix + JSON.stringify(metaList, null, 2) + metaSuffix + "\n", { encoding: "utf8" });
  console.log("Updated src/lib/staticArticlesMeta.ts");
}

for (const f of ["scripts/insert-zip-file.sql", "scripts/publish-zip-file.mjs", seedPath, metaPath]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
