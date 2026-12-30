# Hlaing Min Han · Portfolio

A responsive personal portfolio built with React, JavaScript, Vite, and clean CSS. Light mode is the default. The theme toggle saves your choice in local storage.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The production output is in `dist/`. Vercel can build this project with `npm run build` and the output directory `dist`.

## Make it yours

- Edit `src/data/profile.js` for your name, email and social links.
- **Add your CV:** export it as a PDF named exactly `cv.pdf` and place it in `src/assets/`. Restart the dev server (or rebuild for deployment). The Download CV button automatically becomes active; hold it for about one second to confirm. No code edits are needed. The downloaded file is named `Hlaing-Min-Han-CV.pdf`. Without the PDF, the button stays disabled.
- Edit `src/data/projects.js` to add projects, screenshots, tags, live URLs, or repository URLs. Covers are illustrative until a screenshot path is provided. Actual screenshots use the editable `imageAlt` field.
- Edit `src/components/Skills.jsx` for tools. Education and experience are stored separately in `src/data/career.js`.
- Update the CSS variables at the top of `src/styles.css` to change colors in either theme.

## Contact behavior

Until an email is configured, the form validates inputs and copies a message draft, with a selectable text fallback. Once `profile.email` is set, the form opens a populated email draft in the visitor's email client. Sending happens in that client. There is no backend submission service.

## Accessibility and motion

Semantic sections, skip navigation, labeled fields, visible keyboard focus, native modal focus management, Escape dismissal, and reduced-motion support are included. Reveals use IntersectionObserver and CSS. The DEVELOPER → DRIVEN typographic loader and perspective zoom entrance and scroll-linked homepage depth use CSS and React, as does the elastic theme switch. The loader holds DEVELOPER and DRIVEN separately; it lasts around approximately four seconds in total (3.22 seconds of typography and a 0.78-second entrance transition); it is skipped for reduced-motion settings and deep links. The Explore my work button has a visible cursor badge, animated hover and a continuous snapshot-based 3D camera zoom into the work page without dimming or tinting the background, with a CSS fallback. No animation or 3D dependency is used.

## Floating tools and stars

The terminal supports local portfolio commands (type help). The chat icon opens contact shortcuts, not an AI chatbot. The meteors use a slightly higher-contrast palette in light mode. Pause or resume the CSS star animation from the terminal panel. Reduced-motion preferences automatically disable the star animation.

## Explore my work
The homepage CTA uses a visible cursor badge and a click-origin camera zoom into the dedicated work page with Figma, Visual Design, GitHub Repositories, and Data Analytics & Visualization. Add your Figma and dashboard share links in `src/data/work.js`.

### Visual design gallery
Copy your original graphic design images to `src/assets/visual-design/` (including optional subfolders). The gallery discovers JPG, JPEG, PNG, WebP, AVIF, GIF and SVG files automatically and turns the filename into the caption. Restart Vite if required, then build and redeploy to publish changes.
