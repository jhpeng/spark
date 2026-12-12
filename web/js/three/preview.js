// The preview deliberately keeps its own entry point until article support ships.
const theme = document.querySelector("[data-theme-toggle]");
const html = document.documentElement;
try {
  if (sessionStorage.getItem("spark-preview-theme") === "light") html.dataset.theme = "light";
} catch { /* Storage is optional. */ }
theme.hidden = false;
theme.addEventListener("click", () => {
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  try { sessionStorage.setItem("spark-preview-theme", html.dataset.theme); } catch { /* Optional. */ }
});

export function mount(figure) {
  const status = figure.querySelector(".scene-status");
  const data = JSON.parse(figure.querySelector(".sp-visual-data").textContent);
  figure.removeAttribute("data-unavailable");
  let disposed = false;
  let disposeStage;
  let observer;

  function fallback() {
    figure.setAttribute("data-unavailable", "");
    status.hidden = false;
    status.textContent = status.dataset.unavailable;
  }
  async function start() {
    observer?.disconnect();
    status.textContent = status.dataset.loading;
    try {
      const [{ mountStage }, model] = await Promise.all([
        import("./stage.js"), import("./models/spacecraft-radiator.js")
      ]);
      if (disposed || !figure.isConnected) return;
      disposeStage = mountStage(figure, data, model.build, fallback);
    } catch (error) {
      if (!disposed) {
        fallback();
        console.info("3D preview unavailable", error);
      }
    }
  }

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) start();
    }, { rootMargin: "100% 0px" });
    observer.observe(figure);
  } else {
    start();
  }
  return () => {
    if (disposed) return;
    disposed = true;
    observer?.disconnect();
    disposeStage?.();
    fallback();
  };
}

const disposers = Array.from(document.querySelectorAll(".scene"), mount);
window.addEventListener("pagehide", event => {
  if (!event.persisted) disposers.forEach(dispose => dispose());
});
