import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { portfolio } from "../src/content/portfolio.ts";
import { projectPath, site } from "../src/content/site.ts";

const projects = portfolio.projects.filter((project) => project.public);
const paths = [
  "/",
  "/projetos/",
  ...projects.map((project) => projectPath(project.slug)),
  "/pagina-ausente/",
];

test("home, navegação desktop, experiência e contatos confirmados", async ({
  page,
  request,
}) => {
  const response = await page.goto("/");
  expect(response?.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Ariane Rocha.",
  );
  await expect(
    page.getByRole("img", { name: /retrato profissional/i }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Conhecer projetos" }).click();
  await expect(page).toHaveURL(/#projetos$/);
  await expect(page.locator("#projetos article")).toHaveCount(4);
  const footer = page.getByRole("navigation", { name: "Rodapé" });
  await expect(
    footer.getByRole("link", { name: "Código-fonte", exact: true }),
  ).toHaveAttribute("href", site.repository);
  await expect(
    footer.getByRole("link", { name: "GitHub", exact: true }),
  ).toHaveAttribute("href", portfolio.profile.github);
  await expect(page.locator("#projetos")).not.toContainText(
    "Plataforma Digital para o Setor Gastronômico",
  );
  await expect(page.locator("#trajetoria")).toContainText(
    "Plataforma Digital para o Setor Gastronômico",
  );
  const career = page.locator("#trajetoria");
  const education = career.getByRole("region", { name: "Formação acadêmica" });
  await expect(education).toContainText("FMU");
  await expect(education).toContainText("Ciências da Computação");
  const experience = career.getByRole("region", {
    name: "Experiência",
    exact: true,
  });
  const dlp = experience.getByRole("listitem").filter({
    has: page.getByRole("heading", {
      name: "Analista de Sistemas Júnior",
      exact: true,
    }),
  });
  await expect(dlp).toContainText("DLP Technologies");
  await expect(dlp).toContainText("Atual · 1 ano");
  await expect(dlp).toContainText("desenvolvimento de software sob encomenda");
  await expect(dlp).toContainText("treinamento em informática");
  await expect(dlp.locator("ul > li")).toHaveCount(3);
  await expect(dlp).toContainText("documentação de requisitos");
  await expect(dlp).toContainText("retestes após ajustes");
  await expect(dlp).toContainText("indicadores ou relatórios");
  await expect(experience).toContainText("Prefeitura Municipal de Juquitiba");
  await expect(experience).toContainText("Estágio · 2024");
  const current = career.getByRole("region", { name: "Projeto atual" });
  await expect(current).toContainText("Em desenvolvimento — fase de testes");
  await expect(
    current.getByRole("link", { name: "Conhecer projeto" }),
  ).toHaveAttribute(
    "href",
    projectPath("plataforma-saas-de-gestao-empresarial"),
  );
  await expect(page.locator("#certificacoes li")).toHaveCount(11);
  await expect(page.locator("#certificacoes")).toContainText(
    "Fundação Bradesco · Escola Virtual · 14 de maio de 2025 · 4 h",
  );
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Projetos" })
    .click();
  await expect(page).toHaveURL(/\/projetos\/$/);
  const collaborations = page.getByRole("region", { name: "Colaborações" });
  await expect(collaborations).toContainText(
    "Participação em projeto colaborativo encerrado",
  );
  await expect(collaborations).toContainText(
    "Código-fonte não disponibilizado — projeto colaborativo",
  );
  await expect(
    collaborations.getByRole("link", { name: "Ver código-fonte" }),
  ).toHaveCount(0);
  await collaborations
    .getByRole("link", { name: "Plataforma Digital para o Setor Gastronômico" })
    .click();
  await expect(page).toHaveURL(
    /#experiencia-plataforma-digital-setor-gastronomico$/,
  );
  await expect(
    page.locator("#experiencia-plataforma-digital-setor-gastronomico"),
  ).toContainText("Análise de requisitos");
  await page.locator(".header-contact").click();
  await expect(page).toHaveURL(/#contato$/);
  await expect(
    page.locator("#inicio").getByRole("link", { name: "GitHub" }),
  ).toHaveAttribute("href", portfolio.profile.github);

  if (portfolio.profile.resume) {
    await expect(
      page.getByRole("link", { name: "Visualizar currículo (PDF)" }),
    ).toHaveAttribute("href", portfolio.profile.resume);
    const download = page.waitForEvent("download");
    await page.getByRole("link", { name: "Baixar currículo" }).click();
    expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
    expect(
      (await request.get(portfolio.profile.resume)).headers()["content-type"],
    ).toBe("application/pdf");
  } else {
    await expect(page.getByRole("link", { name: /currículo/i })).toHaveCount(0);
  }
  for (const [name, url] of [
    ["LinkedIn", portfolio.profile.linkedin],
    ["E-mail", portfolio.profile.email],
  ] as const) {
    const link = page.locator("#contato").getByRole("link", { name });
    if (url)
      await expect(link).toHaveAttribute(
        "href",
        name === "E-mail" ? `mailto:${url}` : url,
      );
    else await expect(link).toHaveCount(0);
  }
});

test("filtros, URL compartilhável, categorias múltiplas, histórico e resultados vazios", async ({
  page,
}) => {
  await page.goto("/projetos/?categoria=bi");
  const visible = page.locator(".catalog-grid article:visible");
  await expect(visible).toHaveCount(1);
  await expect(visible.first()).toContainText(
    "Análise e visualização de dados",
  );
  await page.getByRole("button", { name: "Dados", exact: true }).click();
  await expect(visible).toHaveCount(3);
  await expect(page).toHaveURL(/categoria=dados/);
  await page.goBack();
  await expect(
    page.getByRole("button", { name: "BI", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Desenvolvimento" }).click();
  await expect(visible).toHaveCount(2);
  await expect(
    visible.getByRole("link", { name: "Este portfólio" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "SaaS" }).click();
  await expect(visible.first()).toContainText(
    "Plataforma SaaS de Gestão Empresarial",
  );
  for (const label of ["IA", "Automação"]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(
      page.getByText("Nenhum projeto publicado nesta categoria."),
    ).toBeVisible();
    await expect(visible).toHaveCount(0);
  }
  await page.getByRole("button", { name: "Ver todos os projetos" }).click();
  await expect(visible).toHaveCount(5);
  await expect(
    page.getByRole("button", { name: "Todos", exact: true }),
  ).toBeFocused();
});

test("rotas diretas dos projetos, metadados, escopo planejado e 404", async ({
  page,
  request,
}) => {
  for (const project of projects) {
    const path = projectPath(project.slug);
    expect((await page.goto(path))?.status()).toBe(200);
    expect(
      (await request.get(path.slice(0, -1), { maxRedirects: 0 })).status(),
    ).toBe(308);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      project.title,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${path}$`),
    );
    await expect(
      page.getByRole("link", { name: "Todos os projetos" }),
    ).toHaveAttribute("href", "/projetos/");
    if (project.breakdown) {
      const chart = page.getByRole("region", { name: project.breakdown.title });
      await expect(chart).toContainText("200 registros no total");
      await expect(chart.locator("li")).toHaveText([
        "Cartão 56",
        "Dinheiro 50",
        "Pix 49",
        "Boleto 45",
      ]);
    }
    if (project.planned) {
      await expect(
        page.getByRole("heading", { name: "Escopo planejado" }),
      ).toBeVisible();
      await expect(page.getByText(/fase de testes/)).toBeVisible();
      await expect(page.getByText("Ilustração conceitual")).toBeVisible();
      await expect(
        page.getByRole("heading", { name: "Funcionalidades implementadas" }),
      ).toHaveCount(0);
    }
  }
  expect((await page.goto("/pagina-ausente/"))?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /página não encontrada/i }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar ao início" }).click();
  await expect(page).toHaveURL(/\/$/);
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    projectPath(projects[0]?.slug ?? ""),
  );
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
});

test("tema inicial do sistema, persistência e movimento reduzido", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  const root = page.locator("html");
  const toggle = page.getByRole("button", { name: "Alternar tema" });
  await expect(root).toHaveCSS("color-scheme", "dark");
  await expect(root).toHaveCSS("scroll-behavior", "auto");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(root).toHaveCSS("color-scheme", "light");
  await page.reload();
  await expect(root).toHaveCSS("color-scheme", "light");
  await toggle.click();
  await page.goto("/projetos/");
  await expect(root).toHaveCSS("color-scheme", "dark");
});

test("menu mobile, teclado e link de salto", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(
    page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Início" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Projetos" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Projetos" })
    .click();
  await expect(page).toHaveURL(/\/projetos\/$/);
});

test("fallback sem JavaScript mantém navegação e projetos acessíveis", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 812 },
  });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3020/");
    await expect(
      page.getByRole("navigation", { name: "Navegação principal" }),
    ).toBeVisible();
    await page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Projetos" })
      .click();
    await expect(page.locator(".catalog-grid article:visible")).toHaveCount(5);
  } finally {
    await context.close();
  }
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`WCAG 2.2 AA automatizada em todas as páginas e menu aberto, tema ${colorScheme}`, async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    for (const path of paths) {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map(({ id, nodes }) => ({
          id,
          elements: nodes.map((node) => node.target),
        })),
        path,
      ).toEqual([]);
    }
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`layout sem overflow ou falhas de recursos em ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      const expected404 =
        page.url().endsWith("/pagina-ausente/") &&
        message
          .text()
          .startsWith(
            "Failed to load resource: the server responded with a status of 404",
          );
      if (message.type() === "error" && !expected404)
        errors.push(message.text());
    });
    page.on("response", (response) => {
      if (
        response.status() >= 400 &&
        (response.status() !== 404 ||
          !response.url().endsWith("/pagina-ausente/"))
      ) {
        errors.push(`HTTP ${response.status()} ${response.url()}`);
      }
    });
    page.on("requestfailed", (request) => {
      if (request.failure()?.errorText !== "net::ERR_ABORTED")
        errors.push(request.url());
    });
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBeLessThanOrEqual(width);
      expect(
        await page.evaluate(
          () => document.querySelector("h1")?.scrollWidth ?? 0,
        ),
        path,
      ).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
  });
}

test("painel de vendas aplica e limpa filtros combinados", async ({
  page,
  request,
}) => {
  await page.goto(projectPath("analise-e-visualizacao-de-dados"));
  const dashboard = page.getByRole("region", { name: "Painel de vendas." });
  const total = dashboard.locator("[data-sales-total]");
  const products = dashboard.locator("[data-sales-count]");
  const rows = dashboard.locator("[data-sales-row]:visible");
  const product = dashboard.getByLabel("Produto", { exact: true });
  const payment = dashboard.getByLabel("Forma de pagamento", { exact: true });
  await expect(total).toHaveText("200");
  await expect(products).toHaveText("5");
  await expect(rows.first()).toHaveAttribute("data-product", "Janela");
  await expect(rows.first().locator("strong")).toHaveText("45");

  await payment.selectOption({ label: "Pix" });
  await expect(total).toHaveText("49");
  await expect(products).toHaveText("5");
  await expect(rows.first()).toHaveAttribute("data-product", "Vidro Temperado");
  await expect(rows.first().locator("strong")).toHaveText("13");

  await product.selectOption({ label: "Janela" });
  await expect(total).toHaveText("11");
  await expect(products).toHaveText("1");
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toHaveAttribute("data-product", "Janela");
  await expect(rows.first().locator("strong")).toHaveText("11");
  await expect(dashboard.getByRole("status")).toContainText(
    "Total de registros no recorte — 11.",
  );

  await dashboard.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(total).toHaveText("200");
  await expect(products).toHaveText("5");
  await expect(product).toHaveValue("");
  await expect(payment).toHaveValue("");

  const csv = await request.get("/assets/vendas-agregadas.csv");
  expect(csv.ok()).toBeTruthy();
  expect(await csv.text()).toMatch(/^produto,pagamento,registros\n/);

  await page.goto(projectPath("consultas-e-analise-com-sql"));
  await expect(
    page.getByRole("region", { name: /exemplo sql/i }),
  ).toContainText("EXISTS");
  await expect(
    page.getByRole("link", { name: "Baixar consulta SQL" }),
  ).toHaveAttribute("href", "/assets/consulta-vendas.sql");
});

test("o estudo de caso do portfólio abre referências e demonstrações", async ({
  page,
}) => {
  await page.goto("/projetos/");
  const cardSource = page
    .locator(".project-card")
    .filter({ has: page.getByRole("heading", { name: "Este portfólio" }) })
    .getByRole("link", { name: "Ver código-fonte" });
  await expect(cardSource).toHaveAttribute("href", site.repository);
  await cardSource.click({ trial: true });
  await page.getByRole("link", { name: "Este portfólio", exact: true }).click();
  await expect(page).toHaveURL(/\/projetos\/este-portfolio\/$/);
  const sourceLink = page
    .locator(".detail-intro")
    .getByRole("link", { name: "Ver código-fonte" });
  await expect(sourceLink).toBeVisible();
  await expect(sourceLink).toHaveAttribute("href", site.repository);
  await expect(sourceLink).toHaveAttribute("rel", "noreferrer");
  const examples = page.getByRole("region", { name: "Veja o site em ação" });
  await expect(
    examples.getByRole("link", { name: "Explorar painel de vendas" }),
  ).toHaveAttribute(
    "href",
    "/projetos/analise-e-visualizacao-de-dados/#painel-vendas",
  );
  await expect(
    examples.getByRole("link", { name: "Ver consulta SQL" }),
  ).toHaveAttribute(
    "href",
    "/projetos/consultas-e-analise-com-sql/#exemplo-sql",
  );
  await examples.getByRole("link", { name: "Ver caso de QA" }).click();
  await expect(page).toHaveURL(/#caso-de-qa$/);
  await expect(page.locator("#caso-de-qa")).toBeVisible();
});

test("o SaaS mostra o aviso sem expor um link de código-fonte", async ({
  page,
}) => {
  const note = "Código-fonte privado — projeto comercial em desenvolvimento";
  for (const path of ["/", "/projetos/"]) {
    await page.goto(path);
    const card = page.locator(".project-featured");
    await expect(card.getByText(note)).toBeVisible();
    await expect(
      card.getByRole("link", { name: "Ver código-fonte" }),
    ).toHaveCount(0);
  }
  await page.goto(projectPath("plataforma-saas-de-gestao-empresarial"));
  const detail = page.locator(".project-detail");
  await expect(detail.getByText(note)).toBeVisible();
  await expect(
    detail.getByRole("link", { name: "Ver código-fonte" }),
  ).toHaveCount(0);
});
