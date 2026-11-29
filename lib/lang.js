"use client";
import { createContext, useContext, useSyncExternalStore } from "react";

// साइट की भाषा: "hi" (हिंदी) या "hinglish" — <html data-lang> पर रहती है।
// सर्वर हमेशा हिंदी HTML भेजता है (Google को एक ही भाषा का साफ़ पेज मिले);
// Hinglish चुना हो तो ब्राउज़र में hydration के बाद शब्द बदल जाते हैं।
function read() {
  return document.documentElement.getAttribute("data-lang") === "hinglish" ? "hinglish" : "hi";
}
function subscribe(cb) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  return () => mo.disconnect();
}
export function useLang() {
  return useSyncExternalStore(subscribe, read, () => "hi");
}
export function setSiteLang(code) {
  try { localStorage.setItem("dk-lang", code); } catch {}
  if (code === "hinglish") document.documentElement.setAttribute("data-lang", "hinglish");
  else document.documentElement.removeAttribute("data-lang");
}

// किसी हिस्से की भाषा पक्की करनी हो (जैसे Hinglish वाला कथा पेज) — सर्वर HTML भी उसी भाषा में बनेगा
export const LangScope = createContext(null);
export function useEffectiveLang() {
  const forced = useContext(LangScope);
  const live = useLang();
  return forced || live;
}
