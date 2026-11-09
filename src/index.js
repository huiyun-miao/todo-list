import "./styles.css";
import { initializeProjects } from "./projectManager.js";
import { initializeEvents } from "./event.js";
import { renderApp } from "./render.js";

let currentView = {
  type: "project",
  projectId: "inbox",
};

initializeProjects();

initializeEvents();

renderApp(currentView);
