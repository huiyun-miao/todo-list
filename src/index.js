import "./styles.css";
import {
  initializeProjects,
  getView,
  getProjectsFromLocalStorage,
  setAllProjects,
} from "./projectManager.js";
import { getTasksFromLocalStorage, setAllTasks } from "./taskManager.js";
import { initializeEvents } from "./event.js";
import { renderApp } from "./render.js";

setAllTasks(getTasksFromLocalStorage());
setAllProjects(getProjectsFromLocalStorage());

initializeProjects();
renderApp(getView());
initializeEvents();
