class Task {
    static allTasks = [];
    id = crypto.randomUUID();
    parent = "undefined";
    complete = false;

    constructor(name, desc, dueDate, dueTime, prio) {
        this.name = name;
        this.desc = desc;
        this.dueDate = dueDate;
        this.dueTime = dueTime;
        this.prio = prio;
        Task.allTasks.push(this);
    }
}

class Project {
    static allProjects = [];
    id = crypto.randomUUID();
    // children = [];

    constructor(name, desc) {
        this.name = name;
        this.desc = desc;
        Project.allProjects.push(this);
    }

    addTask(...tasks) {
        for (const task of tasks) {
            if (!(task instanceof Task)) {
                console.log("This entry is not a task");
                continue;
            }

            task.parent = "project_" + this.id;
            // this.children.push(task);
        }
    }
}


export {Task, Project};