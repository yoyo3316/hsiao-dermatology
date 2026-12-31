import { origin, tech, articles } from "./data";
export default function sitemap() {
  return [
    "",
    "visit",
    "doctor",
    "cases",
    "treatments",
    ...[...tech, ...articles].map((t) => t.slug),
  ].map((p) => ({ url: origin + "/" + (p ? p + "/" : "") }));
}
export const dynamic = "force-static";
