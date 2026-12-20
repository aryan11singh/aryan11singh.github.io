# Aryan Singh — Portfolio

Personal developer portfolio at [aryan11singh.github.io](https://aryan11singh.github.io).

The site uses plain HTML, CSS and JavaScript with no build step or third-party UI runtime. It features a responsive dark layout, searchable project filters, technical skills, education and credentials, resume links and contact details.

## Preview locally

From the repository root:

```bash
python -m http.server 8000
```

Open http://localhost:8000. Project filtering and search work in the browser; clipboard access requires a secure context such as HTTPS or localhost.

## Files

- `index.html` — Profile, project cards and portfolio content.
- `styles.css` — Responsive layout, design tokens, and accessible focus styles.
- `app.js` — Project search and filtering, mobile navigation, clipboard feedback, and copyright year.
- `resume.pdf` — Resume download.
- `404.html` — Custom not-found page.

## Deployment

GitHub Pages serves the root directory of the `main` branch. Review and merge changes into that branch to publish them.
