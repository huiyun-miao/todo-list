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
  saveTasksToLocalStorage();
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
  saveTasksToLocalStorage();
}

function deleteTaskByProject(projectId) {
  allTasks = allTasks.filter((task) => task.projectId !== projectId);
  saveTasksToLocalStorage();
}

function editTask(taskId, title, description, dueDate, priority) {
  const task = allTasks.find((task) => task.id === taskId);
  task.title = title;
  task.description = description;
  task.dueDate = new Date(dueDate);
  task.priority = priority;
  saveTasksToLocalStorage();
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

function saveTasksToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function getTasksFromLocalStorage() {
  const tasks = localStorage.getItem("tasks");
  return JSON.parse(tasks) || [];
}

function setAllTasks(tasks) {
  allTasks = tasks;
}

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
  getTasksFromLocalStorage,
  setAllTasks,
};
