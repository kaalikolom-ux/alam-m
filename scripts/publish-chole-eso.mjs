import fs from "node:fs";
import path from "node:path";

const articleId = "4f3fc3b2-2374-41bb-b5aa-abfb836a7d96";
const slug = "chole-eso-chupichupi-opekkhar-kache";
const categoryId = "fa17b7b2-a53b-4d67-b2bb-3828971b72ba"; // কবিতা
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-11T05:10:00.000Z";

const titleBn = "চলে এসো চুপিচুপি অপেক্ষার কাছে";
const titleEn = "Come Quietly to Where Longing Waits";
const excerptBn =
  "আমার কলমের ছোঁয়া তোমার কবিতার ‘পরে—সখি, যেথায় আছো ভালো থেকো, হৃদয় ছোঁয়ায় নাম লিখিয়ে চলে এসো চুপিচুপি অপেক্ষার কাছে...";
const excerptEn =
  "At the touch of my pen upon your poem—wherever you are, my dear, stay well and come quietly to where longing waits...";

const contentBn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>আমার কলমের ছোঁয়া<br>
তোমার কবিতার ‘পরে<br>
আবার আন্দোলিত হই<br>
ইচ্ছে করে আরেকবার ছুঁই<br>
আরেকবার…<br>
তোমায় কবিতায় সাঁজাতে</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">কবিতা হও<br>
কবিতা হবে? কবিতা সাঁজতে?<br>
বাসা বাঁধবে মনের ঘরে<br>
হৃদয়ের ছোঁয়ায় নাম হারাবে</p></blockquote>

  <p>আচ্ছা, এখন তবে আসি<br>
আবেগী হইয়ো না</p>

  <p class="!mb-0 font-medium text-foreground">সখি, যেথায় আছো ভালো থেকো<br>
হৃদয় ছোঁয়ায় নাম লিখিয়ে<br>
চলে এসো চুপিচুপি<br>
অপেক্ষার কাছে—<br>
কবিতার কল্পরাজ্যে<br>
কবিতা সাঁজতে<br>
কবিতা সাঁজাতে<br>
অপেক্ষার কাছে…</p>
</div>

<p class="mt-8 font-semibold text-primary">©আলম <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">২৯ এপ্রিল ২০২৪ইং, রাত ১০টা ৩৬মি.</span></p>`;

const contentEn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>At the touch of my pen<br>
Upon your poem,<br>
I am stirred once again—<br>
Longing to touch it one more time,<br>
One more time…<br>
To adorn you in verse</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Become poetry—<br>
Will you be poetry, dressed in verse?<br>
Build a home inside the chambers of the heart,<br>
And lose your name to the touch of the soul</p></blockquote>

  <p>Very well, let me take my leave for now—<br>
Do not grow overly tender</p>

  <p class="!mb-0 font-medium text-foreground">Beloved friend, wherever you are, stay well;<br>
Inscribing your name with the touch of the heart,<br>
Come quietly, softly,<br>
To where longing waits—<br>
Into the dream-realm of poetry,<br>
To be dressed as poetry,<br>
To adorn poetry,<br>
Right here beside waiting…</p>
</div>

<p class="mt-8 font-semibold text-primary">©Alam <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">29 April 2024, 10:36 PM</span></p>`;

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

fs.writeFileSync("scripts/insert-chole-eso.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-chole-eso.sql successfully");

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

for (const f of ["scripts/insert-chole-eso.sql", "scripts/publish-chole-eso.mjs", seedPath, metaPath]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
