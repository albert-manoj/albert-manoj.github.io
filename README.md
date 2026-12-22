# albert-manoj.github.io

Personal engineering portfolio for Albert Manoj, frontend software engineer in Bangalore, India.

Live website: https://albert-manoj.github.io/

## Architecture

- React 19, React DOM and Vite. The app is entirely client-side and requires no server, authentication, tracking, or API credentials.
- Editable source is under `app/src`. Project and skill data, configuration schemas, and experience entries live in `app/src/data.js`.
- `app/src/main.jsx` contains reusable components, state-driven project filters, expandable case details, a live form playground with validation and a JSON preview, timeline disclosures, and searchable skills.
- `app/src/styles.css` contains responsive styling. Project graphics are illustrative, not client screenshots. The demo is illustrative and never transmits input.
- Vite uses relative asset paths (`base: './'`) and produces `app/dist/`. The generated `index.html` and hashed `assets/` at the repository root are the actual published files.

## Run locally

From the repository root:

```sh
cd app
npm ci
npm run dev
```

For a production build and test:

```sh
npm run build
npm test
npm run preview
```

The included test executes the production React bundle and exercises the project filter, expanded details, form mode switching, invalid/valid thresholds, reset, skill search, and timeline links.

## Publish changes

1. Edit the source in `app/` and run `npm ci` and `npm test` there.
2. From the repository root, copy generated `app/dist/index.html` to `index.html` and generated `app/dist/assets/` into `assets/`. Keep previous hashed assets until cached pages no longer need them.
3. Commit the source, lockfile, and generated release together to `main` and push.
4. GitHub Pages is configured to deploy from `main` at `/ (root)`. The `.nojekyll` file keeps the release static. The repository name `albert-manoj.github.io` is what enables the root URL. Check the automatic Pages workflow and open the public site after each change.

No custom domain or backend is needed. The existing noindex setting has been preserved.
