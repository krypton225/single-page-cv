import CVBuilder from "./cv-builder.js";

const PageCreation = (function () {
    function init(elementToInject = document.body, personObject) {
        const parentElement = elementToInject;

        const header = createHeader();

        const baseInfo = createBaseInfo(personObject);
        const addressContainer = createAddressInfo(personObject, header);

        const skills = createSkills(personObject);

        const education = createEducation(personObject);

        const experienceContainer = createExperience(personObject);
        const experienceWithAllItems = createExperienceItems(personObject, experienceContainer);

        const acrossInternetContainer = createAcrossInternetContainer(personObject);
        const acrossInternetItems = createAcrossInternetLinks(personObject);

        header.append(
            ...baseInfo,
            addressContainer,
        );

        acrossInternetContainer.append(
            acrossInternetItems,
        );

        parentElement.append(
            header,
            skills,
            education,
            experienceWithAllItems,
            acrossInternetContainer,
        );

        return parentElement;
    }

    function createHeader() {
        const headerContainer = CVBuilder.createContainerDOM(`header u-my-1`, `header`);

        return headerContainer;
    }

    function createBaseInfo(person) {
        const fullName = CVBuilder.createPersonNameDOM(`${person?.name?.first} ${person?.name?.last}`);
        const job = CVBuilder.createPersonJobDOM(person?.job);

        return [fullName, job];
    }

    function createAddressInfo(person) {
        const address = person?.address;

        const list = CVBuilder.createListDOM(`first-list`);
        const street = CVBuilder.createItemDOM(`street`, `${address?.street.number} ${address?.street.name}`);
        const cityAndState = CVBuilder.createItemDOM(`city-and-st`, `${address?.city} ${address?.state.number}`);
        const phone = CVBuilder.createItemDOM(`phone`, person?.phoneNumber);
        const email = CVBuilder.createItemDOM(`email`, person?.email);

        list.append(
            street,
            cityAndState,
            phone,
            email,
        );

        return list;
    }

    function createSkills(person) {
        const container = CVBuilder.createContainerDOM(`skills u-my-1`, `skills`);
        const title = CVBuilder.createSectionTitle(`skills`, `person-skills-title`, `title-level-1`);
        const arrayOfSkills = document.createElement(`p`);

        arrayOfSkills.textContent = CVBuilder.addSeparatedItems(person?.skills);

        container.append(
            title,
            arrayOfSkills,
        );

        return container;
    }

    function createEducation(person) {
        const education = person?.education;

        const container = CVBuilder.createContainerDOM(`education u-my-1`, `education`);
        const title = CVBuilder.createSectionTitle(`education`, `person-education`, `title-level-1`);
        const subTitle = CVBuilder.createSectionTitle(`education`, `person-school-name`, `title-level-2`);
        const duration = document.createElement(`p`);
        const activities = document.createElement(`p`);

        duration.textContent = `${education?.duration?.from} to ${education?.duration?.to}`;
        subTitle.textContent = `${education?.school?.name}, ${education?.school?.location} - ${education?.school?.degree}`;
        activities.textContent = CVBuilder.addSeparatedItems(education?.activities);

        container.append(
            title,
            subTitle,
            duration,
            activities,
        );

        return container;
    }

    function createExperience(person) {
        const container = CVBuilder.createContainerDOM(`experience u-my-1`, `experience`);
        const titleFirstLevel = CVBuilder.createSectionTitle(`experience`, `person-experience`, `title-level-1`);

        container.append(titleFirstLevel);

        return container;
    }

    function createExperienceItems(person, container) {
        const experience = person?.experience;

        for (let i = 0; i < experience.length; i++) {
            const current = experience[i];

            const titleSecondLevel = CVBuilder.createSectionTitle(`${current?.name}, ${current?.location} - ${current?.jobTitle}`, `experience-${i}`, `title-level-2`);

            const duration = document.createElement(`p`);
            duration.textContent = `${current?.duration?.from} to ${current?.duration?.to}`;

            const list = CVBuilder.createListDOM(`${current.name}-${i}`, false, `u-my-1`);

            for (let j = 0; j < current.achievements.length; j++) {
                const item = CVBuilder.createItemDOM(``, current.achievements[j]);

                list.appendChild(item);
            }

            container.append(
                titleSecondLevel,
                duration,
                list,
            );
        }

        return container;
    }

    function createAcrossInternetContainer() {
        const container = CVBuilder.createContainerDOM(`across-internet u-my-1`, `across-internet`);
        const title = CVBuilder.createSectionTitle(`Across Internet`, `across-internet-title`, `title-level-1`);

        container.append(
            title,
        );

        return container;
    }

    function createAcrossInternetLinks(person) {
        const linksContainer = document.createElement(`p`);

        const social = person?.social;

        for (let i = 0; i < social.length; i++) {
            const current = social[i];
            const link = document.createElement(`a`);

            link.href = current.url;
            link.textContent = current.name;

            linksContainer.insertAdjacentElement(`afterbegin`, link);

            if (i > 0) {
                continue;
            }

            linksContainer.insertAdjacentText(`afterbegin`, ` - `);
        }

        return linksContainer;
    }

    return {
        init,
    };
})();

PageCreation.init(document.body, CVBuilder.person);
