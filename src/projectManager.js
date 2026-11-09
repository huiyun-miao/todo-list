import Project from "./project.js";

let allProjects = [];
const INBOX_ID = "inbox";

function initializeProjects() {
  if (!allProjects.some((p) => p.id === INBOX_ID)) {
    const inbox = new Project("Inbox");
    inbox.id = "inbox";
    allProjects.push(inbox);
  }
}

function addProject(name) {
  const newProject = new Project(name);
  allProjects.push(newProject);
  return newProject;
}

export { initializeProjects, addProject };
