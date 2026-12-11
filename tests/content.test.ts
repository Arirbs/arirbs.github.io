import assert from "node:assert/strict";
import test from "node:test";
import { escapeHtml, safeJson } from "../src/components/html.ts";
import { portfolio } from "../src/content/portfolio.ts";
import { portfolioSchema, publicUrl } from "../src/content/schema.ts";
import { projectPath } from "../src/content/site.ts";

test("preserva os três projetos legados e destaca o SaaS em testes", () => {
  assert.deepEqual(
    portfolio.projects
      .filter((item) => item.public)
      .slice(0, 4)
      .map((item) => projectPath(item.slug)),
    [
      "/projetos/plataforma-saas-de-gestao-empresarial/",
      "/projetos/analise-e-visualizacao-de-dados/",
      "/projetos/analise-exploratoria-com-python/",
      "/projetos/consultas-e-analise-com-sql/",
    ],
  );
  const featured = portfolio.projects.find((project) => project.featured);
  assert.ok(featured);
  assert.equal(featured.status, "Em desenvolvimento — fase de testes");
  assert.equal(featured.planned?.length, 3);
  assert.equal(featured.implemented, undefined);
  assert.equal(featured.results, undefined);
});

test("rejeita identificadores duplicados, categorias inválidas e destaques privados", () => {
  const [featured, second] = portfolio.projects;
  assert.ok(featured && second);
  for (const projects of [
    [featured, { ...second, slug: featured.slug }],
    [{ ...featured, categories: ["dados", "dados"] }],
    [{ ...featured, categories: ["inexistente"] }],
    [{ ...featured, public: false }],
    [featured, { ...second, featured: true }],
  ]) {
    assert.equal(
      portfolioSchema.safeParse({ ...portfolio, projects }).success,
      false,
    );
  }
});

test("rejeita links sem HTTPS, placeholders e caminhos que saem de assets", () => {
  for (const url of [
    "javascript:void(0)",
    "//github.com",
    "https://bad@example.com/",
    "https://github.com:9999/",
  ]) {
    assert.equal(publicUrl.safeParse(url).success, false);
  }
  assert.equal(publicUrl.safeParse(portfolio.profile.github).success, true);
  for (const profile of [
    { ...portfolio.profile, email: "contact@example.com" },
    { ...portfolio.profile, resume: "/assets/../segredo.pdf" },
    { ...portfolio.profile, resume: "/assets/curriculo.html" },
  ]) {
    assert.equal(
      portfolioSchema.safeParse({ ...portfolio, profile }).success,
      false,
    );
  }
});

test("escapa conteúdo dinâmico em HTML e JSON-LD", () => {
  const value = '</script><a href="&">\'';
  assert.equal(
    escapeHtml(value),
    "&lt;/script&gt;&lt;a href=&quot;&amp;&quot;&gt;&#39;",
  );
  assert.ok(!safeJson({ value }).includes("<"));
  assert.deepEqual(JSON.parse(safeJson({ value })), { value });
});

test("a consulta SQLite conta cada venda confirmada uma vez", async () => {
  const { readFile } = await import("node:fs/promises");
  const { DatabaseSync } = await import("node:sqlite");
  const sql = await readFile(
    new URL("../public/assets/consulta-vendas.sql", import.meta.url),
    "utf8",
  );
  const database = new DatabaseSync(":memory:");
  try {
    const rows = database
      .prepare(sql)
      .all()
      .map((row) => ({ ...row }));
    assert.deepEqual(rows, [
      { produto: "Janela", vendas_confirmadas: 2 },
      { produto: "Espelho", vendas_confirmadas: 1 },
    ]);
  } finally {
    database.close();
  }
});
