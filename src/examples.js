import { Project, Task } from "./classes.js";
import { populateStorage } from "./storageFunctions.js";

export function initializeExamples() {
    const exampleTasks1 = [
        new Task("Vacuum floors", "Vacuum the floors and carpets in all rooms", "2026-02-21", "11:00", "high"),
        new Task("Mop floors", "Mop the kitchen and bathroom", "2026-02-21", "12:00", "medium"),
        new Task("Wipe surfaces", "wipe down the bathroom, kitchen and tables", "2026-02-21", "13:00", "high"),
        new Task("Wash Dishes", "Rinse dishes and place in dishwasher", "2026-02-21", "13:40", "low"),
        new Task("Change bins", "Take out the trash and change bin liners", "2026-02-21", "14:00", "very high"),
    ];

    const exampleTasks2 = [
        new Task("Buy tree", "Drive to the tree farm and pick out a tree", "2026-12-20", "13:00", "high"),
        new Task("Clean tree", "Remove any loose and dead leaves and branches from the tree", "2026-12-20", "13:30", "medium"),
        new Task("Put up tree", "Place floor mats and put up tree in that spot", "2026-12-20", "14:30", "high"),
        new Task("Decorate tree", "Decorate the tree with the family", "2026-12-20", "16:00", "very high"),
    ];

    const exampleProject1 = new Project("(Example) House Cleaning", "Home cleaning to do over the weekend");
    const exampleProject2 = new Project("(Example) Christmas Tree Setup", "Ready the tree in time for christmas week");
    exampleProject1.addTask(...exampleTasks1);
    exampleProject2.addTask(...exampleTasks2);
    populateStorage();
    Task.allTasks = [];
    Project.allProjects = [];
}