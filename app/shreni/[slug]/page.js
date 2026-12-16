import { notFound } from "next/navigation";
import { categories, site } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";
import T from "@/components/T";
import Link from "next/link";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

// 3 से कम कथाओं वाली श्रेणी पतला पेज है — Google को noindex, पढ़ने वालों के लिए खुला
const MIN_POSTS_TO_INDEX = 3;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return {};
  const count = getAllPosts().filter((p) => p.category === slug).length;
  return {
    title: `${c.hi} — गढ़वाल, हिमाचल और उत्तराखंड`,
    description: `${c.descHi}। देवभूमि कथा पर ${c.hi} श्रेणी की ${count} कथाएँ पढ़ें।`,
    alternates: { canonical: `/shreni/${c.slug}` },
    ...(count < MIN_POSTS_TO_INDEX ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = getAllPosts().filter((p) => p.category === slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.hi} — ${site.name}`,
    description: cat.descHi,
    url: `${site.url}/shreni/${cat.slug}`,
    inLanguage: "hi",
    hasPart: posts.map((p) => ({ "@type": "Article", headline: p.title, url: `${site.url}/katha/${p.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-head">
        <div className="wrap">
          <div className="ph-ic">{cat.icon}</div>
          <h1><T hi={cat.hi} hg={cat.hg} /></h1>
          <p><T hi={cat.descHi} hg={cat.descHg} /></p>
          <div className="chips">
            {categories.map((c) => (
              <Link key={c.slug} href={`/shreni/${c.slug}`} className={c.slug === slug ? "on" : ""}><T hi={c.hi} hg={c.hg} /></Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap sec">
        {posts.length ? (
          <PostGrid posts={posts} />
        ) : (
          <p className="empty"><T hi="इस श्रेणी में कथाएँ जल्द आएँगी 🙏" hg="Is shreni mein kathayein jald aayengi 🙏" /></p>
        )}
      </section>
    </>
  );
}
