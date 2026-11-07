import { isToday } from "date-fns";

const taskSection = document.querySelector(".right-section");
const taskList = document.createElement("ul");
taskSection.appendChild(taskList);

function filterTasks(allTasks, projectId) {
  let tasks = [];
  if (projectId === "today") {
    tasks = allTasks.filter((t) => isToday(t.dueDate));
  } else {
    tasks = allTasks.filter((t) => t.projectId === projectId);
  }
  return tasks;
}

function renderTasks(allTasks, projectId) {
  taskList.textContent = "";
  filterTasks(allTasks, projectId).forEach((t) => {
    const li = document.createElement("li");
    li.textContent = t.description;
    taskList.appendChild(li);
  });
}

export { renderTasks };
