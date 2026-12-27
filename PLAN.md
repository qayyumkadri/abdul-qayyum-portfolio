# ABDUL QAYYUM — THE SERIES development plan

## Phase 1 — Local development setup

Completed on 11 December 2026.

- [x] Clone the source directly into the requested OneDrive project folder.
- [x] Install the locked npm dependencies with `npm ci`.
- [x] Run `npm run build` to verify TypeScript and Vite.
- [x] Start Vite on http://localhost:5173/ and confirm the browser connects to its hot module replacement client.
- [x] Open the original site in the browser and check its opening, profile selection, homepage, intro replay, project details, and résumé viewer.
- [x] Check the browser console during the smoke test. It reported zero errors or warnings.
- [x] Record the workflow in AGENTS.md and leave the server running for review.

The source and dependency lockfile match the upstream checkout. The local build passed with a Node.js module registration deprecation warning. npm reported two high-severity audit findings in the locked dependencies.

## Phase 2 — Rebranding

- [x] Replace the template biography, experience, project examples, skills, credentials, résumé, and contact links with Abdul Qayyum Kadri's information.
- [x] Add résumé-based case studies and general availability for senior roles.
- [x] Apply the Abdul Qayyum name and generate the artwork and share image from his supplied transparent headshot.
- [x] Verify the opening, profile switcher, highlight reel, case studies, and résumé viewer in the browser. The browser console reported zero errors or warnings.
- [x] Use AI & Data Solutions Architect as the single role line on the welcome screen.
- [x] Document the GitHub Copilot usage pipeline and weekly manager reporting workflow.
- [x] Document the SAP BEx to Power BI shipping migration, from source selection through shipment status reporting.
- [x] Replace the downloadable résumé and responsive portrait assets with the 12 December 2026 files.
- [x] Highlight AI-assisted development, conversational analytics, and AI adoption reporting in the portfolio.
- [x] Feature the Procurement Intelligence System and order case studies with recent work first.
- [x] Use worldwide availability on the main site and retain the original target wording in the downloadable résumé.
- [x] Match the website résumé section order to the PDF and lead the About section with business impact.
- [x] Start the documentary soundtrack on viewer profile selection and add a navigation sound toggle.
- [ ] Review the local preview and collect feedback for design refinements.

## Hostinger release preparation

- [x] Verify the production build at 320, 390, 768, 1024, and 1440 CSS pixels. Exercise mobile navigation, case studies, résumé, and soundtrack and verify desktop case navigation and keyboard closing.
- [x] Eliminate document-level horizontal overflow caused by the animated mobile case-study rail.
- [x] Defer the portfolio sections, self-host fonts, and compress responsive portraits. Initial JavaScript decreased from 118.3 KB to 105.2 KB gzip and the 1100-pixel portrait from 262.1 KB to 179.6 KB.
- [x] Validate the static recruiter profile, four case-study pages, canonical links, metadata, structured data, robots, and sitemap in the local production preview.
- [x] Prepare the Hostinger ZIP and document the upload and Search Console steps.
- [x] Show the opening and profile selector on every homepage load, including on refresh.
