import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";
import PostView, { postKeywords, postPath } from "@/components/PostView";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const path = postPath(post.slug, "hi");
  return {
    title: post.seoTitle,
    description: post.seoDesc,
    alternates: { canonical: path },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDesc,
      type: "article",
      url: path,
      locale: "hi_IN",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      ...(post.author ? { authors: [post.author] } : {}),
      images: [{ url: post.cover || "/images/og-default.jpg", width: 1200, height: 630, alt: post.coverAlt || post.title }],
    },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.seoDesc, images: [post.cover || "/images/og-default.jpg"] },
    keywords: postKeywords(post),
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return <PostView post={post} lang="hi" />;
}
