"use client";
import { LangScope } from "@/lib/lang";

export default function LangScopeProvider({ lang, children }) {
  return <LangScope.Provider value={lang}>{children}</LangScope.Provider>;
}
