# Personal Portfolio — Week 1

A clean, single-page developer portfolio built strictly with semantic HTML5 and CSS3 as the Week 1 foundation project.

## Features

- **Semantic HTML5 Structure**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- **CSS Variables (`:root`)**: Centralized color palette and font stack for consistent styling.
- **Flexbox Layouts**: Responsive navigation bar, About hero layout, and a flex row of project cards with `gap`, border radius, and soft shadows.
- **Smooth Scrolling & Hover Polish**: Includes `html { scroll-behavior: smooth; }` for anchor navigation (`#about`, `#projects`, `#contact`) and a subtle `translateY(-4px)` card lift on hover.

## Project Structure

```text
.
├── images/
│   └── profile.jpg
├── index.html
├── style.css
└── README.md
```

## Viewing Locally

Open `index.html` directly in any web browser, or serve the folder with a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
