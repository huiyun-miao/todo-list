import { renderApp, renderTaskForm, removeTaskElement } from "./render.js";
import { getView, updateView } from "./projectManager.js";
import { addTask, getAllTasks, deleteTask } from "./taskManager.js";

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

function initializeAddTaskEvents() {
  const taskDialog = document.querySelector("#taskDialog");
  const addTaskBtn = document.querySelector("#addTask");
  const taskForm = document.querySelector("#taskForm");
  const cancelTaskBtns = document.querySelectorAll(".cancelTask");

  addTaskBtn.addEventListener("click", () => {
    renderTaskForm("add");
    taskDialog.showModal();
  });

  cancelTaskBtns.forEach((b) => {
    b.addEventListener("click", () => {
      taskForm.reset();
      taskDialog.close();
    });
  });

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(taskForm);
    const title = formData.get("title");
    const description = formData.get("description");
    const dueDate = formData.get("dueDate");
    const priority = formData.get("priority");
    const currentView = getView();
    const projectId =
      currentView.type === "today" ? "inbox" : currentView.projectId;

    addTask(title, description, dueDate, priority, projectId);

    renderApp(currentView);

    taskForm.reset();
    taskDialog.close();
  });
}

function initializeDeleteTaskEvent(btn) {
  btn.addEventListener("click", () => {
    const id = btn.closest("li").id;
    removeTaskElement(id);
    deleteTask(id);
  });
}

function initializeEvents() {
  initializeNavigationEvents();
  initializeAddTaskEvents();
}

export { initializeEvents, initializeDeleteTaskEvent };
