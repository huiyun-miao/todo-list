import Project from "./project.js";

let allProjects = [];
let currentView = {
  type: "project",
  projectId: "inbox",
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
  return newProject;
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

export { initializeProjects, getAllProjects, getView, updateView, addProject };
