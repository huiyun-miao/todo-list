import { getAllTasks, filterTasks } from "./taskManager.js";
import { getView } from "./projectManager.js";
import { initializeDeleteTaskEvent } from "./event.js";

function createIcon(pathData) {
  const SVG_NS = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");

  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", pathData);

  svg.appendChild(path);

  return svg;
}

const deleteIcon = () =>
  createIcon(
    "M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z",
  );

const editIcon = () =>
  createIcon(
    "M10 21H5C3.89 21 3 20.11 3 19V5C3 3.89 3.89 3 5 3H19C20.11 3 21 3.89 21 5V10.33C20.7 10.21 20.37 10.14 20.04 10.14C19.67 10.14 19.32 10.22 19 10.37V5H5V19H10.11L10 19.11V21M7 9H17V7H7V9M7 17H12.11L14 15.12V15H7V17M7 13H16.12L17 12.12V11H7V13M21.7 13.58L20.42 12.3C20.21 12.09 19.86 12.09 19.65 12.3L18.65 13.3L20.7 15.35L21.7 14.35C21.91 14.14 21.91 13.79 21.7 13.58M12 22H14.06L20.11 15.93L18.06 13.88L12 19.94V22Z",
  );

function renderTasks(view) {
  const todoList = document.querySelector("#todoList");
  todoList.textContent = "";
  filterTasks(getAllTasks(), view).forEach((t) => {
    const li = document.createElement("li");
    li.classList.add("todoItem");

    const label = document.createElement("label");

    const input = document.createElement("input");
    input.type = "checkbox";
    input.classList.add("todoCheckbox");

    const span = document.createElement("span");
    span.classList.add("todoText");
    span.textContent = t.title;

    const deleteTaskBtn = document.createElement("button");
    deleteTaskBtn.classList.add("deleteTaskBtn");
    deleteTaskBtn.id = t.id;
    initializeDeleteTaskEvent(deleteTaskBtn);

    deleteTaskBtn.appendChild(deleteIcon());

    label.append(input, span, deleteTaskBtn);
    li.appendChild(label);
    todoList.appendChild(li);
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

function removeTaskElement(id) {
  document.getElementById(id).closest("li").remove();
}

function renderApp(view) {
  renderNavigation(view);
  renderTasks(view);
}

export {
  renderNavigation,
  renderTasks,
  renderApp,
  renderAddTaskForm,
  removeTaskElement,
};
