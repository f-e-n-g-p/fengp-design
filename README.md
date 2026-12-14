# FENGP portfolio

Static Astro rebuild of [fengp.design](https://fengp.design), published to GitHub Pages from
`main` with GitHub Actions. The WordPress site is the source capture; WordPress admin editing is
not part of this deployment. To change the site, edit the Astro source or captured content and
publish a GitHub change.

Requires Node 24.22.1 and npm. Run `npm ci`, then `npm run dev` for a local preview or `npm run
build` to create the production site in `dist/`. The build emits static redirect pages for old
paths, maps WordPress `?p=` shortlinks in the homepage, and generates the captured sitemap
filenames from the 11 current public pages.

GitHub Pages is available at no charge for a public repository. The published output currently
includes about 266 MB of referenced images and videos. DNS for `fengp.design` and the custom-domain
setting in the repository's Pages settings must be updated by the domain owner before Bluehost
hosting ends. See [docs/LAUNCH.md](docs/LAUNCH.md).

The conversion kit's route, SEO, media, scripts, links and sitemap tools are retained in `scripts/`.
Run `npm run verify:github-pages` to check the static redirect documents and the parity gates that
GitHub Pages can support; response headers are not configurable on this host. `npm run redirects:build`
emits static redirect documents plus an empty `_redirects` placeholder for the kit's local gates.
GitHub Pages does not interpret `_redirects`, and the documents cannot return the original 301/302
status codes. Visual screenshot review still requires a browser environment that can run Chromium.
