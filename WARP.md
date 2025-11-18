# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands and workflows

### Preview the site locally

- Open `index.html` directly in your browser to preview the site. No build step, package manager, or dev server is required.

If you prefer to run a simple static HTTP server (for example, to mirror production hosting behavior), you can use any available tool in your environment, such as:

- Python (if installed): `python -m http.server 8000` and then open `http://localhost:8000/index.html`.

There is currently no configured build, lint, or automated test tooling in this repository (no `package.json`, `pyproject.toml`, or similar manifest files). If you introduce a framework or toolchain (e.g. React/Next.js, bundlers, linters, or test runners), update this file with the relevant commands.

## High-level architecture

This repository is a small static marketing site for **Eyimofe Bakery Store**, with a classic HTML/CSS/JS split:

- `index.html` is the single-page entrypoint and defines the document structure:
  - A hero header with the bakery name, tagline, and "View Our Menu" anchor link to `#menu`.
  - An `#about` section describing the bakery.
  - A `#menu` section listing core offerings (fresh bread, cakes & treats, pastries) in a card grid.
  - A `#contact` section with placeholders for phone, email, and address.
  - A footer that displays the current year dynamically.
- `styles.css` centralizes presentation:
  - Uses CSS custom properties for the brand palette (`--brand-color`, `--brand-dark`, `--brand-light`, `--text-color`).
  - Defines layout and typography for the hero, sections, card grid, and contact list.
  - Handles basic responsive behavior via a mobile-focused media query.
- `main.js` contains the only JavaScript behavior:
  - On `DOMContentLoaded`, finds the `#year` span in the footer and sets it to the current year.
- `assets/` is reserved for static images and brand assets, referenced from `styles.css` (e.g. hero background placeholder) and potentially from `index.html` in the future.

In its current form, the site is entirely client-side and static, with no backend, routing, or build pipeline. All changes are applied by editing `index.html`, `styles.css`, `main.js`, and assets directly.