# ActiveCodeJa React

Marketing website for ActiveCodeJa, built with React and Vite. The current app is a branded landing page for a Jamaica-based technology business, with a hero carousel, services overview, process section, brand story, footer, and responsive navigation for desktop, tablet, and mobile screens.

## Overview

This project currently ships a home page experience with shared site chrome:

- A top navigation bar with desktop links and a mobile/tablet hamburger menu
- A hero section with rotating background images and animated headline text
- A scrolling marquee of value propositions
- A service offering grid
- An "ACTIVE" process section
- An about section with a simulated code/program window
- A final call-to-action section
- A global footer

Routing is set up with `react-router`, but only the `/` route is currently implemented in the app shell.

## Tech Stack

- React 19
- Vite 8
- React Router 7
- Plain CSS per component
- ESLint

## Available Scripts

From the project root, run:

```bash
npm install
npm run dev
```

Useful commands:

- `npm run dev` starts the local Vite development server
- `npm run build` creates a production build in `dist/`
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint across the project

## Project Structure

```text
src/
  assets/         Images and visual assets
  components/     Reusable UI sections and shared layout pieces
  hooks/          Custom React hooks
  pages/          Route-level page components
  App.jsx         App shell and route definitions
  main.jsx        React entry point
  index.css       Global variables and shared base styles
```

Key files:

- `src/App.jsx` renders the global `Nav`, route content, and `Footer`
- `src/pages/Home.jsx` assembles the main landing page sections
- `src/components/Nav.jsx` contains the responsive primary navigation
- `src/components/ProgramWindow.jsx` and `src/hooks/useProgramTyping.js` power the animated code window effect

## Current Routes

- `/` renders the home page
- `*` is wired to `NotFound`, but `src/pages/NotFound.jsx` is currently empty

The navigation and footer include links such as `/services`, `/contact`, `/about`, `/service`, and `/portfolio`, but those routes are not implemented yet in `App.jsx`.

## Design Notes

The app uses CSS custom properties in `src/index.css` for the core palette and type styles, including:

- `--primary-color`
- `--secondary-color`
- `--contrast-color`
- `--highlight-color`

Styling is organized mostly as one CSS file per component, which keeps section-level styling easy to trace.

## Current Status

What is already in place:

- Branded landing page content
- Responsive navigation with animated hamburger/X behavior
- Home page sections composed from reusable components
- Production build support through Vite

Known gaps in the current codebase:

- Several linked routes are still placeholders
- `src/pages/NotFound.jsx` needs an actual not-found UI
- `npm run lint` currently reports existing issues in files outside the README, including `Hero.jsx`, `AboutActiveCode.jsx`, `useProgramTyping.js`, and `src/test.js`

## Next Recommended Steps

1. Implement the missing route pages referenced by the nav and footer.
2. Add a real `NotFound` page.
3. Connect CTA buttons and social icons to real destinations.
4. Resolve the current ESLint issues so linting can pass cleanly.
5. Consider centralizing site content data if more pages or repeated link sets are added.

## Build Verification

The project builds successfully with:

```bash
npm run build
```
