# Conversion plan: FENGP

Live site: https://fengp.design. Host: GitHub Pages (public repository). Started 2026-12-14.

The requested output is a static Astro build published from GitHub Actions to GitHub Pages. The
conversion kit only automates Vercel and Cloudflare Pages, so the GitHub Pages workflow, route
redirect pages and query shortlink handling are a documented adaptation. Domain DNS remains a
manual launch step. Repository name and GitHub owner are pending the GitHub connection.

## Templates found

| Template | Body class or marker | Example URL | Pages |
| --- | --- | --- | --- |
| Project detail | shared project markup | `/project/the-aldi-points-retail-ux/` | 8 |
| Home | home page markup | `/` | 1 |
| About | about page markup | `/about/` | 1 |
| Contact | contact page markup | `/contact/` | 1 |

## Counts

| What | Count |
| --- | --- |
| URLs in the inventory | 11 |
| Indexable pages | 11 |
| Noindex pages | 0 |
| Media files (total size) | 146 (265.7 MB) |
| Unreferenced sizes (listed, not downloaded) | 574 |
| Redirects | 38 (10 unverified WordPress `?p=` shortlinks, 28 observed sitemap/crawl redirects) |

## Media decision

Store the 146 referenced media files in the repository at their original `/wp-content/uploads/`
paths. The capture measured 265.7 MB, below the kit's 300 MB repository threshold. The 574
unreferenced sizes were listed but not downloaded; they are old WordPress variants, not linked by
captured pages. GitHub Pages has a 1 GB published-site limit, so the media set fits with room to
spare. Check the final build size before launch.

## Redirects source

The redirect list comes from WordPress sitemap responses and the capture's link crawl; there is no
old `.htaccess` or redirect-plugin export in the workspace. Of the 38 records, 10 `?p=` shortlinks
were not fetched (the capture deliberately leaves them unverified); the other sitemap/crawl rows
were observed redirect responses. GitHub Pages cannot apply `_redirects` or status-code redirects,
so path redirects will use static redirect documents and `?p=` will be handled in the home-page
script. This is a hosting limitation, not an HTTP 301/302 equivalent.

## Forms plan

| Form | Page | Fields | New endpoint | Tested |
| --- | --- | --- | --- | --- |
| None found | — | — | — | — |

Forms kept as is (POST forms that already post to another site, left exactly as captured): none.

## Analytics carry-over

Jetpack/WordPress.com Stats is active in the capture on all 11 pages: blog ID `227465078` and
`https://stats.wp.com/e-202651.js`. The inline view/click tracker and external script are carried
over unchanged; see `docs/third-party.md`. WordPress emoji settings refer to `s.w.org`, but no
external emoji request was observed in the page markup.

## Out of scope

- WordPress admin/CMS editing: the public site becomes static. Updating copy, projects or images
  requires editing the Astro source and publishing a GitHub change. No replacement visual CMS was
  requested.
- GitHub Pages cannot process a server-side form, but no POST form was found.
- GitHub Pages does not accept a custom `_headers` file, so the conversion kit's response-header
  check cannot be covered on this host.
- No search, comments, commerce or login flow appeared in the captured pages.

## Decisions

| Id | Date | Topic | Choice | Default | Reason | Cost if wrong |
| --- | --- | --- | --- | --- | --- | --- |
| d1 | 2026-12-14 | hosting | GitHub Pages | Vercel | User requested GitHub as replacement host; public portfolio can be served as static Astro output with custom-domain support. | Redirect handling and staging are adapted manually because the kit does not automate GitHub Pages. |
| d2 | 2026-12-14 | media | repository | repository under 300 MB | 146 referenced files total 265.7 MB; original paths preserve image and video URLs. | Larger repo and slower initial clone/build. |
| d3 | 2026-12-14 | trailing slash | always | always | All 10 non-home pages that answered 200 use trailing slashes. | A missed alternate form would need a redirect. |
| d4 | 2026-12-14 | templates | four captured templates | reproduce captured markup | The capture grouped 8 project pages and three unique pages into four templates. | A misclassified template could require a separate page layout. |
| d5 | 2026-12-14 | CSS coverage | keep captured stylesheets whole | prune by browser coverage | Chromium cannot launch in this execution environment; keeping full captured CSS preserves rules without relying on incomplete coverage. | Larger CSS payload; visual parity still needs a browser review. |
| d6 | 2026-12-14 | malformed email link | keep captured markup and document exception | reproduce live | The contact page href contains literal quote entities around the email address; preserving live markup is the parity default. | The malformed link may not open an email client. |
| d7 | 2026-12-14 | GitHub Pages HTTP redirects | serve client redirect pages; no server 3xx | preserve original status codes | GitHub Pages only serves static files; the old paths remain available through meta refresh or the homepage query script. | Search engines receive a 200 or 404 rather than 301/302; redirect equity is weaker. |
| d8 | 2026-12-14 | duplicate-slash redirect paths | normalize duplicate separators in static output | preserve exact path | Two malformed legacy redirect paths contain repeated slashes; static filesystems collapse duplicate separators to one path. | The malformed URL is not preserved byte-for-byte, though it still reaches the captured target. |
| d9 | 2026-12-14 | GitHub Pages response headers | document host-managed headers as not configurable | ship custom security headers and staging noindex headers | GitHub Pages does not read `_headers` or provide a repository setting for custom HTTP response headers. | Custom security headers cannot be matched, and the conversion kit headers gate remains not covered on this host. |
