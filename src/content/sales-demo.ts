import { readFileSync } from "node:fs";

const filename = "vendas-agregadas.csv";
export const salesDataPath = `/assets/${filename}`;
const csv = readFileSync(
  new URL(`../../public/assets/${filename}`, import.meta.url),
  "utf8",
);
const [header, ...records] = csv.trim().split(/\r?\n/);
if (header !== "produto,pagamento,registros")
  throw new Error("Cabeçalho inválido no CSV agregado.");

const pairs = new Map<string, Map<string, number>>();
const payments = new Set<string>();
for (const record of records) {
  const [product, payment, quantity, ...extra] = record.split(",");
  const count = Number(quantity);
  if (
    !product ||
    !payment ||
    extra.length ||
    !Number.isSafeInteger(count) ||
    count < 1
  ) {
    throw new Error("Linha inválida no CSV agregado.");
  }
  const counts = pairs.get(product) ?? new Map<string, number>();
  if (counts.has(payment))
    throw new Error("Combinação duplicada no CSV agregado.");
  counts.set(payment, count);
  pairs.set(product, counts);
  payments.add(payment);
}
if (!pairs.size) throw new Error("CSV agregado vazio.");

export const salesPayments = [...payments];
export const salesProducts = [...pairs]
  .map(([name, counts]) => ({
    name,
    quantities: salesPayments.map((payment) => counts.get(payment) ?? 0),
  }))
  .map((product) => ({
    ...product,
    total: product.quantities.reduce((sum, count) => sum + count, 0),
  }))
  .sort((a, b) => b.total - a.total);
export const salesTotal = salesProducts.reduce(
  (sum, product) => sum + product.total,
  0,
);
