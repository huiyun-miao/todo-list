import { getAllTask, filterTasks } from "./taskManager.js";

const taskSection = document.querySelector(".rightSection");
const taskList = document.createElement("ul");
taskSection.appendChild(taskList);

function renderTasks(view) {
  taskList.textContent = "";
  filterTasks(getAllTask(), view).forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.description;
    taskList.appendChild(li);
  });
}

function renderNavigation(view) {
  document.querySelectorAll(".viewBtn").forEach((btn) => {
    let isActive = false;
    if (view.type === "today") {
      isActive = view.type === btn.id;
    } else {
      isActive = view.projectId === btn.id;
    }
    btn.classList.toggle("active", isActive);
  });
}

function renderApp(view) {
  renderNavigation(view);
  renderTasks(view);
}

export { renderNavigation, renderTasks, renderApp };
