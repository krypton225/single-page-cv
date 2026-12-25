"use strict";

const CVBuilder = (function () {
    const person = {
        name: {
            first: `Khaled`,
            last: `Mohamed`,
        },

        job: `Junior Front End Developer`,

        address: {
            street: {
                number: 123,
                name: `My Street`,
            },

            city: `New York`,

            state: {
                number: 12345,
            },
        },

        phoneNumber: `(123) 456-7890`,

        email: `my.email@domain.com`,

        skills: [
            `HTML`,
            `CSS`,
            `SCSS`,
            `SASS`,
            `Less`,
            `Bootstrap`,
            `Figma To Design`,
            `Responsive Web Design`,
            `Presentation`,
        ],

        education: {
            school: {
                name: `My School Name`,
                location: `School Location`,
                degree: `My Degree`,
            },

            duration: {
                from: `Oct. 2016`,
                to: `Jul. 2020`,
            },

            activities: [
                `Presentation`,
                `Problem Solving`,
            ],
        },

        experience: [
            {
                name: `Current Company`,
                location: `Location 1`,
                jobTitle: `UI Developer`,
                duration: {
                    from: `Mar. 2023`,
                    to: `Current`,
                },
                achievements: [
                    `Create new CSS architecture`,
                    `Using AI tools like Claude`,
                ],
            },
            {
                name: `First Company`,
                location: `Location 2`,
                jobTitle: `UI Developer`,
                duration: {
                    from: `Jan. 2020`,
                    to: `Mar. 2023`,
                },
                achievements: [
                    `Communication Skills`,
                    `Clean Code`,
                ],
            },
        ],

        social: [
            {
                name: `LinkedIn`,
                url: `https://www.linkedin.com`,
            },
            {
                name: `GitHub`,
                url: `https://www.github.com`,
            }
        ],
    };

    Object.freeze(person);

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
