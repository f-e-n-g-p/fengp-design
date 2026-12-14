# Third-party services: FENGP

Every external script, embed, font, form endpoint and pixel found in capture of https://fengp.design.

| Service | Kind | Where it loads | ID or URL | Carried over as | Status |
| --- | --- | --- | --- | --- | --- |
| WordPress.com Stats (Jetpack) | analytics | All 11 captured pages | Blog ID `227465078`; `https://stats.wp.com/e-202651.js` | Existing inline tracker and external script kept unchanged | kept as is |

Kinds: analytics, tag manager, form, chat, map, video, font, pixel, other.
Status: kept as is, replaced, removed (with an entry in `exceptions.json`).

This carries the site's existing WordPress.com Stats tracking into the static build. No form,
analytics tag manager or third-party embed was otherwise found. The inline WordPress emoji settings
reference `s.w.org`; the browser-visible pages did not load it as an external script.
