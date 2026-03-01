import { Project, Task } from "./classes.js";

function storageAvailable(type) {
    let storage;
    try {
        storage = window[type];
        const x = "__storage_test__";
        storage.setItem(x, x);
        storage.removeItem(x);
        return true;
    } catch (e) {
        return (
            e instanceof DOMException &&
            e.name === "QuotaExceededError" &&
            storage &&
            storage.length !== 0
        );
    }
}

function populateStorage() {
    if (storageAvailable("localStorage")) {
        localStorage.setItem("Projects", JSON.stringify(Project.allProjects));
        localStorage.setItem("Tasks", JSON.stringify(Task.allTasks));
    } else {
        console.log("Local storage not found or inaccessible");
    }
}

function buildFromLocalStorage() {
    if (storageAvailable("localStorage")) {
        const projects = JSON.parse(localStorage.getItem("Projects"));
        const tasks = JSON.parse(localStorage.getItem("Tasks"));
        
        for (const project of projects) {
            const p = new Project(project.name, project.desc);
            p.id = project.id;
        }

        for (const task of tasks) {
            const t = new Task(task.name, task.desc, task.dueDate, task.dueTime, task.prio);
            t.id = task.id;
            t.parent = task.parent;
            t.complete = task.complete;
        }

    } else {
        console.log("Local storage not found or inaccessible");
    }
}

function isNewUser() {
    if (localStorage.length === 0) {
        localStorage.setItem("existingUser", "true");
        return true;
    }

    return false;
}

// buildFromLocalStorage();
export {populateStorage, buildFromLocalStorage, isNewUser};