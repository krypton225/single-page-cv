import CVBuilder from "./cv-builder.js";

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

