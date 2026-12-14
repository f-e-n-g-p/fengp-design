# Launch: FENGP

Site: https://fengp.design. Host: GitHub Pages. Bluehost hosting ends 2026-12-31.

GitHub Pages is available at no charge for a public repository. The build is published by GitHub
Actions. GitHub Pages has a 1 GB published-site limit; this build currently contains about 266 MB
of referenced media. The static redirect documents work at the URL level but cannot return the
original 301/302 status codes. Query shortlinks are handled by a small script on the homepage.

## A. Waiting on you

- [ ] Connect GitHub or create a public repository and provide its `owner/repository` name. The
      local branch is `astro-rebuild`; no files have been pushed.
- [ ] In the repository's **Settings → Pages**, select **GitHub Actions** as the publishing
      source. Review and merge the prepared change to `main`; the workflow then builds and deploys
      the production site.
- [ ] In **Settings → Pages**, set the custom domain to `fengp.design` and complete GitHub's domain
      verification prompt before changing DNS.
- [ ] Keep the domain registration active. If Bluehost manages the registration as well as web
      hosting, cancel only the web-hosting plan unless you have transferred the domain first.
- [ ] Update the website DNS records at the current DNS provider after the GitHub Pages deployment
      is available:

      | Type | Host | Value |
      | --- | --- | --- |
      | A | `@` | `185.199.108.153` |
      | A | `@` | `185.199.109.153` |
      | A | `@` | `185.199.110.153` |
      | A | `@` | `185.199.111.153` |
      | CNAME | `www` | `<GitHub account>.github.io` |

      Replace `<GitHub account>` with the account that owns the Pages repository. Remove conflicting
      website A/AAAA/CNAME records for `@` and `www`; leave mail records and unrelated DNS records
      alone. Follow GitHub's domain verification prompt for any TXT record it gives you.
- [ ] When `https://fengp.design`, `https://www.fengp.design`, and the pages listed below work,
      cancel Bluehost **hosting** before 2026-12-31. Keep domain registration active if it is still
      held there.

## B. Before the cutover

- [ ] Merge the reviewed migration branch into `main` and wait for the **Build and deploy to GitHub
      Pages** workflow to succeed.
- [ ] Verify the Pages preview URL and check `/`, `/about/`, `/contact/`, and all eight project
      pages. Confirm images and video play, and confirm the `/sitemap_index.xml` file opens.
- [ ] The contact page has no POST form in the capture; no form service or test submission is
      needed.
- [ ] If the visual comparison tool cannot launch Chromium, review these routes manually at phone
      and desktop widths before changing DNS. The capture and new site are kept side by side in the
      local repository for that review.
- [ ] Export Search Console data before cutover if a Search Console property exists for the domain.

## C. Launch day

1. Confirm the GitHub Actions deployment is successful and the custom domain is set in Pages
   settings.
2. Change only the `@` and `www` website DNS records to GitHub Pages as listed above. DNS changes
   can take up to 24 hours to propagate.
3. In **Settings → Pages**, wait for the HTTPS certificate and turn on **Enforce HTTPS**.
4. Open `https://fengp.design/`, `/about/`, `/contact/`, and each `/project/.../` URL. Check one
   old path that redirects, one `?p=` shortlink, the sitemap and the 404 behavior.
5. After the site works over HTTPS, submit `https://fengp.design/sitemap_index.xml` in Search
   Console if you use it.
6. Keep Bluehost hosting active until the checks above succeed; then cancel the hosting renewal.

## D. After launch

- Day 1: check the custom domain, redirects, images, videos and Search Console crawl status.
- Day 7: check Search Console for indexing and crawl errors.
- Day 30: review organic traffic and any missed legacy URLs; add redirect entries to `redirects.csv`
  and publish a new GitHub change.

## Known hosting differences

GitHub Pages serves static files and does not apply the kit's `_redirects` or `_headers` files.
The build emits static redirect pages for old path URLs, which use a browser redirect and therefore
cannot reproduce HTTP 301/302 status codes. The 10 WordPress `?p=` links were discovered but not
verified against live responses; their current targets are retained from the WordPress sitemap/API
capture. GitHub Pages does not allow repository-defined response headers, so the kit's custom
security/header check is not covered. WordPress admin editing is gone after cutover: content
updates require a GitHub change.
