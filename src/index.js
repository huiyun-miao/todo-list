import "./styles.css";
import { renderTasks } from "./taskView.js";

let allTasks = [];
let allProjects = [];

function Task(title, description, dueDate, priority, completed, projectId) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.description = description;
  this.dueDate = new Date(dueDate);
  this.priority = priority;
  this.completed = completed;
  this.projectId = projectId;
  this.id = crypto.randomUUID();
}

function addTask(title, description, dueDate, priority, completed, projectId) {
  const newTask = new Task(
    title,
    description,
    dueDate,
    priority,
    completed,
    projectId,
  );
  allTasks.push(newTask);
  return newTask;
}

function Project(name) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.name = name;
  if (name === "Inbox") {
    this.id = "inbox";
  } else {
    this.id = crypto.randomUUID();
  }
}

function addProject(name) {
  const newProject = new Project(name);
  allProjects.push(newProject);
  return newProject;
}

addTask(
  "Finish JavaScript project",
  "Complete the task manager app and test all functions.",
  "2026-11-07",
  "high",
  false,
  "inbox",
);

addTask(
  "Buy groceries",
  "Buy milk, eggs, bread, and vegetables.",
  "2026-10-29",
  "low",
  false,
  "inbox",
);

addTask(
  "Clean the apartment",
  "Vacuum the floors and organize the desk.",
  "2026-11-02",
  "low",
  false,
  "inbox",
);

addTask(
  "Exercise",
  "Go for a 30-minute run.",
  "2026-10-29",
  "medium",
  false,
  "inbox",
);

const inboxBtn = document.querySelector("#inbox");
inboxBtn.classList.add("active");

document.querySelectorAll(".projectBtn").forEach((btn) =>
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".projectBtn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderTasks(allTasks, btn.id);
  }),
);

inboxBtn.click();
