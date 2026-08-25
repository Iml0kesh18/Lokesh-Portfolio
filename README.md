# Lokesh Patil — 3D Portfolio

A React + Vite portfolio with a Three.js 3D background, responsive sections, project cards, skills, education, certifications, contact details, and downloadable resume.

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES6+)
- Three.js
- CSS

## Local development

Prerequisite: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite, normally `http://localhost:5173/`.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` creates `dist/` and also creates `dist/404.html`. The 404 copy lets the custom client-side router continue working when a GitHub Pages route is refreshed directly.

## GitHub Pages deployment

This project is configured for the repository:

`Iml0kesh18/Lokesh-Portfolio`

The Vite base path is `/Lokesh-Portfolio/` and deployment is handled automatically by `.github/workflows/deploy.yml` whenever `main` is pushed.

1. Create the GitHub repository `Lokesh-Portfolio`.
2. Push this project to the `main` branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab and wait for the deployment workflow to finish.
6. The site will be available at:

`https://iml0kesh18.github.io/Lokesh-Portfolio/`

Do not use the old `gh-pages` branch deployment for this project. The repository is deployed from `main` through GitHub Actions.

## Project structure

```text
src/
├── main.jsx
├── App.jsx
├── data.js
├── routeConfig.js
├── RouteLink.jsx
├── usePathname.js
├── ThreeBackground.jsx
├── Navbar.jsx
├── Footer.jsx
└── sections/

public/
├── assets/
│   ├── profile.jpg
│   ├── art-exhibit.png
│   ├── student-management.jpg
│   ├── Lokesh_Patil_Resume.pdf
│   └── Javascript_Certificate.pdf
└── icons.svg

.github/workflows/deploy.yml
scripts/create-404.mjs
vite.config.js
```

## Routes

| Route | Page |
|---|---|
| `/` | Home / Hero |
| `/about` | About |
| `/projects` | Projects |
| `/skills` | Skills |
| `/education` | Education |
| `/certifications` | Certifications |
| `/contact` | Contact |

The custom router automatically handles the GitHub Pages repository prefix (`/Lokesh-Portfolio/`).
