import { existsSync } from "node:fs";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;
function photo(stem) {
  return (
    ["jpg", "jpeg", "png", "webp"]
      .map((ext) => stem + "." + ext)
      .find((f) => existsSync("public/" + f)) || ""
  );
}
const vertical = photo("doctor"),
  horizontal = photo("doctor-wide");
export default {
  env: {
    NEXT_PUBLIC_PORTRAIT: vertical || horizontal,
    NEXT_PUBLIC_LANDSCAPE: horizontal || vertical,
  },
  ...(basePath
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        distDir: ".pages-build",
      }
    : {}),
  devIndicators: false,
  poweredByHeader: false,
  ...(!basePath
    ? {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Robots-Tag", value: "noindex, nofollow" },
                { key: "Referrer-Policy", value: "no-referrer" },
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
              ],
            },
          ];
        },
      }
    : {}),
};
