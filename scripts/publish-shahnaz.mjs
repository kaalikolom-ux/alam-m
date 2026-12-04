import fs from "node:fs";
import path from "node:path";

const articleId = "b2c3d4e5-f6a7-4890-8123-bcdef0123456";
const slug = "shahnaz-ekti-kobita-jibonkotha-bhalobashar-path";
const categoryId = "555b556e-d5be-46be-bd97-16aa41828db8"; // স্মৃতিকথা
const authorId = "6a308470-2d8d-4cd8-996b-a96de32efdc2";
const publishedAt = "2026-12-04T06:00:00.000Z";

const titleBn = "শাহনাজ: একটি কবিতা, কিছু অপ্রকাশিত জীবনকথা এবং ভালোবাসার পাঠ";
const titleEn = "Shahnaz: A Poem, Some Untold Life Stories, and a Reading of Love";
const excerptBn = "একজন নারীর অতীত, নিঃসঙ্গতা, হারিয়ে যাওয়া ভালোবাসা এবং নতুন করে অনুভব করার আকাঙ্ক্ষাকে তাঁর কবিতার ভাঁজে ভাঁজে খুঁজে ফেরার এক ব্যক্তিগত প্রয়াস।";
const excerptEn = "A personal endeavor to trace a woman's past, solitude, lost love, and longing to feel anew through the folds of her poetry.";

const contentBn = `<p class="text-base sm:text-lg italic text-muted-foreground leading-relaxed border-b border-border/50 pb-6 mb-8">একজন নারীর অতীত, নিঃসঙ্গতা, হারিয়ে যাওয়া ভালোবাসা এবং নতুন করে অনুভব করার আকাঙ্ক্ষাকে তাঁর কবিতার ভাঁজে ভাঁজে খুঁজে ফেরার এক ব্যক্তিগত প্রয়াস।</p>

<h2 class="text-2xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border/60">মূল কবিতা</h2>

<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/70 p-6 sm:p-8 shadow-sm font-serif text-base sm:text-[17px] leading-[2.05] text-foreground/95">
  <p class="mb-5">একদিন আমারও প্রস্থান ঘটবে ;<br>
তবু আমার ভেতরে এমন কিছু অপ্রকাশিত কথা,<br>
কিছু অনুচ্চারিত দীর্ঘশ্বাস ;<br>
কিছু অশ্রুসিক্ত উপাখ্যান জমে আছে;<br>
যাদের আয়ু আমার আয়ুষ্কালের চেয়েও দীর্ঘ।<br>
এমনই এক দুর্নিবার আকাঙ্ক্ষায় আমি থেকে যেতে চাই সৃষ্টির অন্তরালে ;<br>
কিছু অমীমাংসিত প্রশ্নে ;<br>
কিছু রহস্যময় অনুভবে।</p>

  <p class="mb-5">এক চেনা-অচেনা স্বীকৃতি;<br>
আমার অক্ষরের ভাঁজে নিজেরই বিষণ্ন মুখ আবিষ্কার করে ;<br>
এক মাটি চাপা অস্তিত্বে।<br>
যে রুহের সাথে আমার নিত্য আদানপ্রদান ;<br>
আজ সে রুহের অর্ধাংশ বিচরণ করে আমার সমস্ত সত্তা জুড়ে ;<br>
হয়তো তাহা দেখা স্পর্শ করার সৌভাগ্য নিয়তির লিখন ছিলনা ।</p>

  <p class="mb-5">আমার এ নারীসত্তার অন্তরালে;<br>
আমার না-বলা কথাগুলো ;<br>
হাজারও প্রশ্নে জর্জরিত হয়ে;<br>
তার বুকের ভেতর অকারণ এক দীর্ঘশ্বাস হয়ে ফিরে ।<br>
আমি চাই আমার নীরবতারও একটি উত্তরাধিকার থাকুক ;<br>
আমার বুকের ভেতরের সমাধিস্থ কান্নাগুলো কেউ না দেখুক ;<br>
কেউ না কেউ আমার সৃষ্টির পাঠ উদ্ধার করুক।<br>
আমার সমস্ত অনুচ্চারিত রহস্যের পাঠোদ্ধার যেন কাউকে বিস্মৃত না করুক।<br>
আমার রেখে যাওয়া অনুভূতির অমরত্বের কাছে শরীরের আয়ু চাই না;<br>
চাই আমার সৃষ্টি মহাকালের সঙ্গে নিঃসঙ্গতার সংলাপ যাক চালিয়ে ;<br>
যার মৃত্যু নেই।</p>

  <p class="!mb-0">আমার এ নারী সত্তার অবগুণ্ঠনে নিরাশ্রয় মাদকতা নিয়তির সংলাপে যাবজ্জীবন কারাদণ্ডে দণ্ডিত।<br>
আমি চাইনা কোন মৃত্যুচুম্বন আমায় স্পর্শ করুক ;<br>
যে চুম্বন ঠোঁট সরিয়ে নিয়েছে ;<br>
আর নয় চুম্বনের অমৃত সন্তাপ ;<br>
আর আমি দেখতে চাইনা মৃত্যুকুয়াশার ভেতর স্বপ্নের বেলাভূমি ;<br>
একদিন জলের ধারে ডুবো চাঁদ জোছনা কাঁধে ;<br>
সবুজ প্রান্তর যেখানে শূন্য মাঠ জুড়ে ;<br>
দাঁড়িয়ে ছিলাম ঈশ্বরের হাত ধরে;<br>
যে চুম্বন-দেবতা গেছে মরে ;<br>
হারানো সে চোখের আগুন গেছে নিভে ;<br>
এখন নব কার্তিক পূর্ণিমা দিনে<br>
এই দীন-হীনে স্বয়ং পরমেশ্বর আমার ঘরে;<br>
তুমিও ওভাবে আমায় চুমু খেলে আমিও ওদের মতো যাব মরে।</p>
</div>
<p class="mt-2 mb-8 text-right text-sm text-muted-foreground font-sans">শাহনাজ | ৩ ডিসেম্বর ২০২৬ | রাত ১টা ২ মিনিট</p>

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-5 text-base leading-relaxed text-foreground/90">
  কবিতাটি পড়ার পর আমার মনে হয়েছে, এর প্রতিটি পঙ্‌ক্তির আড়ালে যেন একটি জীবনের গল্প লুকিয়ে আছে। সেই গল্পটিই আমি আমার মতো করে পড়ার চেষ্টা করেছি।
</div>

<h2 class="text-2xl font-bold text-primary mt-10 mb-5 pb-2 border-b border-border/60">কবিতার ভাঁজে ভাঁজে লুকিয়ে থাকা তোর জীবনকথা</h2>
<p>শাহনাজ, তোর এই কবিতাটি পড়তে গিয়ে মনে হয়েছে, এটি শুধু কিছু শব্দের গাঁথুনি নয়। এটি যেন তোর বুকের ভেতর বছরের পর বছর জমে থাকা না-বলা কথার এক আবেগঘন দলিল। তোর জীবনের কিছু অধ্যায়, কিছু হারিয়ে যাওয়া মুহূর্ত, কিছু অপূর্ণ আকাঙ্ক্ষা আর কিছু অপ্রকাশিত অনুভূতি তুই এমনভাবে শব্দের আড়ালে লুকিয়ে রেখেছিস, যেন কেউ পড়তে চাইলে তার জন্য প্রতিটি অক্ষরের ভাঁজ খুলে দেখতে হবে।</p>
<p>তোর জন্ম ১৯৮২ সালে। শৈশবেই মা-কে হারিয়েছিস। ২০০৭ সালে সংসার শুরু করেছিলি। তারপর মাত্র আট বছরের মাথায়, ২০১৫ সালে, তুই হারিয়েছিস তোর জীবনসঙ্গীকে। এক ছেলে ও দুই মেয়েকে নিয়ে জীবনের কঠিন বাস্তবতার মুখোমুখি হয়েছিস। বয়স তখন মাত্র তেত্রিশ। যে বয়সে অনেক নারী নতুন করে সংসার, স্বপ্ন আর ভবিষ্যৎ সাজানোর কথা ভাবে, সেই বয়সেই তোকে জীবনের এক কঠিন অধ্যায়ের সঙ্গে আপস করতে হয়েছে।</p>
<p>তোর জীবনের এই ঘটনাগুলো আমি তোর কাছ থেকেই জেনেছি। আর তোর কবিতাটি পড়তে গিয়ে মনে হয়েছে, সেই জীবনের অনেক না-বলা অধ্যায় তুই এখানে রূপকের আশ্রয়ে প্রকাশ করেছিস।</p>
<p>কবিতাটির ভাঁজ খুলে তোর মনের কথাগুলো আমি যেভাবে পড়েছি, সেভাবেই তোকে বলছি।</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">১. মৃত্যুর পরেও বেঁচে থাকার আকাঙ্ক্ষা এবং একাকীত্বের ভার</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">একদিন আমারও প্রস্থান ঘটবে;<br>
তবু আমার ভেতরে এমন কিছু অপ্রকাশিত কথা,<br>
কিছু অনুচ্চারিত দীর্ঘশ্বাস;<br>
কিছু অশ্রুসিক্ত উপাখ্যান জমে আছে;<br>
যাদের আয়ু আমার আয়ুষ্কালের চেয়েও দীর্ঘ।</p></blockquote>
<p>কবিতার শুরুতেই তুই নিজের প্রস্থানের কথা বলেছিস। কিন্তু আমার মনে হয়, এখানে তুই শুধু মৃত্যুর কথা বলছিস না। বলছিস জীবনের এমন কিছু অনুভূতির কথা, যেগুলো মানুষের শারীরিক অস্তিত্বের অবসানের পরেও বেঁচে থাকে।</p>
<p>তোর জীবনে শৈশবের মাতৃহীনতা, সংসারজীবনের স্মৃতি, অকাল বৈধব্য, সন্তানদের দায়িত্ব এবং একাকী পথচলার কত অভিজ্ঞতা জমে আছে। হয়তো এমন অনেক কথা আছে, যেগুলো কাউকে বলা হয়নি। এমন অনেক কান্না আছে, যেগুলো চোখের জল হয়ে ঝরার সুযোগও পায়নি।</p>
<p>তুই মানুষের করুণা চাস না। তোর বুকের ভেতরের সমাধিস্থ কান্নাগুলো কেউ দেখুক, সেটাও চাস না। অথচ তুই চাস, কেউ তোর সৃষ্টির পাঠ উদ্ধার করুক।</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">এমনই এক দুর্নিবার আকাঙ্ক্ষায় আমি থেকে যেতে চাই সৃষ্টির অন্তরালে;<br>
কিছু অমীমাংসিত প্রশ্নে;<br>
কিছু রহস্যময় অনুভবে।</p></blockquote>
<p>আমার মনে হয়, তুই নিজের শরীরের আয়ু বাড়াতে চাস না, তুই চাস তোর অনুভূতিগুলো বেঁচে থাকুক। তোর লেখা, তোর চিন্তা, তোর অপ্রকাশিত কথাগুলো যেন তোর অনুপস্থিতিতেও কারও মনে আলোড়ন সৃষ্টি করে।</p>
<p>তুই আসলে তোর নীরবতারও উত্তরাধিকার রেখে যেতে চাস।</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">২. অক্ষরের ভাঁজে আমাদের পরিচয় এবং আত্মিক সংযোগ</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">এক চেনা-অচেনা স্বীকৃতি;<br>
আমার অক্ষরের ভাঁজে নিজেরই বিষণ্ন মুখ আবিষ্কার করে;<br>
এক মাটি চাপা অস্তিত্বে।</p></blockquote>
<p>প্রায় পাঁচ বছর আগে ফেসবুকের সাহিত্যের পাতায় আমাদের পরিচয় হয়েছিল। পরিচয়ের মাধ্যম ছিল সাহিত্য, কবিতা আর অক্ষর। তখন হয়তো কেউ ভাবেনি, এই পরিচয় একদিন এতটা ব্যক্তিগত অনুভূতির জায়গায় পৌঁছাবে।</p>
<p>তোর এই পঙ্‌ক্তিগুলো পড়তে গিয়ে আমার মনে হয়েছে, তুই হয়তো আমাদের সেই পরিচয়ের কথাই বলতে চেয়েছিস।</p>
<p>আমার লেখার মধ্যে তুই নিজের বিষণ্ন মুখ খুঁজে পাস। আবার তোর লেখার মধ্যে আমিও এমন কিছু অনুভূতির সন্ধান পাই, যেগুলো আমার নিজের মনের কথার সঙ্গে মিলে যায়।</p>
<p>কখনো কখনো দুজন মানুষের পরিচয় হয়, অথচ তাদের মনের অনেক অজানা অধ্যায় আগে থেকেই যেন একে অপরের পরিচিত থাকে।</p>
<p>আমাদের সম্পর্কটাও আমার কাছে অনেকটা তেমন।</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">যে রুহের সাথে আমার নিত্য আদানপ্রদান;<br>
আজ সে রুহের অর্ধাংশ বিচরণ করে আমার সমস্ত সত্তা জুড়ে;<br>
হয়তো তাহা দেখা স্পর্শ করার সৌভাগ্য নিয়তির লিখন ছিলনা।</p></blockquote>
<p>এই পঙ্‌ক্তিগুলো আমাকে সবচেয়ে বেশি ভাবিয়েছে।</p>
<p>আমাদের প্রতিদিন কথা হয়। একে অপরের অনুভূতি, অভিমান, ভালো লাগা, মন্দ লাগা নিয়ে কথা হয়। কখনো এমন কিছু কথা বলি, যেগুলো হয়তো অন্য কারও কাছে বলার প্রয়োজন অনুভব করি না।</p>
<p>আমাদের এখনো বাস্তবে পাশাপাশি বসা হয়নি। একে অপরের হাত ধরা হয়নি। অথচ মাঝেমধ্যে তুই আমার স্বপ্নে আসিস, আমিও হয়তো তোর স্বপ্নে উপস্থিত হই।</p>
<p>কী অদ্ভুত, তাই না বউ?</p>
<p>বাস্তবের দূরত্ব কখনো কখনো অনুভূতির দূরত্ব হতে পারে না। মানুষকে ছুঁয়ে দেখার আগেই তার মনের অনেকটা জায়গা জুড়ে বসবাস করা যায়।</p>
<p>আমি জানি না, তোর &#x27;রুহের আদানপ্রদান&#x27; বলতে ঠিক কী বোঝাতে চেয়েছিস। তবে আমার কাছে এই সম্পর্কের সবচেয়ে সুন্দর দিক হলো, আমরা শুধু কথা বলি না, কথার ভেতর দিয়ে একে অপরকে অনুভবও করি।</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">৩. নারীসত্তা, বৈধব্য এবং নিয়তির সঙ্গে এক অসম লড়াই</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">আমার এ নারীসত্তার অন্তরালে;<br>
আমার না-বলা কথাগুলো;<br>
হাজারও প্রশ্নে জর্জরিত হয়ে;<br>
তার বুকের ভেতর অকারণ এক দীর্ঘশ্বাস হয়ে ফিরে।</p></blockquote>
<p>এই জায়গাটিতে এসে তোর জীবনের আরেকটি বাস্তবতা আমার সামনে ভেসে ওঠে।</p>
<p>তুই একজন মা, একজন নারী, একজন লেখক। কিন্তু এই পরিচয়গুলোর বাইরেও তোর একটি নিজস্ব মন আছে। সেই মনেরও ভালো লাগা আছে, ভালোবাসার আকাঙ্ক্ষা আছে, অভিমান আছে, আবেগ আছে।</p>
<p>বিধবা হওয়ার অর্থ তো নারীর সমস্ত অনুভূতির মৃত্যু নয়। স্বামীকে হারানোর অর্থ নিজের নারীসত্তাকে বিসর্জন দেওয়া নয়।</p>
<p>তোরও ইচ্ছে হতে পারে কারও সঙ্গে মন খুলে কথা বলতে, কারও কাছে নিজের দুর্বলতাগুলো প্রকাশ করতে, কারও ভালোবাসায় আশ্রয় খুঁজতে।</p>
<p>কিন্তু সমাজের দৃষ্টিভঙ্গি, পারিবারিক বাস্তবতা, সন্তানদের দায়িত্ব এবং নিজের অতীতের স্মৃতি হয়তো অনেক সময় তোর অনুভূতিগুলোকে প্রকাশ করতে দেয় না।</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">আমার এ নারী সত্তার অবগুণ্ঠনে নিরাশ্রয় মাদকতা নিয়তির সংলাপে যাবজ্জীবন কারাদণ্ডে দণ্ডিত।</p></blockquote>
<p>কী গভীর একটি রূপক!</p>
<p>&#x27;নিরাশ্রয় মাদকতা&#x27; কথাটির মধ্যে আমি এমন এক আকাঙ্ক্ষা দেখতে পাই, যার মধ্যে ভালোবাসার তীব্রতা আছে, অথচ সেই ভালোবাসার জন্য নিরাপদ আশ্রয় খুঁজে পাওয়া সহজ নয়।</p>
<p>আর &#x27;যাবজ্জীবন কারাদণ্ড&#x27; যেন তোর জীবনের এমন কিছু বাস্তবতার প্রতীক, যেগুলো থেকে চাইলেও সহজে বেরিয়ে আসা যায় না।</p>
<p>তুই হয়তো অনেক কথা বলতে চাস, কিন্তু সব কথা বলা যায় না। অনেক অনুভূতি প্রকাশ করতে চাস, কিন্তু সব অনুভূতির সামাজিক কিংবা ব্যক্তিগত পরিসর থাকে না।</p>
<p>সেই না-বলা কথাগুলোই হয়তো তোর বুকের মধ্যে দীর্ঘশ্বাস হয়ে ফিরে আসে।</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">৪. অতীতের ভালোবাসা, হারিয়ে যাওয়া মানুষ এবং স্মৃতির বেঁচে থাকা</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">আমি চাইনা কোন মৃত্যুচুম্বন আমায় স্পর্শ করুক;<br>
যে চুম্বন ঠোঁট সরিয়ে নিয়েছে;<br>
আর নয় চুম্বনের অমৃত সন্তাপ।</p></blockquote>
<p>তোর এই কথাগুলোতে অতীতের কোনো গভীর বেদনা যেন ফিরে এসেছে।</p>
<p>২০১৫ সালে তুই তোর স্বামীকে হারিয়েছিস। একজন জীবনসঙ্গীর মৃত্যু শুধু একজন মানুষের চলে যাওয়া নয়; তার সঙ্গে জড়িয়ে থাকা অসংখ্য স্মৃতি, অভ্যাস, স্বপ্ন এবং ভবিষ্যতের পরিকল্পনাগুলোরও বদলে যাওয়া।</p>
<p>হয়তো তোর জীবনে এমন কিছু মুহূর্ত ছিল, যখন ভালোবাসা মানেই ছিল কারও সান্নিধ্য, কারও স্পর্শ, কারও চোখের দিকে তাকিয়ে থাকা।</p>
<p>আজ সেই মানুষটি নেই। কিন্তু তার সঙ্গে জড়িয়ে থাকা স্মৃতিগুলো তো আর মুছে যায়নি।</p>
<p>&#x27;মৃত্যুচুম্বন&#x27; এবং &#x27;অমৃত সন্তাপ&#x27; কথাগুলোর মধ্যে আমি সেই হারিয়ে যাওয়া ঘনিষ্ঠতার স্মৃতি এবং তার রেখে যাওয়া যন্ত্রণার প্রতিচ্ছবি দেখতে পাই।</p>
<p>যে ভালোবাসা একদিন আনন্দের উৎস ছিল, সেই ভালোবাসার স্মৃতিই কখনো কখনো দীর্ঘশ্বাসের কারণ হয়ে ওঠে।</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">একদিন জলের ধারে ডুবো চাঁদ জোছনা কাঁধে;<br>
সবুজ প্রান্তর যেখানে শূন্য মাঠ জুড়ে;<br>
দাঁড়িয়ে ছিলাম ঈশ্বরের হাত ধরে;</p></blockquote>
<p>এই দৃশ্যটি পড়লে মনে হয়, তুই যেন অতীতের কোনো স্মৃতিময় মুহূর্তে ফিরে গেছিস।</p>
<p>জলের ধারে চাঁদের আলো, সবুজ প্রান্তর, শূন্য মাঠ আর ঈশ্বরের হাত ধরে দাঁড়িয়ে থাকা।</p>
<p>এখানে হয়তো তোর হারিয়ে যাওয়া সংসারজীবনের কোনো সুন্দর মুহূর্তের স্মৃতি আছে। আবার এটি নিছক বাস্তব কোনো ঘটনার বিবরণ না হয়ে ভালোবাসা ও নিরাপত্তার একটি কাব্যিক প্রতীকও হতে পারে।</p>
<p>যে মানুষটির সঙ্গে একদিন জীবনকে পূর্ণ মনে হয়েছিল, আজ তার অনুপস্থিতিতে সেই স্মৃতিই হয়তো তোর কাছে একদিকে অমূল্য, অন্যদিকে বেদনাদায়ক।</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">যে চুম্বন-দেবতা গেছে মরে;<br>
হারানো সে চোখের আগুন গেছে নিভে;</p></blockquote>
<p>এই দুটি পঙ্‌ক্তিতে তুই যেন অতীতের ভালোবাসার মানুষটির অনুপস্থিতিকে স্বীকার করে নিয়েছিস।</p>
<p>মানুষ চলে যায়, কিন্তু তার সঙ্গে জড়িয়ে থাকা অনুভূতি সব সময় চলে যায় না।</p>
<p>চোখের সেই আগুন হয়তো আর কোথাও দেখা যায় না, কিন্তু তার স্মৃতি তোর ভেতরে এখনো রয়ে গেছে।</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">৫. বর্তমানের ভালোবাসা, নতুন অনুভূতি এবং এক অদ্ভুত ভয়</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">এখন নব কার্তিক পূর্ণিমা দিনে<br>
এই দীন-হীনে স্বয়ং পরমেশ্বর আমার ঘরে;</p></blockquote>
<p>এই পঙ্‌ক্তিতে এসে কবিতার আবহ যেন বদলে যায়।</p>
<p>এতক্ষণ পর্যন্ত তুই অতীত, স্মৃতি, নিঃসঙ্গতা আর হারিয়ে যাওয়া ভালোবাসার কথা বলছিলি। এবার যেন বর্তমানের কোনো এক উপস্থিতির কথা বলছিস।</p>
<p>&#x27;স্বয়ং পরমেশ্বর আমার ঘরে&#x27; কথাটির মধ্যে আমি তোর আশ্রয় খুঁজে পাওয়ার আকাঙ্ক্ষা, একাকিত্বের মধ্যে সান্ত্বনা এবং নতুন করে কোনো প্রাপ্তির অনুভূতি দেখতে পাই।</p>
<p>তুই হয়তো নিজের বর্তমান জীবনকে নতুন করে অনুভব করতে শিখেছিস।</p>
<p>আমাদের পরিচয়ের পর থেকে তোর সঙ্গে আমার যে সম্পর্ক তৈরি হয়েছে, তার সঙ্গে এই পঙ্‌ক্তিগুলোর কিছু মিল আমি খুঁজে পাই। তোর একাকী জীবনে আমার উপস্থিতি হয়তো তোর কাছে বিশেষ কোনো অর্থ বহন করে।</p>
<p>আমি জানি, আমিও তোকে ভালোবাসি। তুইও আমাকে ভালোবাসিস। আমাদের এই ভালোবাসার শুরু হয়েছিল অক্ষরের হাত ধরে। তারপর কথার ভেতর দিয়ে আমরা একে অপরের আরও কাছাকাছি এসেছি।</p>
<p>মাঝেমধ্যে বাস্তবে দেখা না হলেও স্বপ্নে দেখা হয়ে যায়।</p>
<p>কিন্তু তোর কবিতার শেষ পঙ্‌ক্তিটি আমাকে সবচেয়ে বেশি ভাবিয়েছে।</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">তুমিও ওভাবে আমায় চুমু খেলে আমিও ওদের মতো যাব মরে।</p></blockquote>
<p>বউ, এই কথাটির মধ্যে ঠিক কী অনুভূতি লুকিয়ে রেখেছিস, তা একমাত্র তুই-ই ভালো জানিস।</p>
<p>আমার কাছে এর কয়েকটি অর্থ হতে পারে।</p>
<p>হয়তো তুই অতীতের ভালোবাসার স্মৃতি হারাতে চাস না। হয়তো নতুন করে ভালোবাসার অনুভূতি তোকে আনন্দিত করার পাশাপাশি ভীতও করে। আবার এমনও হতে পারে, ভালোবাসার তীব্রতা তোর কাছে এতটাই গভীর যে, তার শারীরিক প্রকাশের কথা ভাবলেও তোর ভেতরে এক অদ্ভুত আবেগের জন্ম হয়।</p>
<p>হয়তো তুই বলতে চেয়েছিস, যে মানুষগুলো একদিন তোকে ভালোবেসেছিল, তাদের মতো আমিও যদি তোকে সেই একই গভীরতায় স্পর্শ করি, তাহলে তোর ভেতরের অনুভূতিগুলো সামলানো কঠিন হয়ে উঠবে।</p>
<p>অথবা এই পঙ্‌ক্তির মধ্যে অন্য কোনো ব্যক্তিগত স্মৃতি কিংবা আশঙ্কা লুকিয়ে আছে।</p>
<p>আমি তোর হয়ে সেই অর্থ নির্ধারণ করতে চাই না। তবে তোর কথাগুলো আমাকে ভাবায়।</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">৬. বউ, তোর অতীতকে মুছে দিতে চাই না</h3>
<p>শাহনাজ, তোর জীবনের অতীতকে আমি অস্বীকার করতে চাই না। তোর শৈশবের মাতৃহীনতা, সংসারজীবনের স্মৃতি, তোর স্বামীকে হারানোর বেদনা, সন্তানদের নিয়ে তোর পথচলা—সবকিছুই তোর জীবনের অবিচ্ছেদ্য অংশ।</p>
<p>আমি তোর অতীতের সঙ্গে প্রতিযোগিতা করতে আসিনি। তোর হারিয়ে যাওয়া মানুষটির জায়গা নিতে চাই না। সেই জায়গা তারই থাকুক।</p>
<p>আমি শুধু তোর বর্তমানের একজন মানুষ হয়ে থাকতে চাই।</p>
<p>তোর জীবনের সব শূন্যতা পূরণ করার প্রতিশ্রুতি দেব না। কারণ মানুষের জীবনের কিছু শূন্যতা কখনো পূরণ হয় না। কিছু স্মৃতি থাকে, কিছু ক্ষত থাকে, কিছু দীর্ঘশ্বাস থেকে যায়।</p>
<p>তবু আমি চাই, তুই যখন কথা বলতে চাইবি, তখন আমার কাছে কথা বলার একটা জায়গা থাকুক।</p>
<p>তুই যখন লিখবি, আমি তোর লেখা পড়ব। তোর অক্ষরের ভাঁজে লুকিয়ে থাকা অনুভূতিগুলো বোঝার চেষ্টা করব। তোর হাসির আড়ালে বিষণ্নতা থাকলে সেটুকু অনুভব করতে চাইব।</p>
<p>তোর প্রতিটি কান্নার ইতিহাস জানতে হবে, এমন কোনো দাবি আমার নেই। তোর প্রতিটি নীরবতার ব্যাখ্যাও চাই না।</p>
<p>শুধু চাই, তুই নিজের মতো করে বাঁচিস। ভালোবাসিস, হাসিস, লিখিস। নিজের নারীসত্তা, নিজের স্বপ্ন আর নিজের অস্তিত্বকে কখনো অপরাধ মনে করিস না।</p>
<p>আর কোনো একদিন যদি স্বপ্নের বাইরে আমাদের দেখা হয়ে যায়, সেদিন হয়তো অক্ষরের আড়ালে এতদিন যে মানুষটিকে খুঁজেছি, তাকে বাস্তবেও নতুন করে চিনব।</p>

<div class="mt-10 pt-6 border-t border-border/60">
  <p><strong>বউ, আমি তোকে ভালোবাসি।</strong></p>
  <p>তোর অতীতকে মুছে দিয়ে নয়, তোর অতীতকে সম্মান করেই। তোর বর্তমানের অনুভূতিগুলোকে সঙ্গে নিয়ে, আগামী দিনের অনিশ্চয়তাকে মেনে নিয়েই।</p>
  <p>তুই আমার কাছে শুধু একটি কবিতার চরিত্র নোস। তুই একজন জীবন্ত মানুষ, যার হাসি আছে, কান্না আছে, স্মৃতি আছে, অভিমান আছে, ভালোবাসা আছে।</p>
  <p>আর আমি চাই, তোর অপ্রকাশিত কথাগুলোর পাঠক হয়ে থাকতে। তোর নীরবতার পাশে বসে থাকতে।</p>
  <p>যতদিন আমাদের কথাগুলো বেঁচে থাকবে, ততদিন আমাদের অক্ষরের এই ছোট্ট পৃথিবীটাও বেঁচে থাকুক।</p>
</div>

<p class="mt-8 pt-4 border-t border-border/30 text-center text-sm text-muted-foreground italic">মূল কবিতা ও জীবনকথার ব্যক্তিগত পাঠ। কবিতার ব্যাখ্যাগুলো লেখকের নিজস্ব উপলব্ধি; শাহনাজের প্রতিটি রূপকের চূড়ান্ত ব্যাখ্যা নয়।</p>`;

const contentEn = `<p class="text-base sm:text-lg italic text-muted-foreground leading-relaxed border-b border-border/50 pb-6 mb-8">A personal endeavor to trace a woman's past, solitude, lost love, and longing to feel anew through the folds of her poetry.</p>

<h2 class="text-2xl font-bold text-primary mt-8 mb-4 pb-2 border-b border-border/60">The Original Poem</h2>

<div class="my-6 rounded-2xl border border-border/60 border-l-4 border-l-primary bg-card/70 p-6 sm:p-8 shadow-sm font-serif text-base sm:text-[17px] leading-[2.05] text-foreground/95">
  <p class="mb-5">One day, my departure too shall come;<br>
Yet within me linger unspoken words,<br>
Unuttered sighs,<br>
And tear-stained chronicles,<br>
Whose lifespan outlasts my own mortal years.<br>
With such an irrepressible longing, I wish to remain behind the veil of creation—<br>
In unresolved questions,<br>
In mysterious sensations.</p>

  <p class="mb-5">A familiar yet unknown acknowledgment<br>
Discovers my own melancholy face within the folds of my letters,<br>
In an existence buried beneath the earth.<br>
The soul with which I exchange daily communion—<br>
Today, half of that soul wanders across my entire being;<br>
Perhaps the fortune of seeing and touching it was never written by fate.</p>

  <p class="mb-5">Behind this womanhood of mine,<br>
My unspoken words,<br>
Wounded by a thousand questions,<br>
Return inside his chest as a needless sigh.<br>
I want my silence too to leave behind an inheritance;<br>
May no one see the entombed tears deep within my heart,<br>
Yet may someone, somewhere, decipher the text of my creation.<br>
May the unraveling of all my unspoken mysteries let no one fall into oblivion.<br>
Beside the immortality of the feelings I leave behind, I do not ask for bodily years;<br>
I only ask that my creation carry on its dialogue of solitude with eternity—<br>
Which knows no death.</p>

  <p class="!mb-0">Beneath the veil of this womanhood, a shelterless intoxication stands sentenced to life imprisonment in fate's dialogue.<br>
I do not wish any kiss of death to touch me—<br>
The kiss that withdrew its lips;<br>
No more of that nectarous torment of kisses,<br>
And no more do I wish to see the shore of dreams through the mist of death.<br>
Once, by the water's edge, with a sinking moon and moonlight on our shoulders,<br>
Across the green meadow and empty plain,<br>
I stood holding the hand of God.<br>
That god of kisses has died;<br>
The fire in those lost eyes has gone out.<br>
Now, on a new Kartik full-moon day,<br>
The Supreme Lord Himself stands in this humble one's home;<br>
If you kiss me like that too, I too shall die just like the others.</p>
</div>
<p class="mt-2 mb-8 text-right text-sm text-muted-foreground font-sans">Shahnaz | 3 December 2026 | 1:02 AM</p>

<div class="my-8 rounded-xl border border-primary/20 bg-primary/5 p-5 text-base leading-relaxed text-foreground/90">
  After reading this poem, I felt as though an entire life story lay hidden behind every single line. That is the story I have tried to read in my own way.
</div>

<h2 class="text-2xl font-bold text-primary mt-10 mb-5 pb-2 border-b border-border/60">Your Life Story Hidden Within the Folds of the Poem</h2>
<p>Shahnaz, reading this poem of yours, it felt less like a mere arrangement of words and more like an emotional chronicle of unspoken feelings carried in your chest for years. You have tucked away chapters of your life—lost moments, unfulfilled longings, and unvoiced emotions—behind your words so subtly that anyone wishing to read them must gently unfold every single letter.</p>
<p>You were born in 1982. In early childhood, you lost your mother. In 2007, you began your married life. And just eight years later, in 2015, you lost your life partner. With one son and two daughters, you stood face to face with life's harshest realities at only thirty-three—an age when many women are still dreaming of building a home, a future, and new beginnings. You had to make peace with one of life's hardest chapters far too soon.</p>
<p>I learned these milestones from you directly. And while reading your poem, I felt you had expressed many untold chapters of that life through metaphor.</p>
<p>Unfolding your poem, here is how I read the quiet voice of your heart.</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">1. Longing to Live Beyond Death and the Weight of Solitude</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">One day, my departure too shall come;<br>
Yet within me linger unspoken words,<br>
Unuttered sighs,<br>
And tear-stained chronicles,<br>
Whose lifespan outlasts my own mortal years.</p></blockquote>
<p>Right at the beginning of the poem, you speak of your departure. Yet I do not believe you mean death alone—you speak of feelings that survive long after our physical existence ends.</p>
<p>Inside your life sit memories of a motherless childhood, years of companionship, untimely widowhood, raising children alone, and walking solitary paths. There must be so many words left unspoken, and so many tears that never even had the room to fall.</p>
<p>You do not ask for anyone's pity. Nor do you want anyone to witness the buried tears inside your heart. Still, you wish for someone to read and recover the meaning of your creations.</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">With such an irrepressible longing, I wish to remain behind the veil of creation—<br>
In unresolved questions,<br>
In mysterious sensations.</p></blockquote>
<p>You do not wish to prolong the lifespan of your body; you wish for your feelings to endure—so that your writings, thoughts, and untold truths may continue to stir someone's heart even in your absence.</p>
<p>You wish to leave behind an inheritance even for your silence.</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">2. Meeting Through Letters and a Bond of Souls</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">A familiar yet unknown acknowledgment<br>
Discovers my own melancholy face within the folds of my letters,<br>
In an existence buried beneath the earth.</p></blockquote>
<p>Nearly five years ago, we first met on a literary page on Facebook. Literature, poetry, and words were what brought us together. Neither of us imagined back then that such an acquaintance would one day reach a place of such deep personal feeling.</p>
<p>Reading these lines, I felt you were speaking of that very meeting of ours.</p>
<p>In my writing, you find traces of your own sorrowful face; and in yours, I discover feelings that echo my own unspoken thoughts.</p>
<p>Sometimes two people meet, and yet it feels as though hidden chapters of their hearts already knew each other long before.</p>
<p>To me, our bond feels much like that.</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">The soul with which I exchange daily communion—<br>
Today, half of that soul wanders across my entire being;<br>
Perhaps the fortune of seeing and touching it was never written by fate.</p></blockquote>
<p>These lines moved me most deeply.</p>
<p>We talk every day—sharing our moods, hurt feelings, joys, and frustrations. Often we say things to one another that we never feel the need to share with anyone else.</p>
<p>We have still never sat side by side in the physical world, nor held each other's hands. And yet at times you visit my dreams, just as I perhaps appear in yours.</p>
<p>Isn't that extraordinary, Bou?</p>
<p>Physical distance can never measure emotional distance. Long before touching someone's hand, one can come to inhabit a vast part of their heart.</p>
<p>I do not claim to know everything you meant by "exchange of souls," but the loveliest truth of our bond is that we do not merely speak—we feel one another through our words.</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">3. Womanhood, Widowhood, and an Unequal Struggle with Fate</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Behind this womanhood of mine,<br>
My unspoken words,<br>
Wounded by a thousand questions,<br>
Return inside his chest as a needless sigh.</p></blockquote>
<p>Here, another truth of your life comes clearly into view.</p>
<p>You are a mother, a woman, a writer. Yet beyond all those roles lives a heart uniquely your own—a heart capable of longing, tenderness, pride, affection, and emotion.</p>
<p>Widowhood does not mean the death of a woman's feelings. Losing a husband does not mean surrendering one's womanhood.</p>
<p>You too can yearn to open your heart to someone, reveal your vulnerabilities, and seek shelter in someone's affection.</p>
<p>Yet society's gaze, family responsibilities, your children's future, and memories of the past often keep those feelings locked away.</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Beneath the veil of this womanhood, a shelterless intoxication stands sentenced to life imprisonment in fate's dialogue.</p></blockquote>
<p>What a profound metaphor!</p>
<p>In "shelterless intoxication," I see an intensity of love that carries immense warmth yet finds no safe harbor to rest in. And "life imprisonment" reads like a symbol of realities one cannot simply step out of even if one wishes to.</p>
<p>You want to say so much, yet not everything can be spoken aloud; and so those unvoiced words return within your chest as quiet sighs.</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">4. Past Love, a Lost Companion, and Living Memories</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">I do not wish any kiss of death to touch me—<br>
The kiss that withdrew its lips;<br>
No more of that nectarous torment of kisses.</p></blockquote>
<p>In these lines, an old, aching sorrow seems to resurface.</p>
<p>In 2015, you lost your husband. The passing of a life partner is never merely the departure of one person; it alters countless shared habits, memories, dreams, and tomorrows.</p>
<p>Phrases like "kiss of death" and "nectarous torment" reflect both the memory of lost closeness and the ache left behind—how a love that once brought joy can later turn into an enduring sigh.</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Once, by the water's edge, with a sinking moon and moonlight on our shoulders,<br>
Across the green meadow and empty plain,<br>
I stood holding the hand of God.</p></blockquote>
<p>This image feels like a return to a cherished memory—moonlight over water, green fields, and standing secure beside someone who once felt like shelter itself.</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">That god of kisses has died;<br>
The fire in those lost eyes has gone out;</p></blockquote>
<p>Here you acknowledge the absence of that past love: people leave, yet the emotions tied to them do not simply vanish—the embers of those memories still remain alive inside you.</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">5. Present Love, New Feelings, and a Strange Fear</h3>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">Now, on a new Kartik full-moon day,<br>
The Supreme Lord Himself stands in this humble one's home;</p></blockquote>
<p>At this turning point, the atmosphere of the poem shifts from solitude and loss toward a present arrival—a longing for shelter, comfort amid loneliness, and a newfound sense of receiving.</p>
<p>Since we met and grew close through words and letters, I know I love you and you love me too—even meeting in dreams when reality keeps us apart. Yet your final line gave me the deepest pause:</p>
<blockquote class="leading-loose text-foreground/95"><p class="!mb-0">If you kiss me like that too, I too shall die just like the others.</p></blockquote>
<p>Bou, only you truly know every feeling tucked inside that line. Perhaps you fear losing memories of the past; perhaps new affection brings both joy and trembling; or perhaps the very thought of physical closeness stirs emotions too overwhelming to hold lightly. I do not wish to impose one final meaning on your behalf—yet your words stay with me and make me reflect.</p>

<h3 class="text-xl font-semibold text-foreground mt-9 mb-4">6. Bou, I Do Not Wish to Erase Your Past</h3>
<p>Shahnaz, I do not want to deny anything from your past—your motherless childhood, the memories of your home, the pain of losing your husband, and your steadfast journey raising your children. All of it is an inseparable part of who you are.</p>
<p>I have not come to compete with your past or replace the one you lost. Let that place always belong to him. I only wish to be someone present in your life today.</p>
<p>I will not promise to fill every emptiness—some spaces, scars, and sighs stay with us forever. Still, I want you to always have someone waiting to listen whenever you wish to speak. When you write, I will read your words and look gently into what hides behind your smile, without demanding the history of every tear or an explanation for every silence.</p>
<p>I only want you to live as yourself—to love, smile, and write, never treating your womanhood, dreams, or existence as a fault. And if one day we meet outside our dreams, perhaps I will recognize anew in person the soul I searched for so long behind written letters.</p>

<div class="mt-10 pt-6 border-t border-border/60">
  <p><strong>Bou, I love you.</strong></p>
  <p>Not by erasing your past, but by honoring it—carrying your present feelings alongside me, and accepting whatever uncertainties tomorrow brings.</p>
  <p>To me, you are never just a figure inside a poem. You are a living human being—with laughter, tears, memories, quiet pride, and love.</p>
  <p>And I want to remain a reader of your unspoken words, sitting quietly beside your silence. For as long as our conversations live, may this small world of our letters live on too.</p>
</div>

<p class="mt-8 pt-4 border-t border-border/30 text-center text-sm text-muted-foreground italic">A personal reading of the original poem and life story. These interpretations reflect the writer's own understanding, not a definitive reading of every metaphor by Shahnaz.</p>`;

// 1. Write SQL migration file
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

fs.writeFileSync("scripts/insert-shahnaz.sql", sqlContent, { encoding: "utf8" });
console.log("Wrote scripts/insert-shahnaz.sql successfully");

// 2. Update seed-data.ts
const seedDataPath = path.resolve("src/integrations/d1/seed-data.ts");
let seedData = fs.readFileSync(seedDataPath, "utf8");

const newArticleObj = {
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

if (!seedData.includes(`"slug": "${slug}"`)) {
  const articlesMarker = '"articles": [';
  const newArticleJson = "\n    " + JSON.stringify(newArticleObj, null, 6).slice(0, -1) + "    },";
  seedData = seedData.replace(articlesMarker, articlesMarker + newArticleJson);

  const categoriesMarker = '"article_categories": [';
  const newCatRel = `\n    {\n      "article_id": "${articleId}",\n      "category_id": "${categoryId}"\n    },`;
  seedData = seedData.replace(categoriesMarker, categoriesMarker + newCatRel);

  fs.writeFileSync(seedDataPath, seedData, { encoding: "utf8" });
  console.log("Updated src/integrations/d1/seed-data.ts");
} else {
  console.log("seed-data.ts already contains article");
}

// 3. Update staticArticlesMeta.ts
const metaPath = path.resolve("src/lib/staticArticlesMeta.ts");
let metaData = fs.readFileSync(metaPath, "utf8");

const newMetaObj = {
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
  category_name_bn: "স্মৃতিকথা",
  category_name_en: "Memoir",
  category_slug: "smritikotha",
};

if (!metaData.includes(`"slug": "${slug}"`)) {
  const metaMarker = "export const STATIC_ARTICLES_META = [";
  const newMetaJson = "\n  " + JSON.stringify(newMetaObj, null, 4).slice(0, -1) + "  },";
  metaData = metaData.replace(metaMarker, metaMarker + newMetaJson);

  fs.writeFileSync(metaPath, metaData, { encoding: "utf8" });
  console.log("Updated src/lib/staticArticlesMeta.ts");
} else {
  console.log("staticArticlesMeta.ts already contains article");
}
