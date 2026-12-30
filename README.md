"# Santhosh Mudavath — Developer Portfolio

Responsive portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`.

## Deploy to Vercel

Import the repository in Vercel and use the default Vite settings:

- Build command: `npm run build`
- Output directory: `dist`

## Deploy to GitHub Pages

The included GitHub Actions workflow builds the Vite app and publishes `dist/` to GitHub Pages when changes are pushed to `main`. In the repository, enable **Settings → Pages → Build and deployment → GitHub Actions**. The existing custom domain is copied into the generated site.

## Contact form

The form validates the entered details and opens a prepared `mailto:` draft in the visitor's email application. It does not send messages to a server."
