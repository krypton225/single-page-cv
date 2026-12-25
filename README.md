# Single Page CV

A single-page CV rendered entirely with vanilla JavaScript. All content lives in one data file, and the page is built from it through DOM APIs. It is a JavaScript training project with no dependencies and no build step.

## Getting started

```bash
git clone https://github.com/krypton225/single-page-cv.git
cd single-page-cv
```

The scripts are ES modules, which browsers block over `file://`, so serve the folder instead of opening `index.html` directly. Any static server works, for example:

```bash
npx serve
# or
python -m http.server
```

You can also use the Live Server extension in VS Code. Then open the URL the server prints.

## Adding your own details

Edit the `person` object in [scripts/data.js](scripts/data.js). The values in the repository are placeholders.

| Field | Content |
| --- | --- |
| `name` | `first` and `last` |
| `job` | Job title shown under the name |
| `address` | `street` (`number`, `name`), `city`, `state.number` |
| `phoneNumber`, `email` | Contact details |
| `skills` | Array of strings |
| `education` | `school`, `duration` and `activities` |
| `experience` | Array of jobs, each with `name`, `location`, `jobTitle`, `duration` and `achievements` |
| `social` | Array of links, each with `name` and `url` |

To change the colors, edit `--primary` and `--secondary` at the top of [styles/styles.css](styles/styles.css).

## Project structure

```text
├── index.html              Empty page shell that loads the styles and script
├── scripts/
│   ├── data.js             CV content
│   ├── cv-builder.js       Helpers that create DOM elements
│   └── script.js           Builds each section and adds it to the page
└── styles/
    └── styles.css          Theme colors, fluid font sizes and layout
```

## Browser support

Use a current version of Chrome, Edge, Firefox or Safari. The styles rely on CSS `@property` and `dvh` units.
