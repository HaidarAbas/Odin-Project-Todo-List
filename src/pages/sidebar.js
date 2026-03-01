import { Project } from "../classes.js";
import { createElementWithName } from "../DOMHelpers.js";
import { pageAllProjects } from "./pageAllProjects.js";
import { pageProjectTasks } from "./pageProjectTasks.js";

export function buildNavMenu() {
    const specialProObj = {
        name:"All Tasks",
        id:"all"
    }

    const navContainer = document.querySelector(".nav-container");
    const navMenu = createElementWithName("nav", "menu");
    const ul = createElementWithName("ul", "", "navList");
    const liProjects = createElementWithName("li", "", "navAllProjects");
    const liTasks = createElementWithName("li", "", 'navAllTasks');

    liProjects.textContent = "All Projects";
    liTasks.textContent = "All Tasks";

    liProjects.addEventListener("click", () => {
        document.querySelector(".main").innerHTML = "";
        pageAllProjects(document.querySelector(".main"));
    });

    liTasks.addEventListener("click", () => {
        document.querySelector(".main").innerHTML = "";
        pageProjectTasks(document.querySelector(".main"), specialProObj);
    });

    ul.append(liProjects, liTasks);
    navMenu.append(ul);
    navContainer.append(navMenu);
}

export function populateRecentProjects() {
    const ul = document.querySelector("#projectsList");
    ul.innerHTML = "";
    
    const length = Project.allProjects.length;
    
    for (let i = length-1; i > length-5; i--) {
        if (Project.allProjects[i] === undefined) {
            continue;
        }

        const li = createElementWithName("li");
        li.textContent = Project.allProjects[i].name;

        li.addEventListener("click", () => {
            document.querySelector(".main").innerHTML = "";
            pageProjectTasks(document.querySelector(".main"), Project.allProjects[i])
        });

        ul.appendChild(li);
    }
}