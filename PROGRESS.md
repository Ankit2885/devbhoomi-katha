# PROGRESS.md — change log

Newest first. Add an entry for every significant change (see `CLAUDE.md`).

## 2026-12-14 — Indexing check + Uttarkashi Magh Mela post
- **Checked:** Google `site:katha.creatorkitly.com` → 0 results; Bing → none; creatorkitly.com itself has only 4 pages in Google. Live site technically fine (robots allow, `index, follow`, canonical OK, sitemap 200). Chrome extension was disconnected, so Search Console numbers could not be read.
- **Added:** उत्तरकाशी माघ मेला 2027 (बाड़ाहाट कू थौलू) — Hindi + Hinglish, FAQ, CC BY-SA Commons photo of Kandar Devta temple, art from `make-art8.js`. Source: Himantar report of the 2026 opening (14 Jan 2026). Cross-linked from the Gindi, Manali and Ghughutiya posts. Sitemap 38 → 39.

## 2026-12-13 — 3 Makar Sankranti / winter-festival posts + Ghughutiya 2027 update
- **Why:** Google Trends (India, 5 years) shows "ghughutiya" / "uttarayani" spiking every mid-January and "pandav nritya" rising in December; posts go up a month early so Google can index them before the peak.
- **Added (Hindi + Hinglish, FAQ, keywords, sources):** पांडव नृत्य / पांडव लीला (गढ़वाल, पर्व-परंपरा; CC0 Commons photo "Kulsari.jpg"); गिंदी (गेंद) मेला 2027, पौड़ी गढ़वाल (Makar Sankranti 15 Jan 2027, per Drik Panchang); मनाली के 9 गाँव 42 दिन मौन — देव आदेश (हिमाचल, ऐसा क्यों?; CC BY-SA photo "Jungle deity in Manali valley.jpg", marked symbolic). Covers + inline art from `make-art7.js` (`design/covers`, `design/images`).
- **Updated:** `ghughutiya-aur-kauva` — 2027 date box, "घुघुतिया 2027 कब है?" section, FAQ, keywords, `updated: 2026-12-13`, links to the two new Makar Sankranti posts. Sitemap 35 → 38 URLs.
- **Hedged:** Dadamandi mela start year (~1877, no firm source); exact dates of the Manali silence are set each year by the deity's kardar.

## 2026-12-13 — Site quality fixes for indexing
- **Found:** `app/layout.js` had a global `alternates.canonical: "/"`, so every page without its own canonical (all `/shreni/*` category pages and `/kathayen`) told Google it was a copy of the homepage. Search Console (13 Dec): still 0 impressions; Vercel Analytics (30 days): 37 visitors / 82 page views, all direct (WhatsApp), 65% Android — the two Kulbir Singh Rawat posts got 24 of the visitors.
- **Changed:** removed the global canonical; own canonical on home, `/kathayen` (+ better title/description) and `/shreni/*` (+ keyword titles); categories with < 3 posts (लोक कथाएँ, धाम समाचार) are `noindex, follow` and out of the sitemap; Hinglish post pages are `noindex, follow` and out of the sitemap (transliterated copies). Sitemap: 60 → 35 URLs, all indexable.

## 2026-12-11 — Real temple photos (Wikimedia Commons, free licenses)
- **Added:** one real, credited photo in 18 posts (both Hindi and Hinglish): Kedarnath, Tungnath, Surkanda, Hidimba, Bijli Mahadev, Naina Devi (1934 photo), Bajreshwari, Kalimath, Dhari Devi, Bhimakali, Omkareshwar Ukhimath (Kedarnath news + winter Chardham), Badrinath, Roopkund, Nanda Raj Jat 2026 (Bedni Bugyal), Chitai Golu Devta, Jageshwar, Jatoli. Licenses: CC0 / Public domain / CC BY 2.0-4.0 / CC BY-SA 3.0-4.0, each with author + license link in the caption. Hotlinked from upload.wikimedia.org (our cloud/device can't download from Wikimedia; GitHub's page blocks cross-site fetch). CSS `.prose figure.photo`.
- **Not found on Commons:** Daat Kali (only a photo of a public figure — skipped), Kamleshwar Mahadev Srinagar. No video B-roll added (Commons videos are large WebM files).

## 2026-12-10 — Owner post: देवभूमि का बिगड़ा संतुलन
- **Added:** कुलबीर सिंह रावत का लेख *देवभूमि का बिगड़ा संतुलन: परंपराओं की अनदेखी और देवी न्याय — एक चेतावनी* (as written; only typo fixes, headings, bold, byline, "निजी विचार" line) + Hinglish version, cover + inline graphic; now the featured post (old one set `featured: false`).
- **Owner decision:** no links between creatorkitly.com and katha; katha stays on katha.creatorkitly.com (no own domain).

## 2026-12-09 — Still not indexed by Google → IndexNow for Bing/DuckDuckGo
- **Found:** Google re-crawled the fixed pages on 29 Nov but kept them "Crawled – currently not indexed"; the validation started 29 Nov **failed on 1 Dec** (75 URLs across creatorkitly.com + katha). Sitemap, canonical, robots and rendering are all fine, so this is Google's quality/trust call on a new subdomain with no outside links (URL Inspection: "Referring page: none detected").
- **Changed:** IndexNow — key file `public/2cf13ce068863fc69ff65893769acfe6.txt`, `lib/indexnow.js`, route `/api/indexnow?k=<key>` that posts all sitemap URLs to api.indexnow.org (Bing, DuckDuckGo, Yahoo, Yandex, Seznam, Naver).
- **Needs owner:** links from creatorkitly.com and YouTube/Facebook; Bing Webmaster Tools import from Search Console (Microsoft sign-in).

## 2026-11-29 — Indexing fix: one language per page + 5 trending posts
- **Found (Search Console):** every katha page was "Crawled – currently not indexed" (fetch OK, indexing allowed, canonical OK, sitemap read 27 Nov with 31 URLs). Cause we could fix: each page's HTML carried the full Hindi **and** full Hinglish text, with one half hidden by CSS (`l-hi`/`l-hg`) — the `<h1>` was literally both titles glued together. Google treats large hidden duplicate blocks as low quality.
- **Changed:** `T` is now a client component that renders only one language (server HTML = Hindi); new `lib/lang.js` (`useLang`, `setSiteLang`, `LangScope`); post page split into `components/PostView.js` + new route `/katha/[slug]/hinglish` (own title/description/canonical, `inLanguage: hi-Latn`, Hinglish FAQ schema); `PostLangSync` + `AltLangLink` switch between the two URLs; `LangSwitcher` uses the shared state; sitemap now 58 URLs incl. Hinglish pages; Article JSON-LD gets publisher logo + sameAs, `dateModified` from new `updated:` frontmatter; परिचय page rewritten (how we write, fact-checking, contributor) with its own description.
- **Trends (Google Trends, last 30 days, rising):** Uttarakhand — daat kali mandir (breakout), omkareshwar mandir (breakout), Kalimath +3,900%, Ukhimath +300%, kamleshwar mandir (breakout), surkanda mata mandir (breakout); Himachal — jatoli mandir solan (breakout), Sarahan (breakout).
- **New posts:** शीतकालीन चारधाम यात्रा (Panchjanya/Amar Ujala/ETV), डाट काली मंदिर देहरादून (AajTak/Jagran/ABP), कालीमठ (Wikipedia), जटोली शिव मंदिर सोलन, भीमाकाली मंदिर सराहन (Wikipedia). Kamleshwar post marked updated after 23 Nov.
- **Next:** watch Search Console "Pages" over 1–3 weeks; get a few real links (creatorkitly.com footer, YouTube descriptions, Facebook posts) — new subdomains with zero links are often left unindexed even when the HTML is clean.

## 2026-11-20 — Trending posts from Google Trends + keyword/FAQ SEO
- **Trends checked (Google Trends, Uttarakhand + Himachal, "mandir", past 3 months, rising):** neem karoli baba mandir dehradun (breakout), vindhyavasini mandir haridwar +3,400%, gauri kedareshwar +2,700%, kamleshwar mahadev mandir +800%, mandir aipan design +350–450%, naina devi mandir himachal +300%, nagarkot mata mandir (breakout, Himachal); Baikunth Chaturdashi searches peak every November.
- **New posts:** कमलेश्वर महादेव / बैकुंठ चतुर्दशी 2026 खड़ा दीया (Garhwal, festival 23 Nov 2026; sources Amar Ujala, Regional Reporter), नैना देवी मंदिर बिलासपुर, बज्रेश्वरी देवी / नगरकोट धाम कांगड़ा (Himachal; facts from Wikipedia). Each with cover + inline graphic, Hinglish version, FAQ section, internal links.
- **SEO code:** `keywords:` frontmatter (merged with tags, region and category into meta keywords + JSON-LD); FAQ section → FAQPage JSON-LD (`extractFaq` in `lib/posts.js`); BreadcrumbList JSON-LD on posts; keywords on region pages; broader site keywords in `app/layout.js`; `keywords:` added to 10 existing posts.
- **Next ideas from trends:** Gauri Kedareshwar, Vindhyavasini (Haridwar), Aipan mandir design post, Jwala Ji, Chintpurni.

## 2026-11-18 — Garhwal/Himachal focus: region pages, news section, 6 new posts
- **Changed:** `regions` in `lib/site.js` + `region:` frontmatter on every post; new landing pages `/kshetra/garhwal`, `/kshetra/himachal`, `/kshetra/kumaon` (intro text, CollectionPage JSON-LD, popular/new tabs); new category `samachar` (धाम समाचार) with `sources:` frontmatter, sources box and `NewsArticle` JSON-LD; header nav now गढ़वाल · हिमाचल · पावन धाम · देवी-देवता · ऐसा क्यों? · समाचार; home gets "क्षेत्र के अनुसार पढ़ें" cards and "धाम समाचार"; footer + mobile menu list regions; sitemap includes region pages.
- **New posts:** तुंगनाथ, सुरकंडा देवी (Garhwal); हिडिंबा देवी मंदिर, बिजली महादेव (Himachal) — facts from Wikipedia; news: बद्रीनाथ कपाट बंद (16 Nov 2026), केदारनाथ कपाट बंद / ओंकारेश्वर (11–13 Nov 2026) — from Dainik Bhaskar, Hindustan, ETV Bharat.
- **Open:** region of *पहाड़ की संस्कृति और हमारी जिम्मेदारी* (Kanda mela) not set — ask Ankit which Kanda.

## 2026-11-18 — Traffic check: indexing + analytics
- **Found:** Google had not indexed any page yet (URL Inspection: "URL is unknown to Google", `site:` search empty; sitemap read on 17 Nov with 17 URLs, indexing report still processing). No visitor analytics was installed. Only 2 likes / 0 shares so far.
- **Changed:** added Vercel Web Analytics (`@vercel/analytics`, `<Analytics />` in `app/layout.js`); sitemap now lists homepage with trailing slash, `/parichay`, lastModified + changeFrequency; requested indexing in Search Console for the homepage and posts.
- **Next:** link the site from creatorkitly.com, YouTube channel description and Facebook; share every post on WhatsApp/Facebook; keep adding 3–4 posts a week; re-check Search Console Pages report in a week.

## 2026-11-15 — Language switch bug, mobile image ratio, end-of-story marker
- **Fixed:** after choosing English/another language, switching back didn't work — Google's `googtrans` cookie on `.creatorkitly.com` was never cleared; now cleared on all parent domains, plus a DOM patch so React doesn't crash on translated pages. Images were stretched on phones (width/height attributes without `height: auto`) — fixed globally; post cover is full-width on phones. Added a clear "॥ कथा समाप्त ॥" marker with diya after every story.
- **Files:** `components/LangSwitcher.js`, `components/GoogleTranslate.js`, `app/globals.css`, `app/katha/[slug]/page.js`, `CLAUDE.md`.
- **Checked:** all pages at 360/390/768px — no horizontal scroll, no distorted images.

## 2026-11-15 — Popularity ranking, inline graphics, 3 new posts, image SEO
- **Changed:** share counts (`/api/shares`), combined `/api/stats`, `lib/redis.js`; popular section on home, popularity-aware "आगे पढ़ें", लोकप्रिय/नई tabs on list pages; like/share counts on cards; "पढ़ने के लिए धन्यवाद" follow box with YouTube/Facebook on every post; inline Aipan illustrations for all posts (`design/images` → `public/images/posts`, `npm run cover` now builds both); new posts रूपकुंड, जागेश्वर धाम, हरेला (facts checked against Wikipedia, Nov 2026); favicon.ico/apple icon/manifest; og:image sizes, `max-image-preview: large`, image sitemap, width/height on all images; `sharp` moved to dependencies.
- **Why:** owner wants likes/shares to drive recommendations, more images per post, and better reach (Discover/Image search).
- **Database:** Upstash Redis (free plan, `upstash-kv-aureolin-ocean`, region Washington D.C.) connected to the Vercel project with prefix `KV` → `KV_REST_API_URL` / `KV_REST_API_TOKEN` (Production + Preview).

## 2026-11-15 — Post support for guest authors + content rules
- **Changed:** added `author` / `author_hinglish` frontmatter (byline on the post page and in Article JSON-LD); added `CLAUDE.md`, `BLOG_WRITING_PROMPT.md`, this file; added `design/covers/*.svg` + `npm run cover` (sharp) to build Aipan-style thumbnails; new post *पहाड़ की संस्कृति और हमारी जिम्मेदारी* (by कुलबीर सिंह रावत) as the featured story.
- **Files:** `lib/posts.js`, `app/katha/[slug]/page.js`, `app/globals.css`, `scripts/cover.mjs`, `package.json`, `content/posts/*`, `public/images/covers/*`.
- **Why:** owner wants every post to ship with a thumbnail and wants future Claude sessions (including from phone) to follow the same rules.
- **Next:** add Google Search Console property + sitemap; enable Upstash Redis for like counts; plan move off Vercel Hobby (non-commercial) before AdSense.

## 2026-11-15 — Site launched
- Next.js 15 blog, Design C (Aipan), Hindi + Hinglish + Google auto-translate, share bar, likes API, related posts, sitemap/robots.
- Deployed on Vercel from GitHub `Ankit2885/devbhoomi-katha`; domain `katha.creatorkitly.com` via Cloudflare CNAME (DNS only).

## 2026-12-16 — SEO audit + 3 Trends-based posts
- Search Console: katha has 0 indexed pages (37 discovered, 21 crawled-not-indexed), no referring pages. Details in `SEO_AUDIT_2026-12-16.md`.
- New posts (Google Trends Rising/Breakout): `triyuginarayan-mandir-shiv-parvati-vivah-sthal`, `simsa-mata-mandir-mandi-santan-daatri`, `hatkoti-hateshwari-mata-mandir-shimla` (+ covers/illustrations in design/).
- Internal links to them from Kedarnath, Bhimakali and Bajreshwari posts. Added `public/llms.txt`.
- New trackers: `CONTENT_TRACKER.md` (2 posts/week plan), `GROWTH_TRACKER.md`, `SEO_LOG.md`.
- Next: backlinks (YouTube/Facebook/WhatsApp shares), +7d impression check on 23 Dec.

## 2026-12-16 (shaam) — full live SEO audit + fixes
- Live audit of all 42 sitemap URLs (see second part of `SEO_AUDIT_2026-12-16.md`): status/canonical/H1/alt/robots/links all OK.
- Fixed: `<title>` shortened for long titles (`shortTitle()` / `seo_title`), meta description ≤155 (`shortDesc()` / `seo_description`) in `lib/posts.js` + post pages; JSON-LD added to home (WebSite+Organization), /kathayen + /shreni (CollectionPage), /parichay (AboutPage); Kumaon and Parichay descriptions.
- New post: `jayanti-mata-mandir-kangra` (Trends Breakout, Himachal). Link from Bajreshwari post.
- New `TODO.md` with owner to-dos (backlinks, Bing) and next steps.

## 2026-12-17 — check + नई कथा कार्तिक स्वामी
- Search Console: katha 0 indexed, 0 impressions (28d to 15 Dec). Homepage recrawled 16 Dec after request, still "Crawled – currently not indexed"; live test shows full HTML — technical side OK, the block is site trust (no referring pages).
- New post `kartik-swami-mandir-rudraprayag-mahadeepam` (Trends + 15 Dec 2026 first Kartik Mahadeepam news). Link from Triyuginarayan.

