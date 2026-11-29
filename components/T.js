"use client";
import { useEffectiveLang } from "@/lib/lang";

// हिंदी/Hinglish में से सिर्फ़ चुनी हुई भाषा रेंडर करता है।
// सर्वर HTML में केवल हिंदी जाती है — छिपा हुआ दोहरा टेक्स्ट नहीं (SEO के लिए ज़रूरी)।
export default function T({ hi, hg, as: Tag = "span", className, html = false }) {
  const lang = useEffectiveLang();
  const text = lang === "hinglish" && hg ? hg : hi;
  if (html) return <Tag className={className} dangerouslySetInnerHTML={{ __html: text }} />;
  return className ? <Tag className={className}>{text}</Tag> : <>{text}</>;
}
