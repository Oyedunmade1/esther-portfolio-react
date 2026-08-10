# Esther Portfolio V2 — Replacement Guide

This package upgrades the existing portfolio from a generic Agile/Product-minded positioning to a Technical Project Manager portfolio built around real software project evidence.

## Replace these existing files

1. `index.html`
   - Updates title/SEO to Technical Project Manager.
   - Removes the old Netlify Forms markup because the site is being deployed on Vercel.

2. `src/data/content.js`
   - Central source of truth for profile, metrics, SDLC, technical capabilities, tools, experience, projects and Technical PM notes.
   - Replaces all generic project placeholders with real project case-study data.

3. `src/pages/Home.jsx`
   - Hero now positions Esther as a Technical Project Manager.
   - Selected real projects move directly below the proof points.
   - Adds SDLC coordination, QA/release coordination, documentation and technical toolkit sections.

4. `src/pages/Projects.jsx`
   - Replaces generic project cards with real product/project evidence.
   - Adds live/prototype project status and recruiter-friendly project summaries.

5. `src/pages/ProjectCaseStudy.jsx`
   - Replaces “replace with verified evidence” placeholder copy.
   - Uses a full 11-part Technical PM case-study structure.
   - Adds screenshot, live link, role, team, delivery focus and project-evidence sections.

6. `src/pages/Experience.jsx`
   - Stops behaving like a CV duplicate.
   - Shows delivery environment, Agile methodology, functions coordinated, responsibilities and project evidence.

7. `src/pages/About.jsx`
   - Makes the About page shorter and more Technical-PM focused.
   - Explains Esther's role across Product → UI/UX → Frontend → Backend → QA → Release.

8. `src/pages/Insights.jsx`
   - Replaces generic draft topics with practical Technical PM notes on requirements, dependencies, SDLC, risks and Agile delivery.

9. `src/pages/Contact.jsx`
   - Removes the Netlify-dependent form.
   - Uses a clean Vercel-safe recruiter contact page.
   - Email and CV buttons only render when actual values are added to `src/data/content.js`.

10. `src/components/Navbar.jsx`
    - Reorders navigation around recruiter priority: Projects, Experience, About, Insights, Contact.
    - Automatically shows a CV button later when `profile.cvUrl` is populated.

11. `src/components/Footer.jsx`
    - Updates positioning to Technical Project Management and international/remote availability.

12. `src/components/PageMeta.jsx`
    - Updates browser/page titles to the new name and Technical PM positioning.

13. `README.md`
    - Updates the project documentation for Vercel and the new content architecture.

## Add these new component files

14. `src/components/ProjectCard.jsx`
    - Reusable real-project card with screenshot, status, role/focus, case-study link and live project link.

15. `src/components/DeliveryLifecycle.jsx`
    - Reusable Product → UI/UX → Frontend → Backend → QA → Release visual.

16. `src/components/ProjectEvidence.jsx`
    - Reusable evidence block for live product, screenshot and available-on-request delivery artefacts.

## Add these new image files

17. `src/assets/projects/celebration-ecards.webp`
18. `src/assets/projects/nextclass.webp`
19. `src/assets/projects/bitspro-website.webp`
20. `src/assets/projects/nextrip-global.webp`

The uploaded screenshots were converted to WebP for smaller production bundles while preserving their visual clarity.

## Optional cleanup — delete these old Netlify files

- `netlify.toml`
- `public/_redirects`

They are not needed for the current Vercel deployment.

## Two values still need to be supplied later

Open `src/data/content.js` and update:

```js
email: '',
cvUrl: '',
```

The website is intentionally coded so those missing values are not shown publicly.

## After replacing the files

Run:

```bash
npm install
npm run dev
```

Then test:

- `/`
- `/projects`
- every project case-study URL
- `/experience`
- `/about`
- `/insights`
- `/contact`
- light/dark mode
- mobile layout

Before pushing:

```bash
npm run build
```

Then commit and push to GitHub. Vercel should redeploy automatically.
