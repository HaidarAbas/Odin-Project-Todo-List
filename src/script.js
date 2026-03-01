// REMINDER!! appened script:deploy in package.json with branch name

import "./styles.css";
import { Project, Task } from "./classes.js";
import { initializeExamples } from "./examples.js";
import { pageAllProjects } from "./pages/pageAllProjects.js";
import { pageProjectTasks } from "./pages/pageProjectTasks.js";
import { buildNavMenu, populateRecentProjects } from "./pages/sidebar.js";
import { buildFromLocalStorage, isNewUser, populateStorage } from "./storageFunctions.js";

if (isNewUser()) {initializeExamples();}

buildFromLocalStorage();

buildNavMenu();
populateRecentProjects();

pageAllProjects(document.querySelector(".main"));
