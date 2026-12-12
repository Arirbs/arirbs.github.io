import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { site } from "../src/content/site.ts";

const root = "dist";
const files = await readdir(root, { recursive: true });
const pages = new Map(
  await Promise.all(
    files
      .filter((file) => file.endsWith(".html"))
      .map(
        async (file) =>
          [file, await readFile(join(root, file), "utf8")] as const,
      ),
  ),
);
const attribute = /\s(?:href|src|srcset)="([^"]+)"/g;
const external = new Set<string>();
const problems: string[] = [];
let localLinks = 0;

for (const [page, html] of pages) {
  const base = site.url + "/" + page.replace(/index\.html$/, "");
  for (const match of html.matchAll(attribute)) {
    const value = match[1];
    if (!value) continue;
    const targets = match[0].startsWith(" srcset")
      ? value
          .split(",")
          .map((candidate) => candidate.trim().split(/\s+/)[0] ?? "")
      : [value];
    for (const target of targets) {
      const url = new URL(target.replaceAll("&amp;", "&"), base);
      if (url.protocol === "mailto:") continue;
      if (url.origin !== site.url) {
        if (url.protocol === "https:") external.add(url.href);
        else problems.push(`${page} → protocolo inválido em ${target}`);
        continue;
      }
      const file = join(
        root,
        decodeURIComponent(url.pathname),
        url.pathname.endsWith("/") ? "index.html" : "",
      );
      const path = file.slice(root.length + 1);
      const exists =
        pages.has(path) || (await stat(file).catch(() => undefined))?.isFile();
      localLinks++;
      if (!exists) problems.push(`${page} → ${target}`);
      else if (
        url.hash &&
        !(pages.get(path) ?? "").includes(
          `id="${decodeURIComponent(url.hash.slice(1))}"`,
        )
      ) {
        problems.push(`${page} → âncora ausente em ${target}`);
      }
    }
  }
}

if (process.argv.includes("--external")) {
  await Promise.all(
    [...external].map(async (url) => {
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(12_000),
        });
        await response.body?.cancel();
        if (!response.ok) problems.push(`HTTP ${response.status} → ${url}`);
      } catch (error) {
        problems.push(`Falha externa → ${url}: ${String(error)}`);
      }
    }),
  );
}

console.log(
  `${localLinks} referências locais verificadas. ${external.size} links externos ${process.argv.includes("--external") ? "consultados" : "para verificação opcional"}.`,
);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
