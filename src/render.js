import { getAllTasks, filterTasks } from "./taskManager.js";

function renderTasks(view) {
  const taskList = document.querySelector("#taskList");
  taskList.textContent = "";
  filterTasks(getAllTasks(), view).forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.title;
    taskList.appendChild(li);
  });
}

function renderNavigation(view) {
  document.querySelectorAll(".viewBtn").forEach((btn) => {
    const isActive =
      view.type === "today" ? view.type === btn.id : view.projectId === btn.id;
    btn.classList.toggle("active", isActive);
  });
}

function renderApp(view) {
  renderNavigation(view);
  renderTasks(view);
}

export { renderNavigation, renderTasks, renderApp };
