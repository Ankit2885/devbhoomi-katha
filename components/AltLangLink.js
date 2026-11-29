"use client";
import Link from "next/link";
import { setSiteLang } from "@/lib/lang";

// "हिंदी में पढ़ें" / "Hinglish me padhein" — पढ़ने वाले की पसंद भी साथ में बदलती है
export default function AltLangLink({ href, to, children }) {
  return (
    <Link href={href} lang={to === "hinglish" ? "hi-Latn" : "hi"} className="alt-lang" onClick={() => setSiteLang(to)}>
      {children}
    </Link>
  );
}
