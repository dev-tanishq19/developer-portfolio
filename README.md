# Tanishq Kalra — Portfolio

A premium, dark-minimalist personal portfolio website for web developer Tanishq Kalra.

Built with **React**, **Vite** and **Tailwind CSS v4**, using **Lucide** icons.

## Tech stack

- React 19
- Vite 8
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Lucide React icons

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Production build
npm run build

# Preview the production build locally
npm run preview

# Lint
npm run lint
```

## Customising content

All site content (name, email, social links, skills, projects, services) lives in one
file: `src/data/site.js`. Edit it there — nothing else needs to change.

Key items to update before going live:

- `email` — your real contact email
- `github` / `linkedin` — your real profile URLs
- `projects[].githubUrl` — the GitHub repo link for each project (currently empty)

## Deploying

The site is a static Vite build — the `dist/` folder can be hosted anywhere static files are served.

### Vercel

```bash
npm i -g vercel
vercel
```

Import the repo at vercel.com, or run `vercel --prod` from the project root.
Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod
```

Build command: `npm run build`. Publish directory: `dist`.

### GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

(Set `base: "./"` in `vite.config.js` for a project-page subpath.)

## Project structure

```
src/
├── App.jsx              # Page assembly
├── main.jsx             # React entry
├── index.css            # Tailwind + design tokens
├── data/
│   └── site.js          # All editable content
└── components/
    ├── Navigation.jsx   # Header + responsive mobile menu
    ├── Hero.jsx         # Intro headline + CTAs
    ├── About.jsx        # Professional introduction
    ├── Skills.jsx       # Technical skill categories
    ├── Projects.jsx     # Featured projects
    ├── ProjectPreview.jsx  # Inline SVG site preview
    ├── Services.jsx     # Services offered
    ├── Contact.jsx      # Contact channels
    ├── Footer.jsx       # Copyright + social + back-to-top
    └── SectionHeading.jsx  # Shared section header
```

## Accessibility & performance

- Semantic landmarks, labelled sections and `aria` attributes
- Keyboard-visible focus states, Escape-closes-mobile-menu
- `prefers-reduced-motion` respected
- Inline SVG project previews (no image requests, no layout shift)
- System font fallbacks, preconnected Google Fonts
