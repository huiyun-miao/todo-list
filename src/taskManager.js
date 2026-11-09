import Task from "./task.js";
import { isToday } from "date-fns";

let allTasks = [];

function getAllTask() {
  return allTasks;
}

function addTask(title, description, dueDate, priority, projectId) {
  const newTask = new Task(title, description, dueDate, priority, projectId);
  allTasks.push(newTask);
  return newTask;
}

function filterTasks(allTasks, view) {
  let tasks = [];
  if (view.type === "today") {
    tasks = allTasks.filter((t) => isToday(t.dueDate));
  } else {
    tasks = allTasks.filter((t) => t.projectId === view.projectId);
  }
  return tasks;
}

addTask(
  "Finish JavaScript project",
  "Complete the task manager app and test all functions.",
  "2026-11-09",
  "high",
  "inbox",
);

addTask(
  "Buy groceries",
  "Buy milk, eggs, bread, and vegetables.",
  "2026-10-29",
  "low",
  "inbox",
);

addTask(
  "Clean the apartment",
  "Vacuum the floors and organize the desk.",
  "2026-11-02",
  "low",
  "inbox",
);

addTask("Exercise", "Go for a 30-minute run.", "2026-10-29", "medium", "inbox");

export { getAllTask, addTask, filterTasks };
