export default function robots() {
  return { rules: { userAgent: "*", disallow: "/" } };
}

export const dynamic = "force-static";
