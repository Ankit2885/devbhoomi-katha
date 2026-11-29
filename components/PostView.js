import Link from "next/link";
import { getRelated, getPrevNext, formatDate, videoEmbed } from "@/lib/posts";
import { getCategory, getRegion, site } from "@/lib/site";
import RelatedPosts from "@/components/RelatedPosts";
import ShareBar from "@/components/ShareBar";
import SocialLinks from "@/components/SocialLinks";
import LikeButton from "@/components/LikeButton";
import ReadingProgress from "@/components/ReadingProgress";
import PostLangSync from "@/components/PostLangSync";
import AltLangLink from "@/components/AltLangLink";
import T from "@/components/T";
import LangScopeProvider from "@/components/LangScopeProvider";
import { Divider, Diya } from "@/components/Ornaments";

// टैग + खास सर्च कीवर्ड + क्षेत्र/श्रेणी — एक जगह, बिना दोहराव
export function postKeywords(post) {
  const regionNames = post.regions.map((r) => getRegion(r)).filter(Boolean).flatMap((r) => [r.hi, r.hg]);
  const cat = getCategory(post.category);
  return [...new Set([...post.keywords, ...post.tags, ...regionNames, cat.hi, "देवभूमि", "Devbhoomi"])];
}

// हर भाषा का अपना पता: हिंदी /katha/<slug>, Hinglish /katha/<slug>/hinglish
export function postPath(slug, lang) {
  return lang === "hg" ? `/katha/${slug}/hinglish` : `/katha/${slug}`;
}

// lang = "hi" | "hg" — पेज में सिर्फ़ उसी भाषा का लेख जाता है (कोई छिपा दोहरा टेक्स्ट नहीं)
export default function PostView({ post, lang }) {
  const hg = lang === "hg";
  const title = hg ? post.titleHg || post.title : post.title;
  const excerpt = hg ? post.excerptHg || post.excerpt : post.excerpt;
  const body = hg ? post.htmlHg : post.html;
  const faq = hg ? post.faqHg : post.faq;
  const cat = getCategory(post.category);
  const related = getRelated(post);
  const { newer, older } = getPrevNext(post.slug);
  const path = postPath(post.slug, lang);
  const url = `${site.url}${path}`;
  const image = post.cover ? `${site.url}${post.cover}` : `${site.url}/images/og-default.jpg`;
  const video = videoEmbed(post.video);
  const region = post.regions.map((r) => getRegion(r)).filter(Boolean)[0];
  const sameAs = Object.values(site.social).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": post.category === "samachar" ? "NewsArticle" : "Article",
    headline: title,
    description: excerpt,
    image: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
    datePublished: post.date,
    dateModified: post.updated || post.date,
    keywords: postKeywords(post).join(", "),
    articleSection: hg ? cat.hg : cat.hi,
    inLanguage: hg ? "hi-Latn" : "hi",
    author: post.author
      ? { "@type": "Person", name: hg ? post.authorHg || post.author : post.author }
      : { "@type": "Organization", name: site.name, url: site.url },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 },
      ...(sameAs.length ? { sameAs } : {}),
    },
    mainEntityOfPage: url,
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: site.url },
      region
        ? { "@type": "ListItem", position: 2, name: hg ? region.hg : region.hi, item: `${site.url}/kshetra/${region.slug}` }
        : { "@type": "ListItem", position: 2, name: hg ? cat.hg : cat.hi, item: `${site.url}/shreni/${cat.slug}` },
      { "@type": "ListItem", position: 3, name: title, item: url },
    ],
  };
  const faqLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <LangScopeProvider lang={hg ? "hinglish" : null}>
      <ReadingProgress />
      <PostLangSync slug={post.slug} current={lang} hasHg={!!post.htmlHg} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <article className="article" lang={hg ? "hi-Latn" : "hi"}>
        <header className="art-head wrap-narrow">
          <nav className="crumbs">
            <Link href="/"><T hi="मुख्य पृष्ठ" hg="Home" /></Link> ›{" "}
            <Link href={`/shreni/${cat.slug}`}><T hi={cat.hi} hg={cat.hg} /></Link>
            {post.regions.map((r) => getRegion(r)).filter(Boolean).map((r) => (
              <span key={r.slug}> · <Link href={`/kshetra/${r.slug}`}><T hi={r.hi} hg={r.hg} /></Link></span>
            ))}
          </nav>
          {post.category === "samachar" && <div><span className="news-badge"><T hi="समाचार" hg="Samachar" /></span></div>}
          <h1>{title}</h1>
          <p className="lead">{excerpt}</p>
          <div className="art-meta">
            {post.author && (
              <>
                <span className="byline">✍️ {hg ? post.authorHg || post.author : post.author}</span>
                <span>·</span>
              </>
            )}
            <span>{formatDate(post.date, hg ? "en" : "hi")}</span>
            <span>·</span>
            <span>{hg ? `${post.minutes} min read` : `${post.minutes} मिनट में पढ़ें`}</span>
            {post.htmlHg && (
              <>
                <span>·</span>
                {hg ? (
                  <AltLangLink href={postPath(post.slug, "hi")} to="hi">हिंदी में पढ़ें</AltLangLink>
                ) : (
                  <AltLangLink href={postPath(post.slug, "hg")} to="hinglish">Hinglish me padhein</AltLangLink>
                )}
              </>
            )}
          </div>
          <div className="art-actions">
            <LikeButton slug={post.slug} />
            <ShareBar slug={post.slug} url={url} title={title} image={image} compact />
          </div>
        </header>

        {video ? (
          <div className="wrap-wide art-media">
            {video.type === "youtube" ? (
              <div className={`video ${video.vertical ? "vertical" : ""}`}>
                <iframe src={video.src} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            ) : (
              <div className="video file"><video src={video.src} poster={post.cover || undefined} controls preload="metadata" playsInline /></div>
            )}
          </div>
        ) : (
          post.cover && (
            <figure className="wrap-wide art-media">
              <img src={post.cover} alt={post.coverAlt} width="1200" height="630" fetchPriority="high" decoding="async" />
            </figure>
          )
        )}

        <div className="wrap-narrow article-body-wrap">
          <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />

          <div className="katha-end" role="separator" aria-label="कथा समाप्त">
            <div className="ke-line">
              <span />
              <div className="ke-badge">
                <Diya />
                <b>{hg ? "॥ Katha samapt ॥" : "॥ कथा समाप्त ॥"}</b>
              </div>
              <span />
            </div>
            <p>{hg ? "Jai Devbhoomi 🙏" : "जय देवभूमि 🙏"}</p>
          </div>

          {post.sources.length > 0 && (
            <div className="sources">
              <h4>{hg ? "Srot (Sources)" : "स्रोत"}</h4>
              <ul>
                {post.sources.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.name}</a></li>
                ))}
              </ul>
            </div>
          )}

          {post.tags.length > 0 && (
            <div className="tags">{post.tags.map((t) => <span key={t}>#{t}</span>)}</div>
          )}

          <div className="end-box">
            <Divider />
            <h3><T hi="कथा अच्छी लगी? औरों तक पहुँचाएँ 🙏" hg="Katha achhi lagi? Auron tak pahunchayein 🙏" /></h3>
            <LikeButton slug={post.slug} />
            <ShareBar slug={post.slug} url={url} title={title} image={image} />
          </div>

          {sameAs.length > 0 && (
            <div className="follow-box">
              <h3><T hi="पढ़ने के लिए धन्यवाद 🙏" hg="Padhne ke liye dhanyavaad 🙏" /></h3>
              <p><T hi="ऐसी और कथाएँ, वीडियो और गाँव की ख़बरों के लिए हमसे जुड़ें। अपनी बात या सुझाव भी यहीं भेजें:" hg="Aisi aur kathayein, video aur gaon ki khabron ke liye humse judein. Apni baat ya sujhav bhi yahin bhejein:" /></p>
              <SocialLinks />
            </div>
          )}

          <div className="prevnext">
            {older ? (
              <Link href={`/katha/${older.slug}`}><small><T hi="← पिछली कथा" hg="← Pichhli katha" /></small><T hi={older.title} hg={older.titleHg} /></Link>
            ) : <span />}
            {newer ? (
              <Link href={`/katha/${newer.slug}`} className="r"><small><T hi="अगली कथा →" hg="Agli katha →" /></small><T hi={newer.title} hg={newer.titleHg} /></Link>
            ) : <span />}
          </div>
        </div>
      </article>

      <RelatedPosts candidates={related} count={3} />

      <div className="mobile-share">
        <ShareBar slug={post.slug} url={url} title={title} image={image} compact />
      </div>
    </LangScopeProvider>
  );
}
