import CVBuilder from "./cv-builder.js";

const PageCreation = (function () {
    function init(elementToInject = document.body, personObject) {
        const parentElement = elementToInject;

        const header = createHeader(personObject);
        const info = createPersonInfo(personObject);
        const skills = createSkills(personObject);
        const education = createEducation(personObject);
        const experience = createExperience(personObject);
        const acrossInternet = createAcrossInternet(personObject);

        header.append(
            info,
        );

        parentElement.append(
            header,
            skills,
            education,
            experience,
            acrossInternet,
        );
    }

    function createHeader(personObject) {
        const headerContainer = CVBuilder.createContainerDOM(`header u-my-1`, `header`);
        const fullName = CVBuilder.createPersonNameDOM(`${personObject?.name?.first} ${personObject?.name?.last}`);
        const job = CVBuilder.createPersonJobDOM(personObject?.job);

        headerContainer.append(
            fullName,
            job,
        );

        return headerContainer;
    }

    function createPersonInfo(mainObject) {
        const list = CVBuilder.createListDOM(`first-list`);
        const street = CVBuilder.createItemDOM(`street`, `${mainObject?.address?.street.number} ${mainObject?.address?.street.name}`);
        const cityAndState = CVBuilder.createItemDOM(`city-and-st`, `${mainObject?.address?.city} ${mainObject?.address?.state.number}`);
        const phone = CVBuilder.createItemDOM(`phone`, mainObject?.phoneNumber);
        const email = CVBuilder.createItemDOM(`email`, mainObject?.email);

        list.append(
            street,
            cityAndState,
            phone,
            email,
        );

        return list;
    }

    function createSkills(personObject) {
        const skillsContainer = CVBuilder.createContainerDOM(`skills u-my-1`, `skills`);
        const skillsTitle = CVBuilder.createSectionTitle(`skills`, `person-skills-title`, `title-level-1`);
        const allSkills = document.createElement(`p`);
        allSkills.textContent = CVBuilder.addSeparatedItems(personObject?.skills);

        skillsContainer.append(
            skillsTitle,
            allSkills,
        );

        return skillsContainer;
    }

    function createEducation(mainObject) {
        const educationContainer = CVBuilder.createContainerDOM(`education u-my-1`, `education`);
        const educationTitle = CVBuilder.createSectionTitle(`education`, `person-education`, `title-level-1`);
        const educationSubTitle = CVBuilder.createSectionTitle(`education`, `person-school-name`, `title-level-2`);
        const educationDuration = document.createElement(`p`);
        const educationActivities = document.createElement(`p`);
        educationDuration.textContent = `${mainObject?.education?.duration?.from} to ${mainObject?.education?.duration?.to}`;
        educationSubTitle.textContent = `${mainObject?.education?.school?.name}, ${mainObject?.education?.school?.location} - ${mainObject?.education?.school?.degree}`;
        educationActivities.textContent = CVBuilder.addSeparatedItems(mainObject?.education?.activities);

        educationContainer.append(
            educationTitle,
            educationSubTitle,
            educationDuration,
            educationActivities,
        );

        return educationContainer;
    }

    function createExperience(mainObject) {
        const experienceContainer = CVBuilder.createContainerDOM(`experience u-my-1`, `experience`);
        const experienceTitleLevel1 = CVBuilder.createSectionTitle(`experience`, `person-experience`, `title-level-1`);

        experienceContainer.append(experienceTitleLevel1);

        for (let i = 0; i < mainObject.experience.length; i++) {
            const current = mainObject?.experience[i];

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

        return experienceContainer;
    }

    function createAcrossInternet(mainObject) {
        const acrossInternetContainer = CVBuilder.createContainerDOM(`across-internet u-my-1`, `across-internet`);
        const acrossInternetTitle = CVBuilder.createSectionTitle(`Across Internet`, `across-internet-title`, `title-level-1`);

        const allSocialLinks = document.createElement(`p`);

        for (let i = 0; i < mainObject.social.length; i++) {
            const current = mainObject.social[i];
            const link = document.createElement(`a`);

            link.href = current.url;
            link.textContent = current.name;

            allSocialLinks.insertAdjacentElement(`afterbegin`, link);

            if (i > 0) {
                continue;
            }

            allSocialLinks.insertAdjacentText(`afterbegin`, ` - `);
        }

        acrossInternetContainer.append(
            acrossInternetTitle,
            allSocialLinks,
        );

        return acrossInternetContainer;
    }

    return {
        init,
    };
})();

PageCreation.init(document.body, CVBuilder.person);
