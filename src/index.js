import "./styles.css";
import { initializeProjects, getView, updateView } from "./projectManager.js";
import { initializeEvents } from "./event.js";
import { renderApp } from "./render.js";

initializeProjects();
renderApp(getView());
initializeEvents();
