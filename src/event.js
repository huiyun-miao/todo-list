import { renderApp, renderAddTaskForm } from "./render.js";
import { getView, updateView } from "./projectManager.js";
import { addTask, getAllTasks } from "./taskManager.js";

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
  const addTaskDialog = document.querySelector("#addTaskDialog");
  const addTaskBtn = document.querySelector("#addTask");
  const addTaskForm = document.querySelector("#addTaskForm");
  const cancelTaskBtns = document.querySelectorAll(".cancelTask");

  addTaskBtn.addEventListener("click", () => {
    renderAddTaskForm();
    addTaskDialog.showModal();
  });

  cancelTaskBtns.forEach((b) => {
    b.addEventListener("click", () => {
      addTaskForm.reset();
      addTaskDialog.close();
    });
  });

  addTaskForm.addEventListener("submit", (e) => {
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
    console.log(getAllTasks());

    taskForm.reset();
    taskDialog.close();
  });
}

function initializeEvents() {
  initializeNavigationEvents();
  initializeAddTaskEvents();
}

export { initializeEvents };
