# Never Junior — Author Website

A simple, responsive single-page website for the (fictional) book author **Never Junior**, built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools.

## Tech Stack

| Tech | Purpose |
|------|---------|
| HTML5 | Semantic page structure (navbar, hero, books, about, blog, forms, footer) |
| CSS3 | Styling with CSS variables, Flexbox, Grid, transitions, and media queries |
| Vanilla JavaScript | Hamburger menu, sticky-navbar effect, scroll-reveal animations, and form validation |

## Features

- **Fixed navbar** that turns from transparent to solid cream when you scroll, with a slide-in **hamburger menu** on mobile
- **Hero section** with an atmospheric library background, large serif typography, and call-to-action buttons
- **Books grid** (6 books) with styled covers that lift and tilt on hover — 3 columns → 2 → 1 as the screen shrinks
- **About section** with a framed portrait, drop-cap bio, and an awards list
- **Featured / Latest Release** showcase with a large cover, press quote, and store buttons
- **Blog preview grid** (3 posts) with hover animations
- **Newsletter + Contact forms** with front-end validation (email regex check, per-field error hints, success messages)
- **Footer** with inline SVG social icons (Instagram, X, Goodreads) and an auto-updating copyright year
- Scroll-reveal animations powered by `IntersectionObserver`, with `prefers-reduced-motion` respected

## Project Structure

```
never-junior-website/
├── index.html    # Page structure — all 8 sections, fully commented
├── style.css     # All styling — organised into 13 numbered, commented sections
├── script.js     # All behaviour — 6 numbered, commented modules
└── README.md     # This file
```

## How to Run Locally

No server or installation needed:

1. Clone or download this folder.
2. Double-click **`index.html`** (or drag it into any modern browser).
3. That's it — the fonts load from Google Fonts and the images from Pexels, so you do need an internet connection.

> Optional: if you prefer a local server, run `npx serve` or `python -m http.server` in the folder and open `http://localhost:3000` (or `:8000`).

## Screenshot

![screenshot](screenshot.png)

## Key Code Concepts (for explaining the project)

- **Flexbox** — the navbar row, hero actions, and footer bottom bar.
- **CSS Grid** — the books grid (`repeat(3, 1fr)`), blog grid, about layout, and contact layout, all collapsing via media queries at `1000px`, `900px`, and `620px`.
- **CSS variables** — the whole literary palette (cream, forest green, maroon, brass) is defined once in `:root`.
- **Email regex** — `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` is broken down character-by-character in a comment block in `script.js`.
- **IntersectionObserver** — adds a `.visible` class to `.reveal` elements as they scroll into view (much cheaper than listening to `scroll` events).

## Future Improvements

- Add a **book excerpt preview modal** — click "Read More" to read the first chapter in an overlay instead of a placeholder link.
- **Integrate real e-commerce checkout** for book sales (e.g., Stripe payment links or Shopify buy buttons on the store buttons).
- Power the blog with a **headless CMS or Markdown files**, and wire the newsletter/contact forms to a real backend or service (Mailchimp, Formspree, etc.).

---

*Set in Fraunces & Lora. Photography via Pexels.*
