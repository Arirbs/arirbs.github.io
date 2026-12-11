import { readFileSync } from "node:fs";
import {
  salesDataPath,
  salesPayments,
  salesProducts,
  salesTotal,
} from "../content/sales-demo.ts";
import { projectPath } from "../content/site.ts";
import { escapeHtml as h } from "./html.ts";
import { icon } from "./icons.ts";

const sqlPath = "/assets/consulta-vendas.sql";
const sql = readFileSync(
  new URL("../../public/assets/consulta-vendas.sql", import.meta.url),
  "utf8",
);

export function salesDashboard() {
  const leader = salesProducts[0];
  return `<section id="painel-vendas" class="sales-demo" data-sales-demo aria-labelledby="sales-title">
    <div class="sales-intro">
      <h2 id="sales-title">Painel de vendas<span>.</span></h2>
      <p>Explore quantos registros cada produto teve por forma de pagamento. A demonstração usa dados agregados de exemplo.</p>
    </div>
    <div class="sales-filters" data-sales-filters hidden>
      <div><label for="sales-product">Produto</label>
        <select id="sales-product" data-sales-product>
          <option value="">Todos os produtos</option>
          ${salesProducts.map(({ name }) => `<option value="${h(name)}">${h(name)}</option>`).join("")}
        </select>
      </div>
      <div><label for="sales-payment">Forma de pagamento</label>
        <select id="sales-payment" data-sales-payment>
          <option value="">Todas as formas</option>
          ${salesPayments.map((payment, index) => `<option value="${index}">${h(payment)}</option>`).join("")}
        </select>
      </div>
      <button type="button" class="button" data-sales-reset>Limpar filtros</button>
    </div>
    <p class="sr-only" role="status" aria-atomic="true" data-sales-status></p>
    <dl class="sales-metrics">
      <div><dt>Registros no recorte</dt><dd data-sales-total>${salesTotal}</dd></div>
      <div><dt>Produtos com registros</dt><dd data-sales-count>${salesProducts.length}</dd></div>
      <div><dt>Maior contagem por produto</dt><dd data-sales-leading>${leader?.total ?? 0}</dd></div>
    </dl>
    <figure class="sales-chart" aria-labelledby="sales-chart-title">
      <figcaption id="sales-chart-title">Registros por produto</figcaption>
      <ul data-sales-list aria-label="Contagem por produto">${salesProducts
        .map(
          ({
            name,
            total,
            quantities,
          }) => `<li data-sales-row data-product="${h(name)}" data-quantities="${quantities.join(",")}">
        <span>${h(name)}</span>
        <meter min="0" max="${leader?.total ?? 1}" value="${total}" aria-hidden="true"></meter>
        <strong>${total}</strong>
      </li>`,
        )
        .join("")}</ul>
      <p data-sales-empty hidden>Nenhum registro para esta combinação de filtros.</p>
    </figure>
    <details class="demo-notes">
      <summary>Como reproduzir no Power BI</summary>
      <ol>
        <li>Em <strong>Obter dados → Texto/CSV</strong>, importe o CSV agregado com o nome <strong>vendas-agregadas</strong>. Defina <code>registros</code> como número inteiro.</li>
        <li>Crie a medida <code>Registros = SUM('vendas-agregadas'[registros])</code>. Cada linha do CSV já é uma contagem por combinação de produto e pagamento.</li>
        <li>Use <code>produto</code> no eixo de um gráfico de barras e a medida <strong>Registros</strong> como valor. Adicione segmentações por produto e pagamento.</li>
      </ol>
    </details>
    <details class="demo-notes">
      <summary>Caso de QA · filtros combinados</summary>
      <p id="caso-de-qa">A regra é somar os registros que atendem aos dois filtros. A opção <strong>Limpar filtros</strong> deve restaurar a visão geral.</p>
      <ol>
        <li>Abra o painel. O total inicial deve ser <strong>200 registros em 5 produtos</strong>.</li>
        <li>Selecione <strong>Janela</strong> e <strong>Pix</strong>. O gráfico deve mostrar somente Janela, com <strong>11 registros</strong>.</li>
        <li>Limpe os filtros. O painel deve voltar aos 200 registros e aos 5 produtos.</li>
      </ol>
    </details>
    <div class="button-row"><a class="button" href="${salesDataPath}" download>Baixar CSV agregado ${icon("down")}</a></div>
  </section>`;
}

export function sqlExample() {
  return `<section class="detail-section" id="exemplo-sql" aria-labelledby="sql-example-title">
    <h2 id="sql-example-title">Exemplo SQL · vendas confirmadas</h2>
    <p>Quantas vendas pagas via Pix foram confirmadas por produto? A base fictícia inclui eventos repetidos para a mesma venda. A condição <code>EXISTS</code> verifica se há confirmação sem multiplicar as linhas de venda.</p>
    <details class="demo-notes sql-example" open>
      <summary>Consulta executável em SQLite</summary>
      <pre tabindex="0" aria-label="Código SQL"><code>${h(sql.trimEnd())}</code></pre>
    </details>
    <table class="sql-results">
      <caption>Resultado esperado na base de exemplo</caption>
      <thead><tr><th scope="col">Produto</th><th scope="col">Vendas confirmadas</th></tr></thead>
      <tbody><tr><th scope="row">Janela</th><td>2</td></tr><tr><th scope="row">Espelho</th><td>1</td></tr></tbody>
    </table>
    <p class="button-row"><a class="button" href="${sqlPath}" download>Baixar consulta SQL ${icon("down")}</a></p>
  </section>`;
}

export function portfolioExamples() {
  const analysis = projectPath("analise-e-visualizacao-de-dados");
  const sql = projectPath("consultas-e-analise-com-sql");
  return `<section class="detail-section" aria-labelledby="portfolio-examples">
    <h2 id="portfolio-examples">Veja o site em ação</h2>
    <div class="button-row">
      <a class="button" href="${analysis}#painel-vendas">Explorar painel de vendas ${icon("arrow")}</a>
      <a class="button" href="${analysis}#caso-de-qa">Ver caso de QA ${icon("arrow")}</a>
      <a class="button" href="${sql}#exemplo-sql">Ver consulta SQL ${icon("arrow")}</a>
    </div>
  </section>`;
}
