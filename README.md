# ABDUL QAYYUM — THE SERIES

![Abdul Qayyum — The Series portfolio artwork](public/assets/og-image.jpg)

**A cinematic portfolio for enterprise data, analytics and AI.** Built with React, TypeScript and Vite, the experience presents career episodes, selected case studies and a recruiter-friendly profile.

![React](https://img.shields.io/badge/React-18-20232a?logo=react&logoColor=61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white) ![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-f38020?logo=cloudflare&logoColor=white)

A cinematic portfolio for Abdul Qayyum Kadri, AI & Data Solutions Architect. It presents enterprise data engineering and Power BI work as case studies, highlight reels, and career episodes.

## Cloudflare Pages

Use the project root as the build root. Select the React (Vite) preset, set the build command to `npm run build`, and set the output directory to `dist`. Use Node.js 22. Cloudflare Pages installs the dependencies before building.

Set `PORTFOLIO_SITE_URL` in the Pages build environment to the final HTTPS origin, for example `https://portfolio.example.com`. This controls canonical URLs, social previews, and the sitemap. Without it, the build uses `https://www.kreativetechhub.com`.

For a direct upload, run `npm ci` and `npm run build` locally, then upload the contents of `dist/` to a Pages Direct Upload project. The directory includes the interactive homepage, recruiter profile, case-study pages, assets, and sitemap. The existing `.htaccess` is for Apache hosting and has no effect on Pages.

Cloudflare references

- [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)

## Local development

```bash
npm ci
npm run dev -- --host localhost --port 5173 --strictPort
```

Open http://localhost:5173/. Run `npm run build` to check TypeScript and generate the local build in `dist/`.

## Updating the portfolio

| Content | Where to edit |
| --- | --- |
| Name, role, summary, availability, and contact | `profile` in [src/data/portfolio.ts](src/data/portfolio.ts) |
| Work history, education, and case studies | `experience`, `education`, and `projects` |
| Skills, achievements, and certifications | `skillCategories`, `skillEvidence`, `achievements`, and `certifications` |
| Career episodes, highlights, and viewing profiles | `seasons`, `topPicks`, `introSlides`, and `viewerProfiles` |
| Downloadable résumé | `public/assets/Abdul_Qayyum_Kadri_Resume.pdf` |
| Page titles, descriptions, sitemap, and structured data | `scripts/static-portfolio.ts` |

The preview uses the supplied headshot. To regenerate the WebP assets and social preview from a headshot, run `npm run images -- "path/to/headshot.png"` and set the image description in `profile.portrait.alt`. A transparent headshot works best with the existing image reveal.

## Interactions

- The opening sequence leads to the original profile selector. Each profile orders the same sections differently.
- Case studies use a pinned horizontal sequence on desktop, and a swipe rail on smaller screens and with reduced motion enabled.
- In the highlight reel, Space pauses and the arrow keys change slides. Esc closes the reel, case studies, and résumé viewer.

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lenis. Adapted from the [Portfolio Series source template](https://github.com/Sushmitadasari/Portfolio_series).

