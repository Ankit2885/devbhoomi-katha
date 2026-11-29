"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLang, setSiteLang } from "@/lib/lang";

// कथा के दो अलग पते हैं: /katha/<slug> (हिंदी) और /katha/<slug>/hinglish।
// URL ही भाषा तय करता है; भाषा बटन दबाने पर सही पते पर ले जाता है।
export default function PostLangSync({ slug, current, hasHg }) {
  const lang = useLang();
  const router = useRouter();
  const prev = useRef(null);

  // Hinglish पते पर आए हैं तो पूरी साइट Hinglish में दिखे
  useEffect(() => {
    if (current === "hg") setSiteLang("hinglish");
  }, [current]);

  useEffect(() => {
    const before = prev.current;
    prev.current = lang;
    if (current === "hi" && lang === "hinglish" && hasHg) {
      router.replace(`/katha/${slug}/hinglish`, { scroll: false });
    } else if (current === "hg" && before === "hinglish" && lang === "hi") {
      router.replace(`/katha/${slug}`, { scroll: false });
    }
  }, [lang, current, slug, hasHg, router]);

  return null;
}
