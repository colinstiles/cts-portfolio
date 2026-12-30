# GIS Portfolio

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Personal GIS portfolio site for Colin T. Stiles, hosted on GitHub Pages.

Live site: [colinstiles.com](https://colinstiles.com)

Last Updated: 2026-12-30

## Overview

This repository contains a static portfolio website built with HTML, CSS, and JavaScript. It highlights geospatial work including:

- web maps, dashboards, and StoryMaps
- GIS automation and notebook-based workflows
- cartographic portfolio pieces
- professional background, affiliations, and technical skills

## Project structure

- `index.html` — main portfolio homepage
- `map-gallery.html` — dedicated map gallery page
- `css/styles.css` — site styling
- `js/scripts.js` — navigation, scrolling, menu, and timeline behavior
- `images/` — image assets, grouped into subfolders:
  - `maps/` — map gallery images
  - `projects/` — project card thumbnails
  - `logos/` — affiliation logos
  - `site/` — profile photo and hero background
  - `favicons/` — favicon and app icons
- `docs/` — downloadable and linked documents (resume PDF, project write-ups)

## Updating content

Most site content is maintained directly in:

- `index.html`
- `map-gallery.html`
- `css/styles.css`
- `js/scripts.js`

After editing, push to the repository and GitHub Pages will publish the updated site.

## Local preview

Because this is a static site, you can preview it with any simple local web server from the repository root. For example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The supported preview uses the pinned Node.js toolchain and port 8080:

```bash
bash scripts/setup.sh
npm run preview
```

Then open `http://localhost:8080`.

## Development environments

Node.js 26.15.1 is the supported toolchain. From the repository root:

```bash
bash scripts/setup.sh
```

That shared script is used by the dev container, Cursor cloud agents, and pull-request CI. Install failures stop the script.

### GitHub Codespaces from a phone browser

1. Open this repository on GitHub in the phone browser.
2. Create a Codespace. The container uses Node.js 26 and runs `scripts/setup.sh`.
3. Preview the site by forwarding port 8080 after starting:

```bash
npm run preview
```

### Cursor cloud agents

Cursor and Grok Build cloud agents read `.cursor/environment.json`, which runs `bash scripts/setup.sh`. After setup, use `npm run build`, `npm run check:html`, and `npm run check:links`.

### WSL2: Reopen in Container

On a Windows PC, open the repository from WSL2 in VS Code or Cursor, then run **Dev Containers: Reopen in Container**. The container image is Node.js 26. Setup runs `bash scripts/setup.sh` and fails if installation fails.

### Secrets

This site does not use environment variables. Do not commit `.env` files or tokens. If a local tool later needs a secret, keep it in an untracked `.env` file or in the host's secret store, never in the repository.

## License

This project is available under the [MIT License](LICENSE.md).
