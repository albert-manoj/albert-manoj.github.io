# Albert Manoj — Engineering Portfolio

Public portfolio: https://albert-manoj.github.io/

A statically generated Next.js App Router site with interactive React client components. No server, paid hosting, API credentials or generated files committed.

## Project layout

- `app/layout.jsx`: HTML shell, metadata and global CSS.
- `app/page.jsx`: portfolio route, statically rendered at build time.
- `components/StaticSections.jsx`: static navigation, hero and footer.
- `components/Portfolio.jsx`: client-side filters, expandable case studies, timeline, schema-based form playground and skills search.
- `components/data.js`: project, experience and skills data.
- `public/graphics/`: illustrative project graphics (not client screenshots or production data).
- `next.config.mjs`: `output: 'export'` enables static generation, with trailing slashes and unoptimized static images.
- `.github/workflows/pages.yml`: CI/CD pipeline.
- `test/static-export.test.mjs`: verifies that the built HTML contains actual content and client asset references.

## Local development

Use Node.js 24.

```bash
npm ci
npm run dev
```

To verify and generate the static site:

```bash
npm run build
npm test
```

The build creates `out/`, containing the static HTML, JavaScript and CSS. Both `.next/` and `out/` are ignored by Git.

## GitHub Pages deployment

Repository: `albert-manoj/albert-manoj.github.io`. The special repository name gives the root user-site URL; no custom domain or base path is needed.

Settings → Pages → Build and deployment → Source: **GitHub Actions**.

On every push to `main`, the workflow installs dependencies using the lockfile, builds Next.js, checks the static output, uploads `out/` as a Pages artifact and deploys that artifact using GitHub's official deployment action. It runs the deployment job with Pages and OIDC permissions, in the `github-pages` environment. You can also run it manually in the Actions tab.

Do not commit the generated `out/` or `.next/` directories. Edit the source, commit changes and push to `main`. The previous Vite implementation is preserved in Git history.
