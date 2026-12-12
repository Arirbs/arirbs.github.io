import { portfolio } from "../content/portfolio.ts";
import { categories } from "../content/schema.ts";
import type { Project } from "../content/schema.ts";
import { site, projectPath } from "../content/site.ts";
import { escapeHtml as h } from "./html.ts";
import { icon } from "./icons.ts";
import { layout } from "./layout.ts";
import {
  portfolioExamples,
  salesDashboard,
  sqlExample,
} from "./project-examples.ts";

function visual(project: Project) {
  if (project.image) {
    const { src, alt, width, height } = project.image;
    return `<div class="project-visual"><img src="${h(src)}" alt="${h(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"></div>`;
  }
  if (project.visual === "saas") {
    return `<figure class="project-visual visual-saas">
      <div class="blueprint" aria-hidden="true">
        <span class="orbit orbit-outer"></span><span class="orbit orbit-inner"></span>
        <span class="blueprint-axis axis-x"></span><span class="blueprint-axis axis-y"></span>
        <span class="blueprint-core">${icon("layers")}</span>
        <span class="node node-top">${icon("briefcase")}</span><span class="node node-left">${icon("database")}</span><span class="node node-right">${icon("chart")}</span>
        <span class="blueprint-mark mark-top"></span><span class="blueprint-mark mark-bottom"></span>
      </div>
      <figcaption>Ilustração conceitual</figcaption>
    </figure>`;
  }
  const graphic = {
    portfolio: icon("code"),
    bi: `<div class="bar-art"><span></span><span></span><span></span><span></span><span></span></div>`,
    python: `<div class="plot-art"><span></span><span></span><span></span><span></span><span></span><span></span></div>`,
    sql: `<div class="db-art">${icon("database")}${icon("database")}${icon("database")}</div>`,
  }[project.visual];
  return `<div class="project-visual visual-${project.visual}" aria-hidden="true">${graphic}</div>`;
}

function projectSource({ repository, sourceNote }: Project) {
  if (sourceNote) {
    return `<p class="project-source-note">${h(sourceNote)}</p>`;
  }
  return repository
    ? `<a class="button button-primary project-source-link" href="${h(repository)}" rel="noreferrer">${icon("github")} Ver código-fonte ${icon("upRight")}</a>`
    : "";
}

export function projectCard(project: Project, heading: "h2" | "h3") {
  const { featured } = project;
  return `<article class="project-card${featured ? " project-featured" : ""}" data-categories="${project.categories.join(" ")}">
    ${visual(project)}
    <div class="project-copy">
      <p class="project-label">${project.categories.map((category) => categories[category]).join(" / ")}</p>
      <${heading} class="project-title"><a href="${projectPath(project.slug)}">${h(project.title)}</a></${heading}>
      ${featured ? `<p class="status"><span></span>${h(project.status)}</p>` : ""}
      <p class="project-summary">${h(project.summary)}</p>
      ${project.technologies ? `<ul class="tags" aria-label="Tecnologias">${project.technologies.map((item) => `<li>${h(item)}</li>`).join("")}</ul>` : ""}
      ${projectSource(project)}
      <span class="card-arrow" aria-hidden="true">${icon("upRight")}</span>
    </div>
  </article>`;
}

function projectCollaborations() {
  const cards = portfolio.experiences.flatMap(
    ({ catalogSlug, kind, period, title, summary, sourceNote }) =>
      catalogSlug
        ? [
            `<article class="project-card">
      <div class="project-copy">
        <p class="project-label">${h(kind)}${period ? ` · ${h(period)}` : ""}</p>
        <h3 class="project-title"><a href="/#experiencia-${h(catalogSlug)}">${h(title)}</a></h3>
        <p class="project-summary">${h(summary)}</p>
        ${sourceNote ? `<p class="project-source-note">${h(sourceNote)}</p>` : ""}
        <span class="card-arrow" aria-hidden="true">${icon("upRight")}</span>
      </div>
    </article>`,
          ]
        : [],
  );
  return cards.length
    ? `<section class="catalog-collaborations" aria-labelledby="collaborations-title">
    <h2 id="collaborations-title">Colaborações</h2>
    ${cards.join("")}
  </section>`
    : "";
}

export function projectsPage(items: Project[]) {
  const body = `<div class="shell catalog">
    <a class="text-link breadcrumb" href="/">${icon("back")} Início</a>
    <header class="page-intro">
      <h1>Projetos<span>.</span></h1>
      <p>Aplicações práticas em dados e projetos de desenvolvimento de produto.</p>
    </header>
    <div class="filters" data-filters hidden aria-label="Filtrar por categoria" role="group">
      <button class="filter" type="button" data-filter="" aria-pressed="true">Todos</button>
      ${Object.entries(categories)
        .map(
          ([key, label]) =>
            `<button class="filter" type="button" data-filter="${key}" aria-pressed="false">${label}</button>`,
        )
        .join("")}
    </div>
    <p class="sr-only" role="status" data-filter-status></p>
    <div class="catalog-grid">${items.map((item) => projectCard(item, "h2")).join("")}</div>
    <div class="empty-state" data-empty hidden>
      <p>Nenhum projeto publicado nesta categoria.</p>
      <button class="button" type="button" data-reset>Ver todos os projetos ${icon("arrow")}</button>
    </div>
    ${projectCollaborations()}
  </div>`;
  return layout(
    {
      title: "Projetos",
      summary:
        "Conheça os projetos de Ariane Rocha em software, análise de dados, BI e produtos digitais.",
      path: "/projetos/",
      active: "projects",
    },
    body,
  );
}

const sectionText = (title: string, value?: string) =>
  value
    ? `<section class="detail-section"><h2>${title}</h2><p>${h(value)}</p></section>`
    : "";
const sectionList = (title: string, values?: string[]) =>
  values
    ? `<section class="detail-section"><h2>${title}</h2><ul>${values.map((item) => `<li>${h(item)}</li>`).join("")}</ul></section>`
    : "";

function projectBreakdown(breakdown: Project["breakdown"]) {
  if (!breakdown) return "";
  const total = breakdown.entries.reduce((sum, { count }) => sum + count, 0);
  return `<section class="detail-section" aria-labelledby="breakdown-heading">
    <h2 id="breakdown-heading">${h(breakdown.title)}</h2>
    <figure class="project-breakdown">
      <figcaption>${h(breakdown.description)} <strong>${total} registros no total.</strong></figcaption>
      <ul>${breakdown.entries
        .map(
          ({ label, count }) => `<li>
        <span>${h(label)}</span>
        <meter min="0" max="${total}" value="${count}" aria-hidden="true"></meter>
        <strong>${count}</strong>
      </li>`,
        )
        .join("")}</ul>
    </figure>
  </section>`;
}

export function projectPage(project: Project) {
  const path = projectPath(project.slug);
  const source = projectSource(project);
  const links = [
    ["Demonstração", project.demo],
    ["Documentação", project.documentation],
  ] as const;
  const externalLinks = links.flatMap(([label, url]) =>
    url
      ? [`<a class="button" href="${h(url)}">${label} ${icon("upRight")}</a>`]
      : [],
  );
  const body = `<article class="shell project-detail">
    <a class="text-link breadcrumb" href="/projetos/">${icon("back")} Todos os projetos</a>
    <header class="page-intro detail-intro">
      <p class="project-label">${project.categories.map((category) => categories[category]).join(" / ")}</p>
      <h1>${h(project.title)}</h1>
      <p>${h(project.introduction)}</p>
      ${source ? `<div class="button-row">${source}</div>` : ""}
    </header>
    <div class="detail-meta">
      <p class="status"><span></span>${h(project.status)}</p>
      ${project.participation ? `<p>${h(project.participation)}</p>` : ""}
      ${project.period ? `<p>${h(project.period)}</p>` : ""}
    </div>
    ${project.example === "sales-dashboard" ? salesDashboard() : visual(project)}
    <div class="detail-body">
      ${sectionText("Contexto", project.context)}
      ${sectionText("Problema de negócio", project.problem)}
      ${sectionText("Abordagem", project.solution)}
      ${project.example === "sales-sql" ? sqlExample() : ""}
      ${projectBreakdown(project.breakdown)}
      ${sectionText("Modelo de negócio", project.model)}
      ${sectionList("Minhas contribuições", project.contributions)}
      ${sectionList("Tecnologias e práticas", project.technologies)}
      ${sectionList("Funcionalidades implementadas", project.implemented)}
      ${
        project.planned
          ? `<section class="detail-section"><h2>Escopo planejado</h2>
        <div class="scope-grid">${project.planned.map(({ title, items }) => `<div><h3>${h(title)}</h3><ul>${items.map((item) => `<li>${h(item)}</li>`).join("")}</ul></div>`).join("")}</div>
      </section>`
          : ""
      }
      ${sectionList("Desafios técnicos", project.challenges)}
      ${sectionList("Resultados", project.results)}
      ${sectionList("Aprendizados", project.learnings)}
      ${sectionText("Perspectivas futuras", project.next)}
      ${project.example === "portfolio" ? portfolioExamples() : ""}
      ${externalLinks.length ? `<div class="button-row">${externalLinks.join("")}</div>` : ""}
    </div>
  </article>`;
  return layout(
    {
      title: project.title,
      summary: project.summary,
      path,
      active: "projects",
      ...(project.image ? { image: project.image } : {}),
      structured: {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        url: site.url + path,
        description: project.summary,
        inLanguage: site.language,
      },
    },
    body,
  );
}
