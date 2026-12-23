# Josh Rowey — Portfolio

Personal portfolio, CV, technical blog and project showcase.
Live site: https://mrrowey.github.io

## Development

This website uses Jekyll 4.4, Ruby 3.3 and GitHub Pages. JavaScript is optional for navigation and reading.

```sh
bundle install
bundle exec jekyll serve
```

Visit http://localhost:4000.

## Content

- `index.md` — homepage and selected work
- `_data/projects.yml` — shared project records for home, projects and CV
- `projects.md` — project directory
- `cv.md` — education, experience and skills
- `_posts/` — dated articles
- `contact.md` — professional contact channels
- `_includes/`, `_layouts/` — shared components
- `assets/css/site.css`, `assets/js/` — styles and progressive enhancement

To add a project, create a record in `_data/projects.yml`. Set `featured: true` for homepage inclusion.

## Verification

```sh
bundle exec jekyll build --strict_front_matter
for file in assets/js/*.js; do node --check "$file" || exit 1; done
python3 scripts/check_site.py _site
```

The workflow builds and validates the site on pushes to main and pull requests. It does not modify Pages deployment settings.

The checks verify generated routes, local links/anchors, one main heading, unique IDs and core metadata. They are not a substitute for browser-based accessibility or performance testing.

See [AUDIT.md](AUDIT.md) for the audit findings and remaining review items.
