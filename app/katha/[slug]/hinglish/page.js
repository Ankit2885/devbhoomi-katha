import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";
import PostView, { postKeywords, postPath } from "@/components/PostView";

// कथा का Hinglish (रोमन लिपि) रूप — अपना अलग पता, ताकि "kedarnath ki katha" जैसी
// रोमन में की गई Google खोज में भी पेज आ सके
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().filter((p) => p.hasHg).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || !post.htmlHg) return {};
  const title = post.titleHg || post.title;
  const description = post.excerptHg || post.excerpt;
  const path = postPath(post.slug, "hg");
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "article",
      url: path,
      locale: "hi_IN",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      images: [{ url: post.cover || "/images/og-default.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [post.cover || "/images/og-default.jpg"] },
    keywords: postKeywords(post),
  };
}

export default async function PostPageHinglish({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post || !post.htmlHg) notFound();
  return <PostView post={post} lang="hg" />;
}
