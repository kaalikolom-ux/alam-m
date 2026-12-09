import fs from "node:fs";
import path from "node:path";

const articleId = "c3d4e5f6-a7b8-4901-9234-cdef01234567";
const slug = "shekol";
const categoryId = "fa17b7b2-a53b-4d67-b2bb-3828971b72ba"; // কবিতা
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-09T06:56:00.000Z";

const titleBn = "🔗শেকল";
const titleEn = "🔗Shackles";
const excerptBn =
  "যে মানুষটাকে এতটা কাছে চাইছি, তারও হয়তো কিছু অদৃশ্য দেয়াল আছে, কিছু না বলা অভিমান, কিছু অসমাপ্ত দায়, কিংবা হাত-পায়ে পরানো এমন শেকল—যার চাবিটাও তার নিজের কাছে নেই।";
const excerptEn =
  "Perhaps the one we long to hold so close also carries unseen walls, unspoken hurts, unfinished duties—or shackles upon their hands and feet whose key isn't even in their own keeping.";

const contentBn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>আমরা কেন জানি নিজের জন্যই বড্ড বেশি স্বার্থপর,<br>
নিজের চাওয়াগুলোকে ভালোবাসার নাম দিয়ে সাজাই,<br>
তারপর মানুষটাকে নিজের মতো করে পেতে চাই।</p>

  <p>একবারও ভাবি না,<br>
যে মানুষটাকে এতটা কাছে চাইছি,<br>
তারও হয়তো কিছু অদৃশ্য দেয়াল আছে,<br>
কিছু না বলা অভিমান,<br>
কিছু অসমাপ্ত দায়,<br>
কিংবা হাত-পায়ে পরানো এমন শেকল 🔗<br>
যার চাবিটাও তার নিজের কাছে নেই।</p>

  <p>আমরা শুধু আমাদের অপেক্ষার হিসাব রাখি,<br>
কতক্ষণ সে কথা বলল না,<br>
কেন একটু বেশি সময় দিল না,<br>
কেন আগের মতো করে কাছে এলো না।</p>

  <p>অথচ খোঁজ নিই না,<br>
তার দিনগুলো কেমন কাটছে,<br>
কতটা ক্লান্তি জমেছে বুকের ভেতর,<br>
কতটা পথ তাকে একা পেরোতে হচ্ছে।</p>

  <p>আমরা চাই, সে আমাদের জন্য সময় বের করুক,<br>
নিজের সব ব্যস্ততা সরিয়ে রাখুক,<br>
আমাদের মন খারাপের কারণগুলো বুঝে নিক,<br>
অথচ তার মন খারাপের ভাষা পড়তে শিখি না।</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">ভালোবাসা কি তবে শুধু পাওয়ার নাম?<br>
শুধু নিজের শূন্যতা ভরাট করার আয়োজন?<br>
মানুষকে কাছে টেনে রাখার অদৃশ্য কোনো অধিকার?</p></blockquote>

  <p>আমার তো মনে হয়,<br>
ভালোবাসা মানে কখনো কখনো একটু দূরে দাঁড়ানো,<br>
তার আটকে থাকা দিনগুলোর প্রতি সহানুভূতিশীল হওয়া,<br>
তার শেকলগুলোকে নিজের অভিমান দিয়ে<br>
আরও ভারী করে না তোলা।</p>

  <p class="!mb-0 font-medium text-foreground">যে মানুষটাকে ভালোবাসি,<br>
তাকে আমার মতো করে পাওয়ার চেয়ে<br>
তার মতো করে বাঁচতে দেওয়াটাই<br>
হয়তো ভালোবাসার সবচেয়ে সুন্দরতম নাম।</p>
</div>

<p class="mt-8 font-semibold text-primary">©আলম <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">৯ ডিসেম্বর ২০২৬ইং, বেলা ১২টা ৫৬মি.</span></p>`;

const contentEn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>Somehow we are all a little too selfish for ourselves,<br>
Dressing our own desires in the name of love,<br>
And then wanting the other person solely on our own terms.</p>

  <p>We never stop once to think—<br>
The person we long to pull so close<br>
May also have invisible walls around them,<br>
Unspoken hurts,<br>
Unfinished obligations,<br>
Or shackles bound around their hands and feet 🔗<br>
Whose key is not even in their own possession.</p>

  <p>We only keep ledger of our waiting:<br>
How long they did not speak,<br>
Why they could not spare a little more time,<br>
Why they did not draw near the way they used to.</p>

  <p>Yet we never ask<br>
How their days are passing,<br>
How much weariness has gathered inside their chest,<br>
How far a road they have had to walk alone.</p>

  <p>We want them to carve out time for us,<br>
To push aside all their own busy hours,<br>
To understand every reason behind our heavy hearts—<br>
Yet we never learn to read the language of their sorrow.</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Is love, then, only another name for taking?<br>
Merely an arrangement to fill our own emptiness?<br>
Some unseen right to keep holding someone near?</p></blockquote>

  <p>It seems to me instead<br>
That love sometimes means standing a little apart,<br>
Being gentle toward their captive days,<br>
And never making their shackles heavier<br>
With the weight of our own wounded pride.</p>

  <p class="!mb-0 font-medium text-foreground">Rather than possessing the one I love<br>
In the shape I wish for myself,<br>
Perhaps letting them live in their own true way<br>
Is the loveliest name of love.</p>
</div>

<p class="mt-8 font-semibold text-primary">©Alam <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">9 December 2026, 12:56 PM</span></p>`;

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

fs.writeFileSync("scripts/insert-shekol.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-shekol.sql successfully");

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

for (const f of ["scripts/insert-shekol.sql", "scripts/publish-shekol.mjs", seedPath, metaPath]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
