import { getAllPosts } from "@/lib/posts";
import { categories, regions, site } from "@/lib/site";

export default function sitemap() {
  const posts = getAllPosts();
  const newest = posts[0]?.date || new Date().toISOString();
  const postUrls = posts.flatMap((p) => {
    const base = {
      lastModified: p.updated || p.date,
      changeFrequency: "monthly",
      images: p.images.map((i) => `${site.url}${i}`),
    };
    const hi = { ...base, url: `${site.url}/katha/${p.slug}`, priority: 0.8 };
    return p.hasHg ? [hi, { ...base, url: `${site.url}/katha/${p.slug}/hinglish`, priority: 0.6 }] : [hi];
  });
  const cats = categories.map((c) => ({ url: `${site.url}/shreni/${c.slug}`, lastModified: newest, changeFrequency: "weekly", priority: 0.6 }));
  return [
    { url: `${site.url}/`, lastModified: newest, changeFrequency: "daily", priority: 1 },
    { url: `${site.url}/kathayen`, lastModified: newest, changeFrequency: "daily", priority: 0.7 },
    { url: `${site.url}/parichay`, changeFrequency: "yearly", priority: 0.3 },
    ...regions.map((r) => ({ url: `${site.url}/kshetra/${r.slug}`, lastModified: newest, changeFrequency: "weekly", priority: 0.75 })),
    ...cats,
    ...postUrls,
  ];
}
