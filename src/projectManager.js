import Project from "./project.js";
import { deleteTaskByProject } from "./taskManager.js";

let allProjects = [];

let currentView = {
  type: "project",
  projectId: "inbox",
};

let projectFormState = {
  mode: "add",
  currentProject: null,
};

const INBOX_ID = "inbox";

function initializeProjects() {
  if (!allProjects.some((p) => p.id === INBOX_ID)) {
    const inbox = new Project("Inbox");
    inbox.id = INBOX_ID;
    allProjects.push(inbox);
  }
}

function getAllProjects() {
  return [...allProjects];
}

function addProject(name) {
  const newProject = new Project(name);
  allProjects.push(newProject);
  saveProjectsToLocalStorage();
  return newProject;
}

function deleteProject(projectId) {
  allProjects = allProjects.filter((project) => project.id !== projectId);
  deleteTaskByProject(projectId);
  saveProjectsToLocalStorage();
}

function editProject(projectId, name) {
  const project = allProjects.find((project) => project.id === projectId);
  project.name = name;
  saveProjectsToLocalStorage();
}

function getView() {
  return currentView;
}

function updateView({ type, projectId }) {
  currentView = {
    type,
    ...(type !== "today" && { projectId }),
  };
}

function getProjectFormState() {
  return projectFormState;
}

function updateProjectFormState({ mode, currentProject = null }) {
  projectFormState = {
    mode,
    currentProject,
  };
}

function saveProjectsToLocalStorage() {
  localStorage.setItem("projects", JSON.stringify(allProjects));
}

function getProjectsFromLocalStorage() {
  const projects = localStorage.getItem("projects");
  return JSON.parse(projects) || [];
}

function setAllProjects(projects) {
  allProjects = projects;
}

export {
  initializeProjects,
  getAllProjects,
  getView,
  updateView,
  addProject,
  deleteProject,
  editProject,
  getProjectFormState,
  updateProjectFormState,
  getProjectsFromLocalStorage,
  setAllProjects,
};
