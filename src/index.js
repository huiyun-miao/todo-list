import "./styles.css";
import {
  initializeProjects,
  getView,
  getProjectsToLocalStorage,
  setAllProjects,
} from "./projectManager.js";
import { getTasksToLocalStorage, setAllTasks } from "./taskManager.js";
import { initializeEvents } from "./event.js";
import { renderApp } from "./render.js";

setAllTasks(getTasksToLocalStorage());
setAllProjects(getProjectsToLocalStorage());

initializeProjects();
renderApp(getView());
initializeEvents();
