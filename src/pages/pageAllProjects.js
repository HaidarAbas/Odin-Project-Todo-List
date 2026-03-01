import { Project } from "../classes.js";
import { createElementWithName, setManyAttributes } from "../DOMHelpers.js";
import { pageProjectTasks } from "./pageProjectTasks.js";
import { populateStorage } from "../storageFunctions.js";
import { populateRecentProjects } from "./sidebar.js";

export function pageAllProjects(parentElement) {
    const main = document.querySelector(".main");
    main.classList.replace(main.classList[1], "all-groups");

    const mainTitle = createElementWithName("div", "main-title");
    const projectsContainer = createElementWithName("div", "projects-container");
    const btnAddProject = btnNewProject();
    const modalAdd = modalAddProject();

    mainTitle.textContent = "All Projects";

    updateCardContainer(projectsContainer, btnAddProject);
    
    parentElement.append(mainTitle, projectsContainer, modalAdd);
}

function buildProjectCard(project) {
    const cardContainer = createElementWithName("div", "card-container");
    const card = createElementWithName("div", "project-card");

    const pProjectName = createElementWithName("p", "project-name");
    const divider = createElementWithName("div", "divider");
    const projectDesc = createElementWithName("div", "project-desc");
    const pProjectDesc = createElementWithName("p");
    const clickOverlay = createElementWithName("div", "project-click-overlay");
    const projectBtns = createElementWithName("div", "project-btns");
    const btnDel = createElementWithName("button", "btn-pro-del");
    const btnShare = createElementWithName("button", "btn-pro-share");
    const btnEdit = createElementWithName("button", "btn-pro-edit");

    pProjectName.textContent = project.name;
    pProjectDesc.textContent = project.desc;
    btnDel.setAttribute("title", "delete");
    btnShare.setAttribute("title", "share");
    btnEdit.setAttribute("title", "edit");

    clickOverlay.addEventListener("click", () => {
        const main = document.querySelector(".main");
        main.innerHTML = "";
        pageProjectTasks(main, project);
    })

    btnDel.addEventListener("click", () => {
        deleteAndUpdateStorage(project);
        populateRecentProjects();
    });

    btnShare.addEventListener("click", () => {alert("Haha this does nothing. Fool  ; )")});

    btnEdit.addEventListener("click", () => {
        const modalEdit = modalEditProject(project);
        document.querySelector(".main").appendChild(modalEdit);
        modalEdit.showModal();
    });

    projectBtns.append(btnDel, btnShare, btnEdit);
    projectDesc.append(pProjectDesc);
    card.append(pProjectName, divider, projectDesc, clickOverlay, projectBtns);
    cardContainer.append(card);

    return cardContainer;
}

function btnNewProject() {
    const cardContainer = createElementWithName("div", "card-container");
    cardContainer.classList.add("button-container");
    const btnCard = createElementWithName("div", "button-card");
    const btn = createElementWithName("button", "add-task");
    const spn = createElementWithName("span");
    const pSymbol = createElementWithName("p", "", "btnAddSymbol");
    const pText = createElementWithName("p", "", "btnAddText");

    pSymbol.textContent = "+";
    pText.textContent = "Add Project";

    btn.addEventListener("click", () => {document.querySelector("#modalAddProject").showModal()});

    spn.append(pSymbol, pText);
    btn.append(spn);
    btnCard.append(btn);
    cardContainer.append(btnCard);

    return cardContainer;
}

function modalAddProject() {
    const modal = createElementWithName("dialog", "", "modalAddProject");   
    const form = createElementWithName("form", "frmAddProject");
    const fieldset = createElementWithName("fieldset");
    const legend = createElementWithName("legend");
    const lblName = createElementWithName("label");
    const lblDesc = createElementWithName("label");
    const btnSubmit = createElementWithName("button");
    const pName = createElementWithName("p");
    const inputName = createElementWithName("input", "", "name");
    const pDesc = createElementWithName("p");
    const inputDesc = createElementWithName("textarea", "", "desc");

    setManyAttributes(form, {"method":"dialog", "autocomplete":"off"});
    lblName.setAttribute("for", "name");
    lblDesc.setAttribute("for", "desc");
    btnSubmit.setAttribute("type", "submit");
    setManyAttributes(inputName, {"name":"name", "type":"text", "required":"true", "autocomplete":"off"});
    setManyAttributes(inputDesc, {"name":"desc", "required":"true", "autocomplete":"off"});

    legend.textContent = "New Project";
    btnSubmit.textContent = "Submit";
    pName.textContent = "Project name:";
    pDesc.textContent = "Description:";

    form.addEventListener("submit", () => {
        addProjectOnSubmit(form);
        updateCardContainer(document.querySelector(".projects-container"), document.querySelector(".button-container"));
        populateStorage();
    });

    modal.addEventListener("close", () => {
        form.reset();
        populateRecentProjects();
    });

    lblDesc.append(pDesc, inputDesc);
    lblName.append(pName, inputName);
    fieldset.append(legend, lblName, lblDesc, btnSubmit);
    form.append(fieldset);
    modal.append(form);

    return modal;
}

function modalEditProject(project) {
    const modal = createElementWithName("dialog", "", "modalEditProject");   
    const form = createElementWithName("form", "frmEditProject");
    const fieldset = createElementWithName("fieldset");
    const legend = createElementWithName("legend");
    const lblName = createElementWithName("label");
    const lblDesc = createElementWithName("label");
    const btnSubmit = createElementWithName("button");
    const pName = createElementWithName("p");
    const inputName = createElementWithName("input", "", "name");
    const pDesc = createElementWithName("p");
    const inputDesc = createElementWithName("textarea", "", "desc");

    setManyAttributes(form, {"method":"dialog", "autocomplete":"off"});
    lblName.setAttribute("for", "name");
    lblDesc.setAttribute("for", "desc");
    btnSubmit.setAttribute("type", "submit");
    setManyAttributes(inputName, {"name":"name", "type":"text", "required":"true", "autocomplete":"off"});
    setManyAttributes(inputDesc, {"name":"desc", "required":"true", "autocomplete":"off"});

    legend.textContent = "Edit Project";
    btnSubmit.textContent = "Submit";
    pName.textContent = "Project name:";
    pDesc.textContent = "Description:";
    inputName.defaultValue = project.name;
    inputDesc.defaultValue = project.desc;

    form.addEventListener("submit", () => {
        editProjectOnSubmit(form, project);
        updateCardContainer(document.querySelector(".projects-container"), document.querySelector(".button-container"));
        populateStorage();
    });

    modal.addEventListener("close", () => {
        form.reset();
        document.querySelector("#modalEditProject").remove();
    });

    lblDesc.append(pDesc, inputDesc);
    lblName.append(pName, inputName);
    fieldset.append(legend, lblName, lblDesc, btnSubmit);
    form.append(fieldset);
    modal.append(form);

    return modal;
}

function updateCardContainer(container, btn) {
    container.innerHTML = "";

    for (const project of Project.allProjects) {
        const card = buildProjectCard(project);
        container.appendChild(card);
    }

    container.append(btn);
}

//------------- events -------------//

function addProjectOnSubmit(form) {
    const data = new FormData(form);

    const name = data.get("name");
    const desc = data.get("desc");

    const newPro = new Project(name, desc);
}

function editProjectOnSubmit(form, project) {
    const data = new FormData(form);

    project.name = data.get("name");
    project.desc = data.get("desc");
}

function deleteAndUpdateStorage(project) {
    if (window.confirm("Are you sure you want to delete this project?")) {
        const indx = Project.allProjects.indexOf(project);
        Project.allProjects.splice(indx, 1);
        updateCardContainer(document.querySelector(".projects-container"), document.querySelector(".button-container"));
        populateStorage();
    }
}