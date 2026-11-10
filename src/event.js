import { renderApp } from "./render.js";
import { getView, updateView } from "./projectManager.js";

function initializeNavigationEvents() {
  document.querySelectorAll(".viewBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.id === "today") {
        updateView({ type: "today" });
      } else {
        updateView({ type: "project", projectId: btn.id });
      }
      renderApp(getView());
    });
  });
}

function initializeEvents() {
  initializeNavigationEvents();
}

export { initializeEvents };
