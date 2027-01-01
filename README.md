# BioResearch Hub

BioResearch Hub is an independent educational website for exploring biology, biotechnology, laboratory methods, and scientific thinking. Its editorial approach favors clear explanations, careful context, and responsible descriptions of evidence.

> BioResearch Hub is not an official university, laboratory, scientific journal, or medical organization. Its content is educational and is not medical advice or a substitute for laboratory training and supervision.

## Features

- Responsive, accessible single-page website with keyboard-friendly navigation and reduced-motion support.
- Research-area cards with interactive topic overviews.
- Introductory descriptions of seven laboratory techniques, with an explicit laboratory safety reminder.
- Searchable and filterable learning library covering six subject categories.
- Clearly labeled sample editorial explainers with dates and source/reference disclosures.
- Article and topic details in accessible native dialog views.
- Self-hosted SVG illustrations and favicon; no framework, backend, or paid service.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- SVG illustrations

## Project structure

```text
.
├── assets/
│   ├── favicon.svg
│   └── molecular-hero.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Run locally

No build step or dependency installation is required. Open `index.html` in a browser, or serve this directory with any static HTTP server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Push the project files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and the `/ (root)` folder, then save.
5. After GitHub Pages finishes publishing, open the URL shown in the Pages settings.

The site uses relative asset paths and can be served directly from the repository root without a build pipeline.
