export function createElementWithName(tagName, className = "", idName = "") {
    const myElement = document.createElement(tagName);

    if (className) {
        myElement.classList.add(className);
    }

    if (idName) {
        myElement.id = idName;
    }

    return myElement;
}

export function checkAndRemoveElementFromParent(parent, child) {
    if (document.querySelector(parent).contains(document.querySelector(child))) {
        document.querySelector(child).remove();
    }
}

export function setManyAttributes(element, attributeObj) {
    for (const key in attributeObj) {
        element.setAttribute(key, attributeObj[key]);
    }
}

export function createSelectElementWithOptions(valueTextObj) {
    const selectEle = document.createElement("select");

    for (const value in valueTextObj) {
        const optionEle = document.createElement("option");
        optionEle.setAttribute("value", value);
        optionEle.textContent = valueTextObj[value];
        
        selectEle.appendChild(optionEle);
    }

    return selectEle;
}

export function formatDateFromInput(date) {
    return date.split("-").reverse().join("/");
}