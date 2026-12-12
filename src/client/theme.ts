const themeKey = "ariane-rocha-theme";

(() => {
  try {
    const choice = localStorage.getItem(themeKey);
    if (choice === "light" || choice === "dark")
      document.documentElement.dataset.theme = choice;
  } catch {
    // CSS follows the system preference when storage is unavailable.
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector<HTMLButtonElement>(
    "[data-theme-toggle]",
  );
  if (toggle) {
    const root = document.documentElement;
    const preference = matchMedia("(prefers-color-scheme: dark)");
    const isDark = () =>
      root.dataset.theme ? root.dataset.theme === "dark" : preference.matches;
    const sync = () => toggle.setAttribute("aria-pressed", String(isDark()));
    toggle.addEventListener("click", () => {
      const choice = isDark() ? "light" : "dark";
      root.dataset.theme = choice;
      try {
        localStorage.setItem(themeKey, choice);
      } catch {
        // The selected theme remains active for this page.
      }
      sync();
    });
    preference.addEventListener("change", sync);
    sync();
    toggle.hidden = false;
  }
});
