# Personal Portfolio

A responsive, single-page developer portfolio built incrementally with semantic HTML5, mobile-first CSS3, and vanilla JavaScript.

## Features

### Week 1 — HTML & CSS Foundation
- **Semantic HTML5**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- **CSS Variables (`:root`)**: Centralized color palette and font stack reused across components.
- **Smooth Scrolling & Hover Polish**: `html { scroll-behavior: smooth; }` for anchor navigation (`#about`, `#projects`, `#contact`) and subtle card lift on hover.

### Week 2 — Responsive Design & JavaScript Interactivity
- **Mobile-First Media Queries**: Single-column mobile layout (`375px` safe, zero horizontal overflow) scaling up to a horizontal Flexbox layout at `768px+`.
- **Hamburger Menu**: Mobile-only toggle button that adds/removes `.open` on the `<nav>` element and auto-closes when a navigation link is clicked.
- **Dynamic Project Cards**: Project cards are generated from a JavaScript `projects` array (`title`, `description`, `tags`, `link`) via `renderProjects()`.
- **Tag Filtering**: Interactive filter buttons (`All`, `HTML/CSS`, `JavaScript`, `Python`) with active button highlighting.

## Project Structure

```text
.
├── images/
│   └── profile.jpg
├── index.html
├── script.js
├── style.css
└── README.md
```

## Viewing Locally

Start a local static server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` (or `http://127.0.0.1:8000`) in your browser.
