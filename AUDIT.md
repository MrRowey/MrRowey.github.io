# Portfolio audit — December 2026

## Findings and changes

| Area | Finding | Change |
| --- | --- | --- |
| Content | Homepage, navigation and CV still presented a school ICT role as current. | Updated career positioning and the previous role end date; verify employer details before publishing. |
| Projects | Two older projects dominated the homepage, with conflicting status descriptions. | Shared project data and dedicated projects page; added Little Heroes Village using its public repository. |
| Navigation | Dropdown menu used menubar semantics without full keyboard support; placeholder anchors could throw in JavaScript. | Ordinary semantic links, always available with JavaScript disabled; native anchors. |
| Blog | Topic filters and newsletter UI were not implemented. | Replaced with actual post tags and RSS; kept historical post content and URL pattern. |
| Contact | Email-labelled and newsletter placeholders, and unverified response promises. | Direct LinkedIn and GitHub links; no false enquiry form or service promises. |
| Accessibility | Duplicate H1 headings, low contrast on gradient and dark theme, hidden but focusable menu, duplicate back-to-top controls. | One main heading, responsive navigation, adjusted colours, visible focus, reduced-motion-aware control and a single back-to-top button. |
| SEO | Handwritten title/canonical/social metadata duplicated the SEO plugin. | One SEO provider, RSS metadata and custom 404 page. |
| Security | Meta CSP was after resource loads; header-only directives appeared as meta tags. | Put CSP before loads; removed ineffective header-only pseudo-headers; retained CDN integrity. No claim that host response headers are configured. |
| Maintenance | Project content repeated across pages; README described unimplemented functionality. | Shared YAML project records, honest README and generated-site validation. |

## Verification

Locally: JavaScript syntax and YAML parsing. The GitHub workflow builds with strict front matter and checks generated HTML and local resources. Ruby is unavailable in the editing environment; use CI to confirm the Jekyll build before merge.

## Review before publishing

- Confirm current role, employment dates and publicly displayed project details; no private infrastructure addresses, salary or family details are included.
- Review mobile and desktop rendering, theme contrast, keyboard order, article TOC, clipboard sharing and printed CV in a real browser.
- Confirm existing Pages deployment settings and HTTPS; the workflow does not change deployment configuration.
- Third-party Font Awesome remains for legacy CV and article icons. Consider localising or removing it in a future pass.
- Audit external link health, Lighthouse performance and screen-reader behaviour after deployment.

## UI/UX refinement

- Reworked hero, typography, shared navigation, buttons, spacing and surfaces around a midnight-blue engineering identity that aligns with the public GitHub profile.
- Introduced an illustrative (not a photograph of the author's actual equipment) compressed WebP hero image.
- Promoted verified public repositories Little Heroes Village, MeetingBuddy and StoryBot; kept older FAF contributions as history without repository links that could not be retrieved.
- Improved homepage scanability with a distinct AstraCore section, grouped skills and compact credentials; moved CV experience above education and added anchored navigation.
- Added a generated-site artifact to pull requests for browser review without publishing.
- Added a dependency-free browser smoke test on the GitHub runner: narrow/mobile and desktop widths, primary navigation visibility, hero image loading, theme switching and persistence. PR screenshots are available as a separate temporary Actions artifact.
