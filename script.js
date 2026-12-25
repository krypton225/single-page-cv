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

const body = document.body;

const person = CVBuilder.person;

const headerContainer = CVBuilder.createContainerDOM(`header u-my-1`, `header`);
const fullName = CVBuilder.createPersonNameDOM(`${person?.name?.first} ${person?.name?.last}`);
const job = CVBuilder.createPersonJobDOM(person?.job);
const list1 = CVBuilder.createListDOM(`first-list`);
const street = CVBuilder.createItemDOM(`street`, `${person?.address?.street.number} ${person?.address?.street.name}`);
const cityAndSt = CVBuilder.createItemDOM(`city-and-st`, `${person?.address?.city} ${person?.address?.state.number}`);
const phone = CVBuilder.createItemDOM(`phone`, person.phoneNumber);
const email = CVBuilder.createItemDOM(`email`, person.email);

const skillsContainer = CVBuilder.createContainerDOM(`skills u-my-1`, `skills`);
const skillsTitle = CVBuilder.createSectionTitle(`skills`, `person-skills-title`, `title-level-1`);
const allSkills = document.createElement(`p`);
allSkills.textContent = CVBuilder.addSeparatedItems(person?.skills);

const educationContainer = CVBuilder.createContainerDOM(`education u-my-1`, `education`);
const educationTitle = CVBuilder.createSectionTitle(`education`, `person-education`, `title-level-1`);
const educationSubTitle = CVBuilder.createSectionTitle(`education`, `person-school-name`, `title-level-2`);
const educationDuration = document.createElement(`p`);
const educationActivities = document.createElement(`p`);
educationDuration.textContent = `${person?.education?.duration?.from} to ${person?.education?.duration?.to}`;
educationSubTitle.textContent = `${person?.education?.school?.name}, ${person?.education?.school?.location} - ${person?.education?.school?.degree}`;
educationActivities.textContent = CVBuilder.addSeparatedItems(person?.education?.activities);

const acrossInternetContainer = CVBuilder.createContainerDOM(`across-internet u-my-1`, `across-internet`);
const acrossInternetTitle = CVBuilder.createSectionTitle(`Across Internet`, `across-internet-title`, `title-level-1`);
const allSocialLinks = document.createElement(`p`);

for (let i = 0; i < person.social.length; i++) {
    const current = person.social[i];
    const link = document.createElement(`a`);

    link.href = current.url;
    link.textContent = current.name;

    allSocialLinks.insertAdjacentElement(`afterbegin`, link);

    if (i > 0) {
        continue;
    }

    allSocialLinks.insertAdjacentText(`afterbegin`, ` - `);
}

const experienceContainer = CVBuilder.createContainerDOM(`experience u-my-1`, `experience`);
const experienceTitleLevel1 = CVBuilder.createSectionTitle(`experience`, `person-experience`, `title-level-1`);

experienceContainer.append(experienceTitleLevel1);

for (let i = 0; i < person.experience.length; i++) {
    const current = person?.experience[i];

    const experienceTitleLevel2 = CVBuilder.createSectionTitle(`${current?.name}, ${current?.location} - ${current?.jobTitle}`, `experience-${i}`, `title-level-2`);

    const duration = document.createElement(`p`);
    duration.textContent = `${current?.duration?.from} to ${current?.duration?.to}`;

    const list = CVBuilder.createListDOM(`${current.name}-${i}`, false, `u-my-1`);

    for (let j = 0; j < current.achievements.length; j++) {
        const item = CVBuilder.createItemDOM(``, current.achievements[j]);

        list.appendChild(item);
    }

    experienceContainer.append(
        experienceTitleLevel2,
        duration,
        list,
    );
}

list1.append(
    street,
    cityAndSt,
    phone,
    email,
);

headerContainer.append(
    fullName,
    job,
    list1,
);

skillsContainer.append(
    skillsTitle,
    allSkills,
);

educationContainer.append(
    educationTitle,
    educationSubTitle,
    educationDuration,
    educationActivities,
);

acrossInternetContainer.append(
    acrossInternetTitle,
    allSocialLinks,
);

body.append(
    headerContainer,
    skillsContainer,
    educationContainer,
    experienceContainer,
    acrossInternetContainer,
);
