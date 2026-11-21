import {
  renderApp,
  renderTaskForm,
  renderProjectForm,
  removeElementById,
} from "./render.js";
import {
  getView,
  updateView,
  addProject,
  deleteProject,
  getProjectFormState,
  updateProjectFormState,
  editProject,
} from "./projectManager.js";
import {
  addTask,
  deleteTask,
  editTask,
  getTaskFormState,
  updateTaskFormState,
  checkTask,
} from "./taskManager.js";

function handleProjectNavigation(btn) {
  btn.addEventListener("click", () => {
    if (btn.id === "today") {
      updateView({ type: "today" });
    } else {
      updateView({ type: "project", projectId: btn.id });
    }
    renderApp(getView());
  });
}

function initializeNavigationEvents() {
  document.querySelectorAll(".viewBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleProjectNavigation(btn);
    });
  });
}

function handleTaskSubmit(e) {
  e.preventDefault();

  const taskForm = document.querySelector("#taskForm");
  const taskDialog = document.querySelector("#taskDialog");
  const taskFormState = getTaskFormState();
  const formData = new FormData(taskForm);
  const title = formData.get("title");
  const description = formData.get("description");
  const dueDate = formData.get("dueDate");
  const priority = formData.get("priority");
  const currentView = getView();

  if (taskFormState.mode === "add") {
    const projectId =
      currentView.type === "today" ? "inbox" : currentView.projectId;
    addTask(title, description, dueDate, priority, projectId);
  } else {
    editTask(
      taskFormState.currentTask.id,
      title,
      description,
      dueDate,
      priority,
    );
  }

  renderApp(currentView);
  taskForm.reset();
  taskDialog.close();
}

function initializeTaskDialog() {
  const taskForm = document.querySelector("#taskForm");
  const taskDialog = document.querySelector("#taskDialog");
  const cancelTaskBtns = document.querySelectorAll(".cancelTask");

  taskForm.addEventListener("submit", handleTaskSubmit);

  cancelTaskBtns.forEach((b) => {
    b.addEventListener("click", () => {
      taskForm.reset();
      taskDialog.close();
    });
  });
}

function initializeAddTaskEvent() {
  const addTaskBtn = document.querySelector("#addTask");
  const taskDialog = document.querySelector("#taskDialog");

  addTaskBtn.addEventListener("click", () => {
    updateTaskFormState({ mode: "add" });
    renderTaskForm(getTaskFormState());
    taskDialog.showModal();
  });
}

function handleEditTaskEvent(editTaskBtn, task) {
  const taskDialog = document.querySelector("#taskDialog");

  editTaskBtn.addEventListener("click", () => {
    updateTaskFormState({ mode: "edit", currentTask: task });
    renderTaskForm(getTaskFormState());
    taskDialog.showModal();
  });
}

function handleDeleteTaskEvent(btn, id) {
  btn.addEventListener("click", () => {
    removeElementById(id);
    deleteTask(id);
  });
}

function handleTaskCheckbox(checkbox, taskId) {
  checkbox.addEventListener("change", (event) => {
    const isChecked = event.target.checked;
    checkTask(taskId, isChecked);
  });
}

function handleProjectSubmit(e) {
  e.preventDefault();

  const projectForm = document.querySelector("#projectForm");
  const projectDialog = document.querySelector("#projectDialog");
  const formData = new FormData(projectForm);
  const projectTitle = formData.get("projectTitle");
  const projectFormState = getProjectFormState();

  if (projectFormState.mode === "add") {
    addProject(projectTitle);
  } else {
    document.querySelector("#projectFormHeader").textContent = "Edit Project";
    editProject(projectFormState.currentProject.id, projectTitle);
  }

  renderApp(getView());
  projectForm.reset();
  projectDialog.close();
}

function initializeProjectDialog() {
  const projectForm = document.querySelector("#projectForm");
  const projectDialog = document.querySelector("#projectDialog");
  const cancelProjectBtns = document.querySelectorAll(".cancelProject");

  projectForm.addEventListener("submit", handleProjectSubmit);

  cancelProjectBtns.forEach((b) => {
    b.addEventListener("click", () => {
      projectForm.reset();
      projectDialog.close();
    });
  });
}

function initializeAddProjectEvent() {
  const addProjectBtn = document.querySelector("#addProject");
  const projectDialog = document.querySelector("#projectDialog");

  addProjectBtn.addEventListener("click", () => {
    updateProjectFormState({ mode: "add" });
    projectDialog.showModal();
  });
}

function handleEditProjectEvent(editProjectBtn, project) {
  const projectDialog = document.querySelector("#projectDialog");

  editProjectBtn.addEventListener("click", () => {
    updateProjectFormState({ mode: "edit", currentProject: project });
    renderProjectForm(getProjectFormState());
    projectDialog.showModal();
  });
}

function handleDeleteProjectEvent(btn, id) {
  btn.addEventListener("click", () => {
    removeElementById(id);
    deleteProject(id);
  });
}

function initializeEvents() {
  initializeNavigationEvents();
  initializeAddTaskEvent();
  initializeTaskDialog();
  initializeAddProjectEvent();
  initializeProjectDialog();
}

export {
  initializeEvents,
  handleDeleteTaskEvent,
  handleEditTaskEvent,
  handleTaskCheckbox,
  handleProjectNavigation,
  handleDeleteProjectEvent,
  handleEditProjectEvent,
};
