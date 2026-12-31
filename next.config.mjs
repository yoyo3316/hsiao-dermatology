import { existsSync } from "node:fs";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;
export default {
  env: {
    NEXT_PUBLIC_PORTRAIT:
      ["doctor.jpg", "doctor.png", "doctor.webp"].find((f) =>
        existsSync("public/" + f),
      ) || "",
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
