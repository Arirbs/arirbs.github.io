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
