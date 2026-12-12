import { portfolio } from "../content/portfolio.ts";
import type { Project } from "../content/schema.ts";
import { projectPath, site } from "../content/site.ts";
import { escapeHtml as h } from "./html.ts";
import { icon } from "./icons.ts";
import { layout } from "./layout.ts";
import { projectCard } from "./projects.ts";

const { profile } = portfolio;

function portrait() {
  if (!profile.portrait) return "";
  const { src, small, width, height, alt } = profile.portrait;
  return `<figure class="portrait-stage">
    <div class="portrait-field" aria-hidden="true"><i></i><i></i><i></i><i></i><span class="portrait-axis"></span></div>
    <div class="portrait-frame">
      <img src="${h(src)}" alt="${h(alt)}" width="${width}" height="${height}"${small ? ` srcset="${h(small)} 192w, ${h(src)} ${width}w" sizes="(min-width: 62rem) 290px, 57vw"` : ""} fetchpriority="high" decoding="async">
    </div>
    <span class="portrait-star" aria-hidden="true">${icon("spark")}</span>
  </figure>`;
}

function contactLinks(location: "hero" | "contact") {
  return [
    location === "hero" || !profile.linkedin
      ? `<a class="text-link" href="${h(profile.github)}">${icon("github")} GitHub ${icon("upRight")}</a>`
      : "",
    profile.linkedin
      ? `<a class="${location === "contact" ? "button button-primary" : "text-link"}" href="${h(profile.linkedin)}">${icon("linkedin")} LinkedIn ${icon("upRight")}</a>`
      : "",
    profile.email
      ? `<a class="text-link" href="mailto:${h(profile.email)}">${icon("mail")} E-mail ${icon("upRight")}</a>`
      : "",
  ].join("");
}

function hero() {
  return `<section class="shell hero${profile.portrait ? " has-portrait" : ""}" id="inicio" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> Portfólio profissional</p>
      <h1 id="hero-title">${h(profile.name)}<span>.</span></h1>
      <p class="hero-position">${h(profile.position)}</p>
      <p class="hero-description">${h(profile.tagline)}</p>
      <div class="button-row hero-buttons">
        <a class="button button-primary" href="#projetos">Conhecer projetos ${icon("arrow")}</a>
        ${profile.resume ? `<a class="button" href="#curriculo">Ver currículo ${icon("file")}</a>` : `<a class="button" href="#sobre">Sobre mim ${icon("down")}</a>`}
      </div>
      <div class="hero-links">${contactLinks("hero")}</div>
    </div>
    ${portrait()}
  </section>
  <div class="shell areas"><ul aria-label="Áreas de atuação">
    ${portfolio.areas.map(({ title, icon: symbol }) => `<li>${icon(symbol)}<span>${h(title)}</span></li>`).join("")}
  </ul></div>`;
}

function selectedProjects(projects: Project[]) {
  const featured = projects.find((project) => project.featured);
  const secondary = projects.filter((project) => !project.featured).slice(0, 3);
  return `<section class="shell section section-projects" id="projetos" aria-labelledby="selected-title">
    <span id="projects" class="anchor" aria-hidden="true"></span>
    <div class="section-heading">
      <h2 id="selected-title">Projetos selecionados<span>.</span></h2>
      <a class="text-link section-link" href="/projetos/">Ver todos os projetos ${icon("upRight")}</a>
    </div>
    ${featured ? projectCard(featured, "h3") : ""}
    ${secondary.length ? `<div class="selected-grid">${secondary.map((project) => projectCard(project, "h3")).join("")}</div>` : ""}
  </section>`;
}

function about() {
  return `<section class="band" id="sobre" aria-labelledby="about-title">
    <span id="about" class="anchor" aria-hidden="true"></span>
    <div class="shell section about">
      <div>
        <p class="eyebrow"><span></span> Sobre mim</p>
        <h2 id="about-title">Tecnologia com<br>visão de negócio<span>.</span></h2>
      </div>
      <div class="about-copy">${profile.biography.map((paragraph) => `<p>${h(paragraph)}</p>`).join("")}</div>
    </div>
  </section>`;
}

function skills() {
  const labels = {
    applied: "Prática em projetos",
    learning: "Em desenvolvimento",
    interests: "Interesses",
  } as const;
  return `<section class="shell section" id="competencias" aria-labelledby="skills-title">
    <span id="skills" class="anchor" aria-hidden="true"></span>
    <div class="section-heading"><h2 id="skills-title">Competências<span>.</span></h2></div>
    <dl class="skill-list">${portfolio.skills
      .map(
        (skill) => `<div class="skill-row">
      <dt lang="en">${h(skill.title)}</dt>
      <dd>${Object.entries(labels)
        .map(([key, label]) => {
          const values = skill[key as keyof typeof labels];
          return values
            ? `<p><strong>${label}</strong> ${values.map(h).join(" · ")}</p>`
            : "";
        })
        .join("")}</dd>
    </div>`,
      )
      .join("")}</dl>
  </section>`;
}

function career() {
  const { experiences, certificates, education, projects } = portfolio;
  const currentProjects = projects.filter((project) => project.showInCareer);
  return `<section class="band" id="trajetoria" aria-labelledby="career-title">
  <div class="shell section career">
    <div><h2 id="career-title">Trajetória<span>.</span></h2></div>
    <div class="career-content">
      ${
        currentProjects.length
          ? `<section aria-labelledby="current-project-title">
        <h3 id="current-project-title">Projeto atual</h3>
        <ol class="timeline">${currentProjects
          .map(
            (project) => `<li>
          <p class="project-label">${h(project.status)}</p>
          <h4>${h(project.title)}</h4>
          <p>${h(project.summary)}</p>
          <a class="text-link" href="${projectPath(project.slug)}">Conhecer projeto ${icon("arrow")}</a>
        </li>`,
          )
          .join("")}</ol>
      </section>`
          : ""
      }
      ${
        experiences.length
          ? `<section aria-labelledby="experience-title">
        <h3 id="experience-title">Experiência</h3>
        <ol class="timeline">${experiences
          .map(
            (
              item,
            ) => `<li${item.catalogSlug ? ` id="experiencia-${h(item.catalogSlug)}"` : ""}>
          <p class="project-label">${h(item.kind)}${item.period ? ` <span>· ${h(item.period)}</span>` : ""}</p>
          <h4>${h(item.title)}</h4>
          ${item.organization ? `<p>${h(item.organization)}</p>` : ""}
          <p>${h(item.summary)}</p>
          ${item.sourceNote ? `<p class="project-source-note">${h(item.sourceNote)}</p>` : ""}
          ${item.contributions ? `<ul>${item.contributions.map((entry) => `<li>${h(entry)}</li>`).join("")}</ul>` : ""}
        </li>`,
          )
          .join("")}</ol>
      </section>`
          : ""
      }
      ${
        education.length
          ? `<section aria-labelledby="education-title">
        <h3 id="education-title">Formação acadêmica</h3>
        <ul class="credential-list">${education.map((item) => `<li><div><p>${h(item.institution)}</p><h4>${h(item.title)}</h4>${item.period ? `<p>${h(item.period)}</p>` : ""}</div></li>`).join("")}</ul>
      </section>`
          : ""
      }
      ${
        certificates.length
          ? `<section id="certificacoes" aria-labelledby="certificates-title">
        <span id="certifications" class="anchor" aria-hidden="true"></span>
        <h3 id="certificates-title">Cursos e certificações</h3>
        <ul class="credential-list">${certificates
          .map(
            (item) => `<li>
          <span class="credential-icon">${icon("award")}</span>
          <div><p>${h(item.issuer)} · ${h(item.period)}${item.hours ? ` · ${item.hours} h` : ""}</p><h4${item.language ? ` lang="${item.language}"` : ""}>${h(item.title)}</h4>
          ${item.code ? `<p>Código da credencial ${h(item.code)}</p>` : ""}
          ${item.skills ? `<p>${item.skills.map(h).join(" · ")}</p>` : ""}
          ${item.credential ? `<a class="text-link" href="${h(item.credential)}">Ver credencial ${icon("upRight")}</a>` : ""}</div>
        </li>`,
          )
          .join("")}</ul>
      </section>`
          : ""
      }
    </div>
  </div></section>`;
}

function contact() {
  return `<section class="shell section" id="contato" aria-labelledby="contact-title">
    <span id="contact" class="anchor" aria-hidden="true"></span>
    <div class="contact-panel">
      <div><p class="eyebrow"><span></span> Contato</p><h2 id="contact-title">Vamos conversar<span>?</span></h2>
      <p>Estou aberta a oportunidades e colaborações em tecnologia.</p></div>
      <div class="contact-links">${contactLinks("contact")}</div>
    </div>
  </section>`;
}

function resume() {
  return profile.resume
    ? `<section class="shell section" id="curriculo"><h2>Currículo<span>.</span></h2>
    <div class="button-row"><a class="button button-primary" href="${h(profile.resume)}">Visualizar currículo (PDF) ${icon("file")}</a>
    <a class="button" href="${h(profile.resume)}" download>Baixar currículo ${icon("down")}</a></div></section>`
    : "";
}

export function homePage(projects: Project[]) {
  const personUrl = `${site.url}/#ariane-rocha`;
  return layout(
    {
      title: `${profile.name} | Tecnologia, Software, Dados e IA`,
      summary: site.description,
      path: "/",
      active: "home",
      structured: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: `${site.url}/`,
            name: profile.name,
            inLanguage: site.language,
          },
          {
            "@type": "ProfilePage",
            url: `${site.url}/`,
            inLanguage: site.language,
            mainEntity: { "@id": personUrl },
          },
          {
            "@type": "Person",
            "@id": personUrl,
            name: profile.name,
            url: `${site.url}/`,
            sameAs: [
              profile.github,
              ...(profile.linkedin ? [profile.linkedin] : []),
            ],
            ...(profile.portrait
              ? { image: site.url + profile.portrait.src }
              : {}),
          },
        ],
      },
    },
    hero() +
      selectedProjects(projects) +
      about() +
      skills() +
      career() +
      resume() +
      contact(),
  );
}
