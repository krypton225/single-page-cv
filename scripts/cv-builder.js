import { person } from "./data.js";

const CVBuilder = (function () {
    function createContainerDOM(className = ``, id = ``) {
        const container = document.createElement(`div`);

        container.id = id;
        container.className = className;

        return container;
    }

    function createSectionTitle(title, id, ...classes) {
        const sectionTitle = document.createElement(`h2`);

        sectionTitle.id = id;
        sectionTitle.classList.add(...classes);
        sectionTitle.textContent = title;

        return sectionTitle;
    }

    function createPersonNameDOM(fullName = `Name of person will be here`) {
        const personNameH1 = document.createElement(`h1`);

        personNameH1.className = `u-fs-8`;
        personNameH1.id = `person-name`;
        personNameH1.textContent = fullName;

        return personNameH1;
    }

    function createPersonJobDOM(job = `No job here!`) {
        const personJob = document.createElement(`h2`);

        personJob.className = `title-level-1`;
        personJob.id = `person-job`;
        personJob.textContent = `${person?.job}`;

        return personJob;
    }

    function createListDOM(id = ``, hasRole = true, ...classes) {
        const list = document.createElement(`ul`);

        list.role = hasRole ? `list` : ``;
        list.id = id;
        list.classList.add(...classes);

        return list;
    }

    function createItemDOM(id = ``, content = ``) {
        const li = document.createElement(`li`);

        li.id = id;
        li.textContent = content;

        return li;
    }

    function addSeparatedItems(skills = []) {
        return skills.join(`, `);
    }

    return {
        person: person,

        createContainerDOM,
        createListDOM,
        createItemDOM,
        createSectionTitle,

        createPersonNameDOM,
        createPersonJobDOM,
        addSeparatedItems,
    };
})();

export default CVBuilder;
