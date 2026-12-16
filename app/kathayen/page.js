import Link from "next/link";
import { categories, site } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";
import PostGrid from "@/components/PostGrid";
import T from "@/components/T";

export const metadata = {
  title: "सभी कथाएँ — गढ़वाल, हिमाचल और उत्तराखंड के देवी-देवता और धाम",
  description: "देवभूमि कथा की सभी कथाएँ एक जगह: गढ़वाल, हिमाचल और कुमाऊँ के देवी-देवता, शक्तिपीठ, धाम, लोक कथाएँ, परंपराएँ और धाम समाचार।",
  alternates: { canonical: "/kathayen" },
};

export default function AllPosts() {
  const posts = getAllPosts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `सभी कथाएँ — ${site.name}`,
    url: `${site.url}/kathayen`,
    inLanguage: "hi",
    hasPart: posts.map((p) => ({ "@type": "Article", headline: p.title, url: `${site.url}/katha/${p.slug}` })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="page-head">
        <div className="wrap">
          <div className="ph-ic">ॐ</div>
          <h1><T hi="सभी कथाएँ" hg="Sabhi Kathayein" /></h1>
          <p><T hi={`अब तक ${posts.length} कथाएँ`} hg={`Ab tak ${posts.length} kathayein`} /></p>
          <div className="chips">
            {categories.map((c) => (
              <Link key={c.slug} href={`/shreni/${c.slug}`}><T hi={c.hi} hg={c.hg} /></Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap sec">
        <PostGrid posts={posts} />
      </section>
    </>
  );
}
