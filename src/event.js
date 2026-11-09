import { renderNavigation, renderTasks } from "./render.js";

function initializeNavigationEvents() {
  document.querySelectorAll(".viewBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      let view;
      if (btn.id === "today") {
        view = {
          type: "today",
        };
      } else {
        view = {
          type: "project",
          projectId: btn.id,
        };
      }
      renderNavigation(view);
      renderTasks(view);
    });
  });
}

function initializeEvents() {
  initializeNavigationEvents();
}

export { initializeEvents };
