import { execFileSync } from "node:child_process";
import { writeFileSync, existsSync } from "node:fs";
const project = process.env.GITHUB_REPOSITORY || "yoyo3316/hsiao-dermatology";
if (!/^[\w-]+\/[\w.-]+$/.test(project)) throw new Error("Invalid project");
const [user, repo] = project.split("/");
const base = "/" + repo;
execFileSync(
  process.execPath,
  ["node_modules/next/dist/bin/next", "build", "--webpack"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      SITE_URL: "https://" + user + ".github.io" + base,
      NEXT_PUBLIC_BASE_PATH: base,
    },
  },
);
if (
  !existsSync(".pages-build/index.html") ||
  existsSync(".pages-build/compare") ||
  existsSync(".pages-build/acne")
)
  throw Error("Check exported routes");
writeFileSync(".pages-build/.nojekyll", "");
