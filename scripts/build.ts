import { access, copyFile, cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { portfolio } from "../src/content/portfolio.ts";
import { projectPath, site } from "../src/content/site.ts";
import { homePage } from "../src/components/home.ts";
import { projectsPage, projectPage } from "../src/components/projects.ts";
import { layout } from "../src/components/layout.ts";
import { icon } from "../src/components/icons.ts";

const publicProjects = portfolio.projects.filter((project) => project.public);
const { portrait, resume } = portfolio.profile;
const assets = [
  portrait?.src,
  portrait?.small,
  resume,
  site.fallbackImage,
  ...publicProjects.map((project) => project.image?.src),
];
await Promise.all(
  assets.flatMap((asset) => (asset ? [access(join("public", asset))] : [])),
);

const pages = new Map([
  ["/", homePage(publicProjects)],
  ["/projetos/", projectsPage(publicProjects)],
  ...publicProjects.map((project): [string, string] => [
    projectPath(project.slug),
    projectPage(project),
  ]),
]);
const sitemap = [...pages.keys()]
  .map((path) => `  <url><loc>${site.url}${path}</loc></url>`)
  .join("\n");

const notFound = layout(
  {
    title: "Página não encontrada",
    summary: "O endereço não corresponde a uma página do portfólio.",
  },
  `<div class="shell not-found">
  <div class="page-intro">
    <p class="project-label">Erro 404</p>
    <h1>Página não encontrada<span>.</span></h1>
    <p>Volte ao início ou explore os projetos do portfólio.</p>
  </div>
  <div class="button-row"><a class="button button-primary" href="/">Voltar ao início ${icon("arrow")}</a><a class="button" href="/projetos/">Ver projetos</a></div>
</div>`,
);

await rm("dist", { recursive: true, force: true });
await cp("public", "dist", { recursive: true });
await Promise.all([
  copyFile("src/styles/site.css", "dist/assets/site.css"),
  copyFile(".cache/client/theme.js", "dist/assets/theme.js"),
  copyFile(".cache/client/app.js", "dist/assets/app.js"),
  writeFile(
    "dist/robots.txt",
    `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`,
  ),
  writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
  ),
  writeFile("dist/404.html", notFound),
  ...Array.from(pages, async ([path, html]) => {
    const file = join("dist", path, "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }),
]);
console.log(
  `${pages.size} páginas indexáveis, página 404 e arquivos estáticos gerados em dist/.`,
);
