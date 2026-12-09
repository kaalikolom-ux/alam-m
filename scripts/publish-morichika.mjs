import fs from "node:fs";
import path from "node:path";

const articleId = "d4e5f6a7-b8c9-4012-9345-def012345678";
const slug = "morichikar-sathe-atmiyata";
const categoryId = "fa17b7b2-a53b-4d67-b2bb-3828971b72ba"; // কবিতা
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-09T03:00:00.000Z";

const titleBn = "মরীচিকার সাথে আত্মীয়তা";
const titleEn = "Kinship with a Mirage";
const excerptBn =
  "কখনো কখনো সেই খোঁজ এতটাই গভীর হয়, মরীচিকাকেও জল ভেবে ঝাঁপিয়ে পড়ি, নিজের ভেতরের সমস্ত আবেগ অনুভূতি উজাড় করে আত্মাহুতি দিই—এক অদেখা সম্পর্কের কাছে।";
const excerptEn =
  "Sometimes that search runs so deep we mistake a mirage for water and leap in, pouring out every feeling within us in sacrifice to an unseen bond.";

const contentBn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>সোশ্যাল মিডিয়া জুড়ে আমার -<br>
কত কত বন্ধু, কত নাম, কত মুখ,<br>
কত পরিচিতির ভিড়,<br>
কারও সঙ্গে প্রতিদিন কথা হয়,<br>
কারও সঙ্গে জমে থাকে দিনের পর দিন গল্প -<br>
ভালোবাসার।</p>

  <p>কেউ ইনবক্সে এসে মন খারাপের খবর নেয়,<br>
কেউ মাঝরাতে একটা ভয়েস কল করে,<br>
অথবা একটু ঘনিষ্ঠতা বাড়লে মোবাইলের পর্দায়<br>
মুখোমুখি বসে যাই আমরা।</p>

  <p>চেহারা দেখা হয়, হাসি বিনিময় হয়,<br>
মনে হয়,<br>
মানুষটাকে বুঝি চিনে ফেলেছি, অথচ<br>
তার চোখের আড়ালে কত অচেনা অন্ধকার,<br>
কত না বলা কথা,<br>
কত গোপন অধ্যায়!</p>

  <p>আত্মা ভাগ করে নেওয়ার অভিনয়ও চলে,<br>
যদিও সত্যিকারের ভাগাভাগি হয় সামান্যই,<br>
বেশিরভাগ সময় আমরা একে অন্যকে দেখি, দেখাই<br>
নিজেদের সাজানো জীবনের কিছু পাতা।</p>

  <p>কেউ দেখায় সুখ,<br>
কেউ দেখায় অভিমান,<br>
কেউ ভালোবাসার শব্দে সাজিয়ে রাখে ইনবক্স,<br>
আর আমরা সেই শব্দের ভেতর খুঁজে ফিরি -<br>
একটা নির্ভরতার ঠিকানা।</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">কখনো কখনো সেই খোঁজ এতটাই গভীর হয়,<br>
মরীচিকাকেও জল ভেবে ঝাঁপিয়ে পড়ি,<br>
নিজের ভেতরের সমস্ত আবেগ অনুভূতি<br>
উজাড় করে আত্মাহুতি দিই -<br>
এক অদেখা সম্পর্কের কাছে।</p></blockquote>

  <p class="!mb-0 font-medium text-foreground">তারপর একদিন বুঝতে পারি,<br>
পর্দার ওপাশের মানুষটি হয়তো বন্ধু ছিল, কিন্তু<br>
আমার মতো করে কখনো আপন ছিল না।</p>
</div>

<p class="mt-8 font-semibold text-primary">©আলম <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">৯ ডিসেম্বর ২০২৬ইং, সকাল ৯টা</span></p>`;

const contentEn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>Across social media around me—<br>
So many friends, so many names, so many faces,<br>
Such a crowd of familiar strangers.<br>
With some, conversation flows every single day;<br>
With others, day after day gathers stories—<br>
Of love.</p>

  <p>Someone steps into the inbox to ask why the heart feels heavy,<br>
Someone places a voice call at midnight,<br>
Or, when closeness grows a little deeper,<br>
We sit face to face across a phone screen.</p>

  <p>Faces are seen, smiles are traded,<br>
And it feels<br>
As though we have come to know the person—yet<br>
Behind their eyes lie so many unfamiliar shadows,<br>
So many unspoken words,<br>
So many secret chapters!</p>

  <p>Even the pretense of sharing souls goes on,<br>
Though real sharing is rare indeed;<br>
Most of the time we watch, and show each other<br>
Only curated pages of our arranged lives.</p>

  <p>One shows joy,<br>
Another shows wounded pride,<br>
Someone lines the inbox with tender words of love,<br>
And inside those words we keep searching—<br>
For an address we can lean on.</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Sometimes that search runs so deep<br>
We mistake even a mirage for water and leap in,<br>
Pouring out every emotion inside us<br>
In sacrifice—<br>
Before an unseen bond.</p></blockquote>

  <p class="!mb-0 font-medium text-foreground">Then one day we come to understand:<br>
The person beyond the screen may have been a friend, yet<br>
Never truly belonged to us the way we belonged to them.</p>
</div>

<p class="mt-8 font-semibold text-primary">©Alam <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">9 December 2026, 9:00 AM</span></p>`;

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

fs.writeFileSync("scripts/insert-morichika.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-morichika.sql successfully");

// Update src/integrations/d1/seed-data.ts (insert right after shekol chronologically)
const seedPath = path.resolve("src/integrations/d1/seed-data.ts");
const seedRaw = fs.readFileSync(seedPath, "utf8");
const seedPrefix = "// Auto-generated initial seed data from Supabase for Cloudflare D1 (SQLite)\nexport const INITIAL_SEED_DATA = ";
const seedSuffix = " as const;";
const seedData = JSON.parse(seedRaw.slice(seedPrefix.length, seedRaw.lastIndexOf(seedSuffix)));

if (!seedData.articles.some((a) => a.slug === slug)) {
  const newArt = {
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
  };
  const shekolIdx = seedData.articles.findIndex((a) => a.slug === "shekol");
  if (shekolIdx >= 0) {
    seedData.articles.splice(shekolIdx + 1, 0, newArt);
  } else {
    seedData.articles.unshift(newArt);
  }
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
  const newMeta = {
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
  };
  const shekolMetaIdx = metaList.findIndex((m) => m.slug === "shekol");
  if (shekolMetaIdx >= 0) {
    metaList.splice(shekolMetaIdx + 1, 0, newMeta);
  } else {
    metaList.unshift(newMeta);
  }
  fs.writeFileSync(metaPath, metaPrefix + JSON.stringify(metaList, null, 2) + metaSuffix + "\n", { encoding: "utf8" });
  console.log("Updated src/lib/staticArticlesMeta.ts");
}

for (const f of ["scripts/insert-morichika.sql", "scripts/publish-morichika.mjs", seedPath, metaPath]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
