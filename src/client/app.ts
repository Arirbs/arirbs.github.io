const header = document.querySelector<HTMLElement>("[data-header]");
const menuToggle =
  document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const nav = document.getElementById("menu-principal");
if (header && menuToggle && nav) {
  const setOpen = (open: boolean) => {
    header.toggleAttribute("data-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  };
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    setOpen(open);
    if (open) nav.querySelector("a")?.focus();
  });
  nav.addEventListener("click", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest("a") &&
      header.hasAttribute("data-open")
    ) {
      setOpen(false);
      menuToggle.focus();
    }
  });
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.hasAttribute("data-open")) {
      setOpen(false);
      menuToggle.focus();
    }
  });
  matchMedia("(min-width: 48rem)").addEventListener("change", () =>
    setOpen(false),
  );
  header.setAttribute("data-enhanced", "");
  menuToggle.hidden = false;
}

const filters = document.querySelector<HTMLElement>("[data-filters]");
const filterStatus = document.querySelector<HTMLElement>(
  "[data-filter-status]",
);
const empty = document.querySelector<HTMLElement>("[data-empty]");
if (filters && filterStatus && empty) {
  const buttons = [
    ...filters.querySelectorAll<HTMLButtonElement>("[data-filter]"),
  ];
  const cards = [
    ...document.querySelectorAll<HTMLElement>("[data-categories]"),
  ];
  const reset = empty.querySelector<HTMLButtonElement>("[data-reset]");
  const key = "categoria";

  const apply = (requested: string) => {
    const category = buttons.some(
      (button) => button.dataset.filter === requested,
    )
      ? requested
      : "";
    buttons.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === category),
      ),
    );
    let count = 0;
    cards.forEach((card) => {
      card.hidden =
        category !== "" &&
        !card.dataset.categories?.split(" ").includes(category);
      if (!card.hidden) count++;
    });
    empty.hidden = count > 0;
    filterStatus.textContent =
      count === 1 ? "1 projeto encontrado." : `${count} projetos encontrados.`;
  };
  const readUrl = () =>
    apply(new URL(location.href).searchParams.get(key) ?? "");
  const choose = (category: string) => {
    const url = new URL(location.href);
    if (category) url.searchParams.set(key, category);
    else url.searchParams.delete(key);
    if (url.href !== location.href) history.pushState(null, "", url);
    apply(category);
  };
  buttons.forEach((button) =>
    button.addEventListener("click", () => choose(button.dataset.filter ?? "")),
  );
  reset?.addEventListener("click", () => {
    choose("");
    buttons[0]?.focus();
  });
  addEventListener("popstate", readUrl);
  readUrl();
  filters.hidden = false;
}

const salesDemo = document.querySelector<HTMLElement>("[data-sales-demo]");
if (salesDemo) {
  const controls = salesDemo.querySelector<HTMLElement>("[data-sales-filters]");
  const productFilter = salesDemo.querySelector<HTMLSelectElement>(
    "[data-sales-product]",
  );
  const paymentFilter = salesDemo.querySelector<HTMLSelectElement>(
    "[data-sales-payment]",
  );
  const clear =
    salesDemo.querySelector<HTMLButtonElement>("[data-sales-reset]");
  const list = salesDemo.querySelector<HTMLUListElement>("[data-sales-list]");
  const [totalMetric, countMetric, leadingMetric] = [
    salesDemo.querySelector<HTMLElement>("[data-sales-total]"),
    salesDemo.querySelector<HTMLElement>("[data-sales-count]"),
    salesDemo.querySelector<HTMLElement>("[data-sales-leading]"),
  ] as const;
  const noSales = salesDemo.querySelector<HTMLElement>("[data-sales-empty]");
  const status = salesDemo.querySelector<HTMLElement>("[data-sales-status]");

  if (
    controls &&
    productFilter &&
    paymentFilter &&
    clear &&
    list &&
    totalMetric &&
    countMetric &&
    leadingMetric &&
    noSales &&
    status
  ) {
    const products = [
      ...list.querySelectorAll<HTMLElement>("[data-sales-row]"),
    ].flatMap((row) => {
      const name = row.dataset.product;
      const quantities = row.dataset.quantities?.split(",").map(Number);
      const bar = row.querySelector("meter");
      const label = row.querySelector("strong");
      return name && quantities && bar && label
        ? [{ row, name, quantities, bar, label }]
        : [];
    });
    const refreshSales = () => {
      const payment = paymentFilter.value;
      const rows = products
        .map((product) => ({
          ...product,
          total:
            productFilter.value && productFilter.value !== product.name
              ? 0
              : payment === ""
                ? product.quantities.reduce((sum, count) => sum + count, 0)
                : (product.quantities[Number(payment)] ?? 0),
        }))
        .sort((a, b) => b.total - a.total);
      const total = rows.reduce((sum, row) => sum + row.total, 0);
      const productsWithSales = rows.filter((row) => row.total > 0).length;
      const leadingCount = rows[0]?.total ?? 0;
      for (const { row, bar, label, total: count } of rows) {
        row.hidden = count === 0;
        bar.max = Math.max(leadingCount, 1);
        bar.value = count;
        label.textContent = String(count);
        list.append(row);
      }
      totalMetric.textContent = String(total);
      countMetric.textContent = String(productsWithSales);
      leadingMetric.textContent = String(leadingCount);
      noSales.hidden = total > 0;
      status.textContent = `Total de registros no recorte — ${total}. Produtos com registros — ${productsWithSales}.`;
    };
    productFilter.addEventListener("change", refreshSales);
    paymentFilter.addEventListener("change", refreshSales);
    clear.addEventListener("click", () => {
      productFilter.value = "";
      paymentFilter.value = "";
      refreshSales();
    });
    refreshSales();
    controls.hidden = false;
  }
}
