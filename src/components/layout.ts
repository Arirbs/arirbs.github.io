import { portfolio } from "../content/portfolio.ts";
import { site } from "../content/site.ts";
import { escapeHtml as h, safeJson } from "./html.ts";
import { icon } from "./icons.ts";

const profile = portfolio.profile;
const navigation = [
  ["/#inicio", "Início", "home"],
  ["/projetos/", "Projetos", "projects"],
  ["/#sobre", "Sobre", "about"],
  ["/#trajetoria", "Trajetória", "career"],
] as const;

function brand() {
  return `<a class="brand" href="/"><span class="monogram" aria-hidden="true">ar<span>.</span></span><span>${h(profile.name)}</span></a>`;
}

function header(active?: "home" | "projects") {
  const links = navigation
    .map(
      ([url, label, destination]) =>
        `<a href="${url}"${active === destination ? ' aria-current="page"' : ""}>${label}</a>`,
    )
    .join("");
  return `<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="site-header" data-header>
    <div class="shell header-inner">
      ${brand()}
      <nav class="main-nav" aria-label="Navegação principal" id="menu-principal">
        ${links}<a class="mobile-contact" href="/#contato">Contato</a>
      </nav>
      <div class="header-actions">
        <button type="button" class="icon-button theme-toggle" data-theme-toggle aria-label="Alternar tema" aria-pressed="false" title="Alternar tema" hidden>${icon("moon")}${icon("sun")}</button>
        <a class="button button-small header-contact" href="/#contato">Contato ${icon("upRight")}</a>
        <button type="button" class="icon-button menu-toggle" data-menu-toggle aria-label="Menu" aria-expanded="false" aria-controls="menu-principal" hidden>${icon("menu")}${icon("close")}</button>
      </div>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="shell footer-inner">
    ${brand()}
    <nav aria-label="Rodapé"><a href="/projetos/">Projetos</a><a href="/#contato">Contato</a><a href="${h(profile.github)}">GitHub ${icon("upRight")}</a><a href="${h(site.repository)}">Código-fonte ${icon("upRight")}</a></nav>
    <a class="back-top" href="#topo">Voltar ao topo ${icon("upRight")}</a>
  </div></footer>`;
}

type Page = {
  title: string;
  summary: string;
  path?: string;
  active?: "home" | "projects";
  structured?: object;
  image?: { src: string; alt: string; width: number; height: number };
};

export function layout(page: Page, body: string) {
  const title =
    page.active === "home" ? page.title : `${page.title} | ${profile.name}`;
  const url = page.path ? site.url + page.path : undefined;
  const social = page.image ?? {
    src: site.fallbackImage,
    alt: "Ariane Rocha — tecnologia, software, dados e inteligência artificial",
    width: 1200,
    height: 630,
  };
  return `<!doctype html>
<html lang="${site.language}" id="topo">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="color-scheme" content="light dark">
  <title>${h(title)}</title>
  <meta name="description" content="${h(page.summary)}">
  ${
    url
      ? `<link rel="canonical" href="${h(url)}">
  <meta property="og:url" content="${h(url)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${site.ogLocale}">
  <meta property="og:site_name" content="${h(profile.name)}">
  <meta property="og:title" content="${h(title)}">
  <meta property="og:description" content="${h(page.summary)}">
  <meta property="og:image" content="${h(site.url + social.src)}">
  <meta property="og:image:alt" content="${h(social.alt)}">
  <meta property="og:image:width" content="${social.width}">
  <meta property="og:image:height" content="${social.height}">
  <meta name="twitter:card" content="summary_large_image">`
      : '<meta name="robots" content="noindex">'
  }
  <link rel="icon" href="/assets/icone.png" type="image/png">
  <script src="/assets/theme.js"></script>
  <link rel="preload" href="/assets/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <script src="/assets/app.js" defer></script>
  ${page.structured ? `<script type="application/ld+json">${safeJson(page.structured)}</script>` : ""}
</head>
<body>
  ${header(page.active)}
  <main id="conteudo" tabindex="-1">${body}</main>
  ${footer()}
</body>
</html>
`;
}
