INSERT OR REPLACE INTO articles (
  id, slug, title_bn, title_en, excerpt_bn, excerpt_en, content_bn, content_en, cover_image_url, published, published_at, author_id, created_at, updated_at
) VALUES (
  'e5f6a7b8-c9d0-4123-9456-ef0123456789',
  'zip-filer-bhetor-tumi',
  'জিপ ফাইলের ভেতর তুমি',
  'You Inside a Zip File',
  'যত সৌন্দর্য জিপ ফাইল করে রেখেছিলে, চল্লিশ পেরোতেই তার সব পাসওয়ার্ড খুলে গেল, তুমি নারী থেকে আরও বেশি নারী হয়ে গেলে।',
  'All the beauty you kept zipped away unlocked all its passwords the moment you crossed forty—and from a woman, you became all the more woman.',
  '<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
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

<p class="mt-8 font-semibold text-primary">©আলম <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">৯ ডিসেম্বর ২০২৬ইং, রাত ১০টা ৯মি.</span></p>',
  '<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/60 p-6 sm:p-8 shadow-sm space-y-6 text-base sm:text-[17px] leading-[2.05] font-serif text-foreground/95">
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

<p class="mt-8 font-semibold text-primary">©Alam <span class="text-xs font-normal text-muted-foreground block mt-1 font-sans">9 December 2026, 10:09 PM</span></p>',
  NULL,
  1,
  '2026-12-09T16:09:00.000Z',
  '6a308470-2d8d-4cd8-996b-a96de32efdc2',
  datetime('now'),
  datetime('now')
);

INSERT OR REPLACE INTO article_categories (article_id, category_id)
VALUES ('e5f6a7b8-c9d0-4123-9456-ef0123456789', 'fa17b7b2-a53b-4d67-b2bb-3828971b72ba');
