import { INDEXNOW_KEY } from "@/lib/indexnow";
import { site } from "@/lib/site";

// नई कथा छपने के बाद एक बार खोलें:  /api/indexnow?k=<INDEXNOW_KEY>
// यह sitemap के सारे पते IndexNow (Bing, DuckDuckGo, Yahoo, Yandex) को भेज देता है।
export const dynamic = "force-dynamic";

export async function GET(request) {
  const k = new URL(request.url).searchParams.get("k");
  if (k !== INDEXNOW_KEY) return Response.json({ ok: false, error: "bad key" }, { status: 403 });

  const xml = await fetch(`${site.url}/sitemap.xml`, { cache: "no-store" }).then((r) => r.text());
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1])
    .filter((u) => !/\/images\//.test(u));
  const host = new URL(site.url).host;

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${site.url}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  return Response.json({ ok: res.ok, status: res.status, submitted: urlList.length });
}
