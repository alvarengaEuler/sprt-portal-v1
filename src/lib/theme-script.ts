// Roda antes da primeira pintura: usa a escolha salva ou, sem ela, o tema do sistema.
export const themeScript = `(function () {
  var root = document.documentElement;
  var system = matchMedia("(prefers-color-scheme: dark)");
  function saved() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  }
  function apply() {
    root.dataset.theme = saved() || (system.matches ? "dark" : "light");
  }
  apply();
  system.addEventListener("change", apply);
})();`;
