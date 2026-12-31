import { origin, pagesPreview, articles } from "./data";
export default function sitemap() {
  return [
    "",
    "visit",
    "doctor",
    "onda",
    ...(pagesPreview ? [] : ["compare"]),
    ...articles.map((a) => a.slug),
  ].map((p) => ({ url: origin + "/" + p }));
}

export const dynamic = "force-static";
