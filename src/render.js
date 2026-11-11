import { getAllTasks, filterTasks } from "./taskManager.js";
import { getView } from "./projectManager.js";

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

function renderAddTaskForm() {
  const dueDateInput = document.querySelector("#dueDate");
  const dueDateField = document.querySelector("#dueDateField");

  const today = new Date();
  dueDateInput.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  if (getView().type === "today") {
    dueDateField.style.display = "none";
  } else {
    dueDateField.style.display = "";
  }
}

function renderApp(view) {
  renderNavigation(view);
  renderTasks(view);
}

export { renderNavigation, renderTasks, renderApp, renderAddTaskForm };
