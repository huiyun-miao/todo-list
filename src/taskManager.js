import Task from "./task.js";
import { isToday } from "date-fns";

let allTasks = [];

let taskFormState = {
  mode: "add",
  currentTask: null,
};

function getAllTasks() {
  return [...allTasks];
}

function addTask(title, description, dueDate, priority, projectId) {
  const newTask = new Task(title, description, dueDate, priority, projectId);
  allTasks.push(newTask);
  return newTask;
}

function filterTasks(allTasks, view) {
  if (view.type === "today") {
    return allTasks.filter((t) => isToday(t.dueDate));
  } else {
    return allTasks.filter((t) => t.projectId === view.projectId);
  }
}

function deleteTask(taskId) {
  allTasks = allTasks.filter((task) => task.id !== taskId);
}

function deleteTaskByProject(projectId) {
  allTasks = allTasks.filter((task) => task.projectId !== projectId);
}

function editTask(taskId, title, description, dueDate, priority) {
  const task = allTasks.find((task) => task.id === taskId);
  task.title = title;
  task.description = description;
  task.dueDate = new Date(dueDate);
  task.priority = priority;
}

function getTaskFormState() {
  return taskFormState;
}

function updateTaskFormState({ mode, currentTask = null }) {
  taskFormState = {
    mode,
    currentTask,
  };
}

function checkTask(taskId, isChecked) {
  const task = allTasks.find((task) => task.id === taskId);
  task.completed = isChecked;
}

// addTask(
//   "Finish JavaScript project",
//   "Complete the task manager app and test all functions.",
//   "2026-11-09",
//   "high",
//   "inbox",
// );

// addTask(
//   "Buy groceries",
//   "Buy milk, eggs, bread, and vegetables.",
//   "2026-10-29",
//   "low",
//   "inbox",
// );

// addTask(
//   "Clean the apartment",
//   "Vacuum the floors and organize the desk.",
//   "2026-11-10",
//   "low",
//   "inbox",
// );

// addTask("Exercise", "Go for a 30-minute run.", "2026-10-29", "medium", "inbox");

export {
  getAllTasks,
  addTask,
  filterTasks,
  deleteTask,
  editTask,
  getTaskFormState,
  updateTaskFormState,
  checkTask,
  deleteTaskByProject,
};
