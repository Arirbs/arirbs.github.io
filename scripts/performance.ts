import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import lighthouse, { desktopConfig } from "lighthouse";
import { portfolio } from "../src/content/portfolio.ts";
import { projectPath } from "../src/content/site.ts";

const base = new URL(process.env.AUDIT_URL ?? "http://127.0.0.1:3030");
if (!["127.0.0.1", "localhost", "[::1]"].includes(base.hostname)) {
  throw new Error("A medição usa um servidor de build local.");
}
const response = await fetch(base, { signal: AbortSignal.timeout(5_000) });
if (!response.ok || response.headers.has("x-robots-tag")) {
  throw new Error(
    "Inicie scripts/serve.ts com --audit em uma interface local para medir o build indexável.",
  );
}
await response.body?.cancel();

const output = process.env.PERFORMANCE_REPORT_DIR ?? ".cache/lighthouse";
await mkdir(output, { recursive: true });
const featured = portfolio.projects.find((project) => project.featured);
const routes = [
  { label: "inicio-mobile", path: "/", desktop: false },
  { label: "inicio-desktop", path: "/", desktop: true },
  { label: "projetos-mobile", path: "/projetos/", desktop: false },
  ...(featured
    ? [
        {
          label: "saas-mobile",
          path: projectPath(featured.slug),
          desktop: false,
        },
      ]
    : []),
];
const executable = process.env.CHROMIUM_BIN;
const profile = await mkdtemp(join(tmpdir(), "portfolio-lighthouse-"));
const browser = await chromium
  .launchPersistentContext(profile, {
    ...(executable ? { executablePath: executable } : {}),
    args: ["--remote-debugging-port=0"],
  })
  .catch(async (error: unknown) => {
    await rm(profile, { recursive: true, force: true });
    throw error;
  });

try {
  const port = Number(
    (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split(
      "\n",
    )[0],
  );
  if (!port) throw new Error("O Chromium não informou a porta de inspeção.");
  for (const { label, path, desktop } of routes) {
    const result = await lighthouse(
      new URL(path, base).href,
      { port, output: "json", logLevel: "error" },
      desktop ? desktopConfig : undefined,
    );
    if (!result || result.lhr.runtimeError) {
      throw new Error(
        result?.lhr.runtimeError?.message ??
          "O Lighthouse não retornou resultados.",
      );
    }
    const { categories, audits } = result.lhr;
    const scores = Object.fromEntries(
      Object.entries(categories).map(([id, category]) => [
        id,
        Math.round((category.score ?? 0) * 100),
      ]),
    );
    await writeFile(
      join(output, `${label}.json`),
      JSON.stringify(result.lhr, null, 2),
    );
    console.log(
      JSON.stringify({
        label,
        scores,
        lcpMs: audits["largest-contentful-paint"]?.numericValue,
        cls: audits["cumulative-layout-shift"]?.numericValue,
        tbtMs: audits["total-blocking-time"]?.numericValue,
      }),
    );
  }
} finally {
  await browser.close();
  await rm(profile, { recursive: true, force: true });
}
