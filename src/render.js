import { getAllTasks, filterTasks } from "./taskManager.js";
import { getView, getAllProjects } from "./projectManager.js";
import {
  handleDeleteTaskEvent,
  handleEditTaskEvent,
  handleTaskCheckbox,
  handleProjectNavigation,
  handleDeleteProjectEvent,
  handleEditProjectEvent,
} from "./event.js";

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
    "M18.13 12L19.39 10.74C19.83 10.3 20.39 10.06 21 10V9L15 3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11V19.13L11.13 19H5V5H12V12H18.13M14 4.5L19.5 10H14V4.5M19.13 13.83L21.17 15.87L15.04 22H13V19.96L19.13 13.83M22.85 14.19L21.87 15.17L19.83 13.13L20.81 12.15C21 11.95 21.33 11.95 21.53 12.15L22.85 13.47C23.05 13.67 23.05 14 22.85 14.19Z",
  );

function renderTasks(view) {
  const todoList = document.querySelector("#todoList");
  todoList.textContent = "";
  filterTasks(getAllTasks(), view).forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("todoItem");
    li.id = task.id;

    const label = document.createElement("label");
    label.classList.add("todoCheckbox");

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = task.completed;
    handleTaskCheckbox(input, task.id);

    const span = document.createElement("span");
    span.classList.add("todoText");
    span.textContent = task.title;

    label.append(input, span);

    const div = document.createElement("div");
    const editTaskBtn = document.createElement("button");
    editTaskBtn.classList.add("editTaskBtn");
    handleEditTaskEvent(editTaskBtn, task);

    editTaskBtn.appendChild(editIcon());

    const deleteTaskBtn = document.createElement("button");
    deleteTaskBtn.classList.add("deleteTaskBtn");
    handleDeleteTaskEvent(deleteTaskBtn, task.id);

    deleteTaskBtn.appendChild(deleteIcon());

    div.append(editTaskBtn, deleteTaskBtn);
    li.append(label, div);
    todoList.appendChild(li);
  });
}

function renderNavigation(view) {
  const projectList = document.querySelector("#projectList");
  projectList.textContent = "";

  getAllProjects()
    .filter((p) => p.id !== "inbox")
    .forEach((project) => {
      const projectBtn = document.createElement("div");
      projectBtn.classList.add("viewBtn");
      projectBtn.id = project.id;

      const span = document.createElement("span");
      span.textContent = project.name;

      const div = document.createElement("div");
      const editProjectBtn = document.createElement("button");
      editProjectBtn.classList.add("editProjectBtn");
      editProjectBtn.appendChild(editIcon());
      handleEditProjectEvent(editProjectBtn, project);

      const deleteProjectBtn = document.createElement("button");
      deleteProjectBtn.classList.add("deleteProjectBtn");
      deleteProjectBtn.appendChild(deleteIcon());
      handleDeleteProjectEvent(deleteProjectBtn, project.id);

      div.append(editProjectBtn, deleteProjectBtn);

      projectBtn.append(span, div);
      projectList.appendChild(projectBtn);

      handleProjectNavigation(projectBtn);
    });

  document.querySelectorAll(".viewBtn").forEach((btn) => {
    const isActive =
      view.type === "today" ? view.type === btn.id : view.projectId === btn.id;
    btn.classList.toggle("active", isActive);
  });
}

function renderProjectForm(projectFormState) {
  if (projectFormState.mode === "edit") {
    document.querySelector("#projectFormHeader").textContent = "Edit Project";
    const projectTitle = document.querySelector("#projectTitle");
    const currentProject = projectFormState.currentProject;
    projectTitle.value = currentProject.name;
  }
}

function renderTaskForm(taskFormState) {
  const dueDateField = document.querySelector("#dueDateField");
  const dueDateInput = document.querySelector("#dueDate");
  let dueDate = new Date();

  if (taskFormState.mode === "edit") {
    document.querySelector("#taskFormHeader").textContent = "Edit Task";

    const currentTask = taskFormState.currentTask;
    const titleInput = document.querySelector("#title");
    const descriptionInput = document.querySelector("#description");
    const prioritySelect = document.querySelector("#priority");

    titleInput.value = currentTask.title;
    descriptionInput.value = currentTask.description;
    prioritySelect.value = currentTask.priority;
    dueDate = currentTask.dueDate;
  }

  if (getView().type === "today") {
    dueDateField.style.display = "none";
  } else {
    dueDateField.style.display = "";
  }

  dueDateInput.value = `${dueDate.getFullYear()}-${String(dueDate.getMonth() + 1).padStart(2, "0")}-${String(dueDate.getDate()).padStart(2, "0")}`;
}

function removeElementById(id) {
  document.getElementById(id).remove();
}

function renderApp(view) {
  renderNavigation(view);
  renderTasks(view);
}

export {
  renderNavigation,
  renderTasks,
  renderApp,
  renderTaskForm,
  removeElementById,
  renderProjectForm,
};
