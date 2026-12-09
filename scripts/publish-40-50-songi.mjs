import fs from "node:fs";
import path from "node:path";

const articleId = "f6a7b8c9-d0e1-4234-9567-f01234567890";
const slug = "40-50-bochoreo-ki-songi-khoja-bhul";
const categoryId = "0b772921-f656-483b-9f0d-664ebabede53"; // গল্প
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-09T17:00:00.000Z";

const titleBn = "৪০-৫০ বছরেও কি সঙ্গী খোঁজা ভুল?";
const titleEn = "Is Searching for a Companion at 40–50 a Mistake?";
const excerptBn =
  "মানুষের জীবনে ভালোবাসার কোনো নির্দিষ্ট বয়সসীমা নেই। বয়স নয়, সম্পর্কের যোগ্যতা নির্ধারিত হওয়া উচিত সততা, সম্মান, দায়িত্ববোধ এবং পারস্পরিক সম্মতির ভিত্তিতে।";
const excerptEn =
  "There is no age limit to love in human life. The worthiness of a relationship should be judged by honesty, respect, responsibility, and mutual consent—not by age.";

const contentBn = `<p class="text-base sm:text-lg leading-relaxed text-foreground/95">মানুষের জীবনে ভালোবাসার কোনো নির্দিষ্ট বয়সসীমা নেই। কৈশোরে ভালো লাগা আসে, তারুণ্যে ভালোবাসার স্বপ্ন জন্মায়, আর বয়স বাড়ার সঙ্গে সঙ্গে ভালোবাসার সংজ্ঞাটাও বদলে যায়। একটা সময় মানুষ শুধু কাউকে পাওয়ার জন্য কাউকে খোঁজে। পরে সে বুঝতে শেখে, কাউকে পাওয়া আর কারও সঙ্গে জীবন ভাগ করে নেওয়া এক বিষয় নয়।</p>

<div class="my-7 rounded-xl border border-primary/25 bg-primary/5 px-5 py-4 text-base sm:text-lg font-medium text-primary">
  তাহলে প্রশ্ন হলো, চল্লিশ কিংবা পঞ্চাশ বছর বয়সেও কেউ যদি একজন সঙ্গী খুঁজতে চান, তাতে ভুল কোথায়?
</div>

<p>আমাদের সমাজে একটা অদ্ভুত ধারণা প্রচলিত আছে। নির্দিষ্ট বয়স পার হয়ে গেলে মানুষের ব্যক্তিগত চাওয়া-পাওয়ার যেন আর কোনো মূল্য থাকে না। বিশেষ করে নারী কিংবা পুরুষ, যিনি জীবনের একটা দীর্ঘ সময় সংসার করেছেন, সন্তান বড় করেছেন, দায়িত্ব পালন করেছেন, কিংবা কোনো কারণে একা হয়ে গেছেন, তাঁর নতুন করে কাউকে ভালো লাগতে পারে না! ভালোবাসার প্রয়োজন অনুভব করতে পারেন না! কেউ কেউ তো এমনও মনে করেন, এই বয়সে সঙ্গী খোঁজার অর্থ বুঝি লজ্জার কিছু একটা।</p>

<p class="text-lg font-semibold text-foreground my-6 pl-4 border-l-4 border-primary">কিন্তু কেন?</p>

<p>জীবনের চল্লিশ কিংবা পঞ্চাশ বছর মানে তো জীবনের সমাপ্তি নয়। বরং এই বয়সে মানুষ নিজের সম্পর্কে অনেক বেশি জানেন। কোন আচরণ তাঁকে কষ্ট দেয়, কোন সম্পর্ক তাঁকে শান্তি দেয়, কী ধরনের মানুষ তাঁর মানসিক জগৎকে সমৃদ্ধ করে, সেসব বোঝার অভিজ্ঞতা তাঁর তৈরি হয়েছে।</p>

<p>তারুণ্যের ভালোবাসায় আবেগের প্রাধান্য থাকে। পরিণত বয়সের ভালোবাসায় আবেগের পাশাপাশি অভিজ্ঞতা, উপলব্ধি, পারস্পরিক শ্রদ্ধা এবং মানসিক প্রশান্তির প্রয়োজনও থাকে।</p>

<p>একজন মানুষের জীবনে সঙ্গীর প্রয়োজন কেবল শারীরিক আকর্ষণ কিংবা দাম্পত্য জীবনের মধ্যেই সীমাবদ্ধ নয়। কখনো প্রয়োজন হয় দিনের শেষে দুটো কথা বলার মতো একজন মানুষ। কখনো প্রয়োজন হয় নিজের আনন্দ, বিষণ্নতা, ভয় কিংবা একাকিত্ব ভাগ করে নেওয়ার। এমন একজন মানুষ, যার কাছে নিজের দুর্বলতাগুলো লুকিয়ে রাখতে হয় না। যার সঙ্গে কথা বলতে গিয়ে প্রতিটি বাক্য মেপে বলতে হয় না।</p>

<p class="font-medium text-foreground/95">বয়স বাড়লে মানুষের শরীরের পরিবর্তন আসে, সামাজিক পরিচয়ের পরিবর্তন আসে, দায়িত্বের ধরন বদলায়। কিন্তু অনুভূতি কি বয়সের সঙ্গে অবসর নেয়?</p>

<p>একজন বিধবা নারী যদি আবার ভালোবাসতে চান, তাতে অপরাধ কোথায়? একজন বিপত্নীক পুরুষ যদি নতুন করে সংসার সাজানোর স্বপ্ন দেখেন, তাঁকে নিয়ে হাসাহাসি করার কী আছে? দীর্ঘদিনের অসুখী সম্পর্ক থেকে বেরিয়ে আসা কেউ যদি জীবনের বাকি সময়টুকু একজন ভালো মানুষের সঙ্গে কাটাতে চান, সেটাও কি অস্বাভাবিক?</p>

<p>এমনকি যাঁরা কখনো বিয়ে করেননি, তাঁরাও তো এই বয়সে একজন সঙ্গীর প্রয়োজন অনুভব করতে পারেন।</p>

<hr class="my-8 border-border/50" />

<p class="font-semibold text-foreground">তবে সঙ্গী খোঁজার অর্থ যে কাউকে খুঁজে নেওয়া নয়, সেটাও মনে রাখা জরুরি।</p>

<p>এই বয়সে এসে সম্পর্কের ক্ষেত্রে সবচেয়ে বেশি প্রয়োজন সততা। নিজের অতীতকে অস্বীকার না করা, অন্যের অতীতকে অসম্মান না করা, কারও একাকিত্বকে সুযোগ হিসেবে ব্যবহার না করা এবং কাউকে নিজের প্রয়োজন পূরণের উপকরণ হিসেবে না দেখা। দুজন মানুষ যদি একে অপরের জীবনে আসেন, তবে তাঁদের দুজনেরই আলাদা জীবন, দায়িত্ব, সন্তান, পরিবার, অভ্যাস এবং ব্যক্তিগত পরিসর থাকতে পারে। নতুন সম্পর্ক মানেই পুরোনো সবকিছু মুছে ফেলা নয়।</p>

<p>বরং পরিণত সম্পর্কের সৌন্দর্য এখানেই যে, দুজন মানুষ একে অপরকে বদলে দেওয়ার চেষ্টা না করে, নিজেদের মতো করেই পাশাপাশি থাকতে শেখেন।</p>

<p>আরেকটি বিষয় খুব গুরুত্বপূর্ণ। সঙ্গী খোঁজা মানেই বিয়ে করতে হবে, এমন কোনো বাধ্যবাধকতা নেই। সম্পর্কের ধরন, প্রতিশ্রুতি এবং ভবিষ্যৎ নিয়ে দুজনের মধ্যে পরিষ্কার বোঝাপড়া থাকা প্রয়োজন। কেউ বিয়ে করতে চাইবেন, কেউ বন্ধুত্বের গভীরতায় একজন নির্ভরযোগ্য মানুষকে পাশে চাইবেন। প্রত্যেকের পরিস্থিতি ও সিদ্ধান্ত আলাদা হতে পারে। তবে কোনো সম্পর্কেই প্রতারণা, গোপনীয়তার অপব্যবহার কিংবা অন্যের অধিকার ক্ষুণ্ণ করার সুযোগ নেই।</p>

<hr class="my-8 border-border/50" />

<p>আমাদের সমাজে মানুষ কী বলবে, সেই ভয়টা অনেকের জীবনকে অদৃশ্য শিকলে বেঁধে রাখে। অথচ যারা সমালোচনা করেন, তাঁদের অধিকাংশই সেই নিঃসঙ্গ রাতগুলো ভাগ করে নিতে আসেন না। অসুস্থ হলে পাশে বসেন না। মন খারাপের দিনে এক কাপ চা নিয়ে হাজির হন না। জীবনের শূন্যতাগুলোও পূরণ করে দেন না।</p>

<p class="text-lg font-semibold text-foreground my-6 pl-4 border-l-4 border-primary">তাহলে নিজের জীবনের সিদ্ধান্ত নেওয়ার অধিকারটা কেন অন্যের হাতে তুলে দেব?</p>

<p>আমার মনে হয়, মানুষের বয়স বাড়লে ভালোবাসার অধিকার কমে যায় না; বরং ভালোবাসাকে বোঝার ক্ষমতা আরও পরিণত হয়। চল্লিশ কিংবা পঞ্চাশে এসে কেউ যদি একজন মানুষকে পাশে চান, সেটা তাঁর দুর্বলতা নয়। এটা তাঁর জীবনের প্রতি, অনুভূতির প্রতি এবং বেঁচে থাকার আনন্দের প্রতি স্বাভাবিক আকাঙ্ক্ষা।</p>

<p>আমরা প্রায়ই বলি, জীবনের শেষ দিন পর্যন্ত মানুষকে বাঁচতে হয়। কিন্তু বেঁচে থাকার মধ্যে যদি অনুভব না থাকে, যদি মনের কথা বলার কেউ না থাকে, যদি আনন্দ ভাগ করে নেওয়ার মতো একজন মানুষও না থাকে, তাহলে সেই বেঁচে থাকাটা কতটা পরিপূর্ণ?</p>

<p>জীবন একবারই পাওয়া যায়। সেই জীবনের প্রথম অর্ধেকটা হয়তো কেটে গেছে দায়িত্বে, সংসারে, সন্তান পালনে, ভুল বোঝাবুঝিতে কিংবা নানা প্রতিকূলতায়। কিন্তু বাকি অর্ধেকটা যে একাকিত্বের কাছে সমর্পণ করতে হবে, এমন কোনো নিয়ম তো নেই।</p>

<p>বরং জীবনের যে সময়টুকু অবশিষ্ট আছে, সেখানে একজন ভালো মানুষকে পাশে পাওয়ার ইচ্ছা থাকতেই পারে।</p>

<div class="my-7 rounded-xl border border-border/60 bg-card/70 p-5 text-base font-medium leading-relaxed text-foreground">
  বয়স নয়, সম্পর্কের যোগ্যতা নির্ধারিত হওয়া উচিত সততা, সম্মান, দায়িত্ববোধ এবং পারস্পরিক সম্মতির ভিত্তিতে।
</div>

<p>তাই ৪০-৫০ বছর বয়সে সঙ্গী খোঁজা ভুল নয়। ভুল হতে পারে কাউকে ঠকানো, কারও আবেগ নিয়ে খেলা করা, কিংবা নিজের চাহিদার কাছে অন্য একজন মানুষের স্বাধীনতাকে বিসর্জন দেওয়া।</p>

<p>ভালোবাসার জন্য বয়সের অনুমতি লাগে না। লাগে দুটো পরিণত মন, পারস্পরিক সম্মান আর পাশাপাশি পথ চলার আন্তরিক ইচ্ছা।</p>

<blockquote class="leading-loose text-foreground"><p class="!mb-0"><strong>জীবনের একটা বয়সের পর মানুষ আর কাউকে পাওয়ার স্বপ্ন দেখে না, এমন নয়। কখনো কখনো সে শুধু এমন একজনকে খোঁজে, যার পাশে বসে জীবনের বাকি দিনগুলো একটু নির্ভার হয়ে কাটানো যায়।</strong></p></blockquote>

<p class="mt-6 text-lg font-semibold text-primary">সেই চাওয়াটুকুকে অসম্মান করার অধিকার কারও নেই।</p>`;

const contentEn = `<p class="text-base sm:text-lg leading-relaxed text-foreground/95">There is no fixed age limit for love in human life. Fondness arrives in adolescence, dreams of romance bloom in youth, and with advancing years, the very definition of love transforms. At one stage, we search for someone simply to possess them. Later we learn that possessing someone and sharing a life together are not the same thing.</p>

<div class="my-7 rounded-xl border border-primary/25 bg-primary/5 px-5 py-4 text-base sm:text-lg font-medium text-primary">
  So the question is: if someone in their forties or fifties wishes to look for a companion, where is the wrong in that?
</div>

<p>A strange notion persists in our society—as if once a certain age passes, a person's personal hopes and needs lose all value. Especially a woman or a man who has spent long years keeping a household, raising children, fulfilling duties, or who has somehow ended up alone—as if they cannot grow fond of someone anew, nor feel the need for affection! Some even go so far as to view seeking companionship at this age as something shameful.</p>

<p class="text-lg font-semibold text-foreground my-6 pl-4 border-l-4 border-primary">But why?</p>

<p>Forty or fifty is not the end of life. On the contrary, at this age people understand themselves far better. They have earned the wisdom to know which behavior wounds them, which bond brings peace, and what kind of companion enriches their inner world.</p>

<p>The love of youth is driven largely by passion. Mature love asks for passion alongside experience, discernment, mutual respect, and emotional serenity.</p>

<p>The need for a partner in life is never confined to physical attraction or conventional matrimony alone. Sometimes one simply needs someone to share a few words with at the end of the day—someone with whom to share joy, sorrow, fear, or loneliness; someone before whom one never needs to hide vulnerabilities or measure every sentence carefully.</p>

<p class="font-medium text-foreground/95">With age, the body changes, social roles shift, and responsibilities evolve. Yet do feelings ever retire with age?</p>

<p>If a widowed woman wishes to love again, where is the crime? If a widower dreams of rebuilding a home, what is there to mock? If someone stepping out of a long, unhappy relationship wants to spend their remaining years alongside a kind human being, is that unnatural?</p>

<p>Even those who never married may feel the need for companionship at this stage of life.</p>

<hr class="my-8 border-border/50" />

<p class="font-semibold text-foreground">Yet it is equally vital to remember that seeking a companion does not mean settling for just anyone.</p>

<p>At this stage of life, what matters most in a relationship is honesty—not denying one's own past, never disrespecting another's past, never exploiting someone's loneliness, and never treating anyone merely as an instrument to satisfy one's needs. When two people enter each other's lives, both may have separate worlds, duties, children, families, habits, and personal space. A new relationship does not mean erasing everything that came before.</p>

<p>Rather, the beauty of a mature bond lies in learning to walk side by side just as you are, without trying to force the other to change.</p>

<p>One more thing is crucial: seeking companionship does not strictly require marriage. Both people need clarity regarding the nature of their bond, commitments, and future. Some may wish to marry; others may seek a trustworthy friend beside them through deep companionship. Everyone's circumstances and choices differ. Yet in no relationship is there room for deception, misuse of trust, or violating another's dignity and rights.</p>

<hr class="my-8 border-border/50" />

<p>In our society, fear of "what people will say" keeps many lives bound in invisible chains. Yet most of those critics never arrive to share those lonely nights. They do not sit beside your bed when you fall ill, bring a cup of tea on heavy days, or fill the quiet voids of life.</p>

<p class="text-lg font-semibold text-foreground my-6 pl-4 border-l-4 border-primary">Then why hand the right to decide our own lives over to others?</p>

<p>As people grow older, their right to love does not shrink; rather, their capacity to understand love matures. Wanting someone beside you in your forties or fifties is not a weakness—it is a natural longing for life, feeling, and the joy of living.</p>

<p>We often say a person must live until their final day. Yet if living holds no warmth, no one to speak openly with, and no one with whom to share joy—how complete is that life?</p>

<p>We get only one life. Perhaps its first half passed in duty, family burdens, raising children, misunderstandings, or hardship. Yet there is no rule requiring the remaining half to be surrendered to solitude. There is every reason to hope for a good companion beside you for the years ahead.</p>

<div class="my-7 rounded-xl border border-border/60 bg-card/70 p-5 text-base font-medium leading-relaxed text-foreground">
  Not age, but honesty, respect, accountability, and mutual consent should define the worthiness of a relationship.
</div>

<p>Searching for a companion at forty or fifty is not a mistake. What is wrong is deceiving someone, playing with their emotions, or sacrificing another person's freedom at the altar of your own desires.</p>

<p>Love does not need age's permission. It only asks for two mature hearts, mutual respect, and a sincere wish to walk side by side.</p>

<blockquote class="leading-loose text-foreground"><p class="!mb-0"><strong>It is not that beyond a certain age one stops dreaming of holding someone dear. Sometimes one simply looks for a person beside whom the remaining days of life can be spent a little more peacefully.</strong></p></blockquote>

<p class="mt-6 text-lg font-semibold text-primary">No one has the right to disrespect that wish.</p>`;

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

fs.writeFileSync("scripts/insert-40-50-songi.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-40-50-songi.sql successfully");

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
    category_name_bn: "গল্প",
    category_name_en: "Stories",
    category_slug: "golpo",
  });
  fs.writeFileSync(metaPath, metaPrefix + JSON.stringify(metaList, null, 2) + metaSuffix + "\n", { encoding: "utf8" });
  console.log("Updated src/lib/staticArticlesMeta.ts");
}

for (const f of ["scripts/insert-40-50-songi.sql", "scripts/publish-40-50-songi.mjs", seedPath, metaPath]) {
  const b = fs.readFileSync(f);
  console.log(f, "BOM?", b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf);
}
