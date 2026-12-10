import fs from "node:fs";
import path from "node:path";

const articleId = "a7b8c9d0-e1f2-4345-9678-0123456789ab";
const slug = "nordomay-bose-akash-dekha";
const categoryId = "fa17b7b2-a53b-4d67-b2bb-3828971b72ba"; // কবিতা
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-10T07:43:00.000Z";

const titleBn = "🔵 নর্দমায় বসে আকাশ দেখা";
const titleEn = "🔵 Watching the Sky from the Gutter";
const excerptBn =
  "নর্দমায় বসে মানুষের আকাশ দেখা হয়তো খুব একটা শোভন নয়, তবু আমার তো আকাশ দেখার অভ্যাস আছে। তাই ময়লার ভেতরে বসেও মাঝে মাঝে মেঘের সৌন্দর্য খুঁজে নিই।";
const excerptEn =
  "Looking up at the sky while sitting in a gutter may not seem very graceful, yet watching the sky is a habit of mine—so even from the filth below, I sometimes find the beauty of the clouds.";

const contentBn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>তাৎক্ষণিক যা মনে আসে, বলে ফেলি<br>
কথার আগে শব্দগুলোকে<br>
খুব একটা বাছাই করে নিই না।<br>
কখনো তাতে তোমার মন খারাপ হয়,<br>
কখনো ঠোঁটের কোণে হাসি জমে,<br>
কখনো ভাবো, বুঝি রোমান্টিক হওয়ার চেষ্টা করছি।</p>

  <p>অথচ আমার কথার ভেতর<br>
তুমি যে এত রকম অর্থ খুঁজে পাও,<br>
সেটা ভেবেই আমার হাসি পায়।<br>
তোমার এই দুই রকম ভাবনাই<br>
আমাকে একেবারে নর্দমায় নামিয়ে দেয়।</p>

  <p>তারপর সেখানেই বসে থাকি,<br>
নিজের ছায়ার সঙ্গে গল্প করি,<br>
কে কী ভাবল, কেন ভাবল,<br>
সেসবের হিসাব মেলানোর চেষ্টা করি না।</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">নর্দমায় বসে মানুষের আকাশ দেখা<br>
হয়তো খুব একটা শোভন নয়,<br>
তবু আমার তো আকাশ দেখার অভ্যাস আছে।<br>
তাই ময়লার ভেতরে বসেও<br>
মাঝে মাঝে মেঘের সৌন্দর্য খুঁজে নিই।</p></blockquote>

  <p>যা মনে আসে, তাই বলি,<br>
যা বলতে ইচ্ছে করে, তাই লিখি,<br>
কথার মধ্যে বাড়তি কোনো প্রতিশ্রুতি নেই,<br>
আবার সব কথাই যে অর্থহীন, তাও নয়।</p>

  <p class="!mb-0 font-medium text-foreground">তুমি কষ্ট পেলে সেটা তোমার অনুভব,<br>
রোমান্টিকতা খুঁজে পেলে সেটাও তোমার পাঠ।<br>
আমি শুধু আমার মতো করে কথা বলি,<br>
নর্দমায় বসে থাকা মানুষটার<br>
এর চেয়ে সুন্দর কোনো স্বাধীনতা নেই।</p>
</div>

<p class="mt-8 font-semibold text-primary">©আলম <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">১০ ডিসেম্বর ২০২৬ইং, বেলা ১টা ৪৩মি.</span></p>`;

const contentEn = `<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
  <p>Whatever crosses my mind in the moment, I speak aloud;<br>
Before speaking, I scarcely<br>
Sort and polish my words.<br>
Sometimes they leave your heart heavy,<br>
Sometimes a smile gathers at the corner of your lips,<br>
Sometimes you wonder if I am trying to sound romantic.</p>

  <p>Yet inside my plain words,<br>
The sheer variety of meanings you manage to uncover<br>
Cannot help but make me smile.<br>
Both of those thoughts of yours<br>
Push me straight down into the gutter.</p>

  <p>So right there I stay seated,<br>
Talking quietly with my own shadow;<br>
Who thought what, and why they thought it—<br>
I do not try to balance those accounts.</p>

  <blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Looking up at the sky while sitting in a gutter<br>
May not appear very proper,<br>
Yet gazing at the sky is a habit of mine.<br>
So even seated amid the filth,<br>
Every now and then I find the beauty of the clouds.</p></blockquote>

  <p>What comes to mind, I say;<br>
What longs to be spoken, I write.<br>
There are no extra promises hidden in my words,<br>
Yet neither is every word meaningless.</p>

  <p class="!mb-0 font-medium text-foreground">If you feel hurt, that is your own feeling;<br>
If you find romance there, that too is your reading.<br>
I only speak in the way that is mine—<br>
For someone sitting inside the gutter,<br>
There is no lovelier freedom than this.</p>
</div>

<p class="mt-8 font-semibold text-primary">©Alam <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">10 December 2026, 1:43 PM</span></p>`;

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

fs.writeFileSync("scripts/insert-nordoma.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-nordoma.sql successfully");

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

for (const f of ["scripts/insert-nordoma.sql", "scripts/publish-nordoma.mjs", seedPath, metaPath]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
