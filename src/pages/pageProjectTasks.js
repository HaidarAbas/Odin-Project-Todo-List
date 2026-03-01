import { Project, Task } from "../classes.js";
import { createElementWithName, createSelectElementWithOptions, formatDateFromInput, setManyAttributes } from "../DOMHelpers.js";
import { populateStorage } from "../storageFunctions.js";

export function pageProjectTasks(parentElement, project) {
    const main = document.querySelector(".main");
    main.classList.replace(main.classList[1], "single-project");

    const mainTitle = createElementWithName("div", "main-title");
    const divider = createElementWithName("div", "divider");
    const tableContainer = createElementWithName("div", "table-container");
    const tableTitle = createElementWithName("div", "table-title");
    const table = buildTasksTable(project);

    mainTitle.textContent = project.name;
    tableTitle.textContent = "Tasks";

    if (project.id === "all") {
        tableContainer.append(tableTitle, table);
        parentElement.append(mainTitle, divider, tableContainer);
    } else {
        const btnAddTask = btnNewTask();
        const modalAdd = modalAddTask(project);
        tableContainer.append(tableTitle, table, btnAddTask);
        parentElement.append(mainTitle, divider, tableContainer, modalAdd);
    }
}

function buildTasksTable(project) {
    const headers = ["Complete", "Name", "Description", "Due Date", "Priority", "Delete"];
    let associatedTasks;

    if (project.id === "all") {
        associatedTasks = Task.allTasks;
    } else {
        associatedTasks = Task.allTasks.filter((task) => task.parent.slice(8) === project.id);
    }

    const table = createElementWithName("table");
    const thead = createElementWithName("thead");
    const trHead = createElementWithName("tr");

    for (const header of headers) {
        const th = createElementWithName("th");
        th.textContent = header;
        trHead.appendChild(th);
    }
    thead.append(trHead);

    const tbody = createElementWithName("tbody");
    for (const task of associatedTasks) {
        const tr = buildTasksTableRow(task);
        tbody.appendChild(tr);
    }

    table.append(thead, tbody);

    return table;
}

function buildTasksTableRow(task) {
    const tr = createElementWithName("tr", "task-row", task.id);

    const tdComplete = createElementWithName("td", "td-complete");
    const tdName = createElementWithName("td", "td-name");
    const tdDesc = createElementWithName("td", "td-desc");
    const tdDue = createElementWithName("td", "td-due");
    const tdPrio = createElementWithName("td", "td-prio");
    const tdDel = createElementWithName("td", "td-del");
    const tdExp = createElementWithName("td", "td-exp");
    const inputComplete = createElementWithName("input");
    const btnDel = createElementWithName("button");
    const btnExp = createElementWithName("button");
    const divEdit = createElementWithName("div", "div-edit-container");
    const btnEdit = createElementWithName("button");

    setManyAttributes(inputComplete, {"name":"complete", "type":"checkbox"});
    tdDesc.style.whiteSpace = "nowrap";

    inputComplete.checked = task.complete;
    tdName.textContent = task.name;
    tdDesc.textContent = task.desc;
    tdDue.textContent = task.dueTime + " " + formatDateFromInput(task.dueDate);
    tdPrio.textContent = task.prio;

    inputComplete.addEventListener("change", (e) => {
        task.complete = inputComplete.checked;
        populateStorage();
    });

    btnExp.addEventListener("click", () => {expandTaskRow(tdDesc, btnExp)});

    btnDel.addEventListener("click", () => {deleteAndUpdate(task)});

    btnEdit.addEventListener("click", () => {
        const modalEdit = modalEditTask(task);
        document.querySelector(".main").appendChild(modalEdit);
        modalEdit.showModal();
    });

    tdComplete.append(inputComplete);
    tdDel.append(btnDel);
    tdExp.append(btnExp);
    divEdit.append(btnEdit);
    tr.append(tdComplete, tdName, tdDesc, tdDue, tdPrio, tdDel, tdExp, divEdit);

    return tr;
}

function btnNewTask() {
    const btn = createElementWithName("button", "add-task");    
    const spn = createElementWithName("span");
    const pSymbol = createElementWithName("p", "", "btnAddSymbol");
    const pText = createElementWithName("p", "", "btnAddText");

    pSymbol.textContent = "+";
    pText.textContent = "Add Task";

    btn.addEventListener("click", () => {document.querySelector("#modalAddTask").showModal()});

    spn.append(pSymbol, pText);
    btn.append(spn);

    return btn;
}

function modalAddTask(project) {
    const modal = createElementWithName("dialog", "", "modalAddTask");
    const form  = createElementWithName("form", "", "frmAddTask");
    const field = createElementWithName("fieldset");
    const legend = createElementWithName("legend");
    const btnSubmit = createElementWithName("button");
    
    setManyAttributes(form, {"method":"dialog", "autocomplete":"off"});
    legend.textContent = "New Task";
    btnSubmit.setAttribute("type", "submit");
    btnSubmit.textContent = "Submit";
    
    const lblName = createElementWithName("label");
    const pName = createElementWithName("p");
    const inName = createElementWithName("input", "", "name");
    lblName.setAttribute("for", "name");
    pName.textContent = "Task Name:";
    setManyAttributes(inName, {"type":"text", "name":"name", "required":"true", "autocomplete":"off"});
    lblName.append(pName, inName);

    const lblDesc = createElementWithName("label");
    const pDesc = createElementWithName("p");
    const inDesc = createElementWithName("textarea", "", "desc");
    lblDesc.setAttribute("for", "desc");
    pDesc.textContent = "Description:";
    setManyAttributes(inDesc, {"name":"desc", "required":"true", "autocomplete":"off"});
    lblDesc.append(pDesc, inDesc);

    const lblDue = createElementWithName("label");
    const pDue = createElementWithName("p");
    const inDueDate = createElementWithName("input", "", "dueDate");
    const inDueTime = createElementWithName("input", "", "dueTime");
    lblDue.setAttribute("for", "dueDate");
    pDue.textContent = "Due Date:";
    setManyAttributes(inDueDate, {"type":"date", "name":"dueDate", "required":"true", "autocomplete":"off"});
    setManyAttributes(inDueTime, {"type":"time", "name":"dueTime", "required":"true", "autocomplete":"off"});
    lblDue.append(pDue, inDueDate, inDueTime);

    const lblPrio = createElementWithName("label");
    const pPrio = createElementWithName("p");
    const selPrio = createSelectElementWithOptions({"low":"low", "medium":"medium", "high":"high", "very high":"very high"});
    lblPrio.setAttribute("for", "prio");
    pPrio.textContent = "Priority:";
    setManyAttributes(selPrio, {"id":"prio", "name":"prio", "required":"true"});
    lblPrio.append(pPrio, selPrio);

    form.addEventListener("submit", () => {
        addTaskOnSubmit(form, project);
        populateStorage();
        updateTaskTable(project);
    });

    form.addEventListener("close", () => {
        form.reset();
    });

    field.append(legend, lblName, lblDesc, lblDue, lblPrio, btnSubmit);
    form.append(field);
    modal.append(form);

    return modal;
}

function modalEditTask(task) {
    const modal = createElementWithName("dialog", "", "modalEditTask");
    const form  = createElementWithName("form", "", "frmEditTask");
    const field = createElementWithName("fieldset");
    const legend = createElementWithName("legend");
    const btnSubmit = createElementWithName("button");

    setManyAttributes(form, {"method":"dialog", "autocomplete":"off"});
    legend.textContent = "Edit Task";
    btnSubmit.setAttribute("type", "submit");
    btnSubmit.textContent = "Submit";

    const lblName = createElementWithName("label");
    const pName = createElementWithName("p");
    const inName = createElementWithName("input", "", "name");
    lblName.setAttribute("for", "name");
    pName.textContent = "Task Name:";
    setManyAttributes(inName, {"type":"text", "name":"name", "required":"true", "autocomplete":"off"});
    inName.defaultValue = task.name;
    lblName.append(pName, inName);

    const lblDesc = createElementWithName("label");
    const pDesc = createElementWithName("p");
    const inDesc = createElementWithName("textarea", "", "desc");
    lblDesc.setAttribute("for", "desc");
    pDesc.textContent = "Description:";
    setManyAttributes(inDesc, {"name":"desc", "required":"true", "autocomplete":"off"});
    inDesc.defaultValue = task.desc;
    lblDesc.append(pDesc, inDesc);

    const lblDue = createElementWithName("label");
    const pDue = createElementWithName("p");
    const inDueDate = createElementWithName("input", "", "dueDate");
    const inDueTime = createElementWithName("input", "", "dueTime");
    lblDue.setAttribute("for", "dueDate");
    pDue.textContent = "Due Date:";
    setManyAttributes(inDueDate, {"type":"date", "name":"dueDate", "required":"true", "autocomplete":"off"});
    setManyAttributes(inDueTime, {"type":"time", "name":"dueTime", "required":"true", "autocomplete":"off"});
    inDueDate.defaultValue = task.dueDate;
    inDueTime.defaultValue = task.dueTime;
    lblDue.append(pDue, inDueDate, inDueTime);

    const lblPrio = createElementWithName("label");
    const pPrio = createElementWithName("p");
    const selPrio = createSelectElementWithOptions({"low":"low", "medium":"medium", "high":"high", "very high":"very high"});
    lblPrio.setAttribute("for", "prio");
    pPrio.textContent = "Priority:";
    setManyAttributes(selPrio, {"id":"prio", "name":"prio", "required":"true"});
    selPrio.value = task.prio;
    lblPrio.append(pPrio, selPrio);

    form.addEventListener("submit", () => {
        editTaskOnSubmit(form, task);
        populateStorage();
        updateTaskRow(task);
    });

    form.addEventListener("close", () => {
        form.reset();
        document.querySelector("#modalEditTask").remove();
    })

    field.append(legend, lblName, lblDesc, lblDue, lblPrio, btnSubmit);
    form.append(field);
    modal.append(form);

    return modal;
}


//------------- events -------------//

function updateTaskTable(project) {
    document.querySelector("table").remove();
    const updatedTable = buildTasksTable(project);
    document.querySelector(".table-title").after(updatedTable);
}

function updateTaskRow(task) {
    const oldTr = document.getElementById(task.id);
    const newTr = buildTasksTableRow(task);
    oldTr.after(newTr);
    oldTr.remove();
}

function expandTaskRow(element, imageElement) {
    if (element.style.whiteSpace === "nowrap") {
        element.style.whiteSpace = "wrap";
        imageElement.style.backgroundImage = "url('./assets/triangle-up.svg')";
    } else {
        element.style.whiteSpace = "nowrap";
        imageElement.style.backgroundImage = "url('./assets/triangle-down.svg')";
    }
}

function addTaskOnSubmit(form, project) {
    const data = new FormData(form);

    const name = data.get("name");
    const desc = data.get("desc");
    const dueDate = data.get("dueDate");
    const dueTime = data.get("dueTime");
    const prio = data.get("prio");

    const newTask = new Task(name, desc, dueDate, dueTime, prio);
    project.addTask(newTask);
}

function editTaskOnSubmit(form, task) {
    const data = new FormData(form);

    task.name = data.get("name");
    task.desc = data.get("desc");
    task.dueDate = data.get("dueDate");
    task.dueTime = data.get("dueTime");
    task.prio = data.get("prio");
}

function deleteAndUpdate(task) {
    if (window.confirm("Are you sure you want to delete this task?")) {
        const indx = Task.allTasks.indexOf(task);
        Task.allTasks.splice(indx, 1);
        populateStorage();
        document.getElementById(task.id).remove();
    }
}