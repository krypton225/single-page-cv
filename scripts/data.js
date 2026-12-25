"use strict";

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

export {
    person,
};
