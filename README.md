# Esther Dairo Portfolio — React + Tailwind (Technical PM Edition)

React + Vite + Tailwind CSS portfolio for Dairo Esther Odunayo, positioned as a Technical Project Manager focused on Agile delivery and cross-functional software coordination.

## Local development

```bash
npm install
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The production output is created in `dist/`.

## Vercel deployment

Recommended settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Root directory: project root

The included `vercel.json` rewrites client-side routes to `index.html` so React Router routes continue to work when refreshed directly.

## Content architecture

Most editable portfolio content now lives in:

`src/data/content.js`

That file controls:

- Esther's Technical PM positioning
- homepage proof points
- delivery lifecycle
- technical capabilities
- tools
- featured project data
- project case-study content
- experience content
- insight/Technical PM notes
- LinkedIn, email and CV links

Project screenshots live in:

`src/assets/projects/`

## Contact and CV

`profile.email` and `profile.cvUrl` in `src/data/content.js` are intentionally empty until the correct email address and CV URL/file are supplied.

The UI hides those buttons while the values are empty, so no public placeholder text appears.

## Project evidence policy

The portfolio intentionally avoids fabricated metrics. Public project pages use live links, screenshots, accurate project status labels and “available upon request” language for internal artefacts where appropriate.

## Old Netlify files

This version is intended for Vercel. `netlify.toml` and `public/_redirects` are no longer required and can be deleted from the repository.

## Main update files

See `REPLACEMENT_GUIDE.md` for the exact list of changed/new files and what each one does.
