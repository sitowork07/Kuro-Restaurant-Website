# Kuro · Japanese Fine Dining Website

A four-page, fully responsive website for **Kuro**, a fictional high-end Japanese restaurant. Designed in Figma and hand-coded with semantic HTML, modern CSS and a few lines of vanilla JavaScript. No frameworks, no build step.

**Live demo:** https://sitowork07.github.io/Kuro-Restaurant-Website/

![Kuro home page on desktop](docs/screenshots/home-desktop.webp)

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Hero, the restaurant's origin story, signature highlights and gallery |
| `menu.html` | Featured dishes and two tasting menus (Kuro and Sakura) |
| `team.html` | The chefs, their roles and awards |
| `contact.html` | Location, opening hours and a reservation form |

## Highlights

- **Fluid, responsive layout.** Type, spacing and media scale with `clamp()`, and layouts switch between CSS Grid and Flexbox across desktop, tablet and mobile breakpoints.
- **Accessible navigation.** The mobile menu is a real `<button>` with `aria-expanded` / `aria-controls`, closes with <kbd>Esc</kbd>, on link click and when the viewport grows to desktop. Safe areas on notched phones are respected.
- **CSS-driven motion.** Animated nav underlines, numbered menu items with CSS counters, hover zooms and colour transitions. JavaScript only toggles a class.
- **Design system.** Dark palette with orange and gold accents, custom *KyivType Sans* typeface paired with Poppins, and a consistent button and card language.
- **Lightweight assets.** Images served as WebP and only the font weights in use are shipped.

<p align="center">
  <img src="docs/screenshots/menu-desktop.webp" alt="Menu page" width="68%">
  <img src="docs/screenshots/home-mobile.webp" alt="Home page on mobile" width="24%">
</p>

## Tech stack

HTML5 · CSS3 (Grid, Flexbox, custom properties, `clamp()`, counters) · Vanilla JavaScript · Figma

## Project structure

```
.
├── index.html
├── menu.html
├── team.html
├── contact.html
├── assets/
│   ├── css/        # main.css (shared) + one stylesheet per page
│   ├── js/         # menu.js (mobile navigation)
│   ├── img/        # WebP photography and SVG icons
│   └── fonts/      # KyivType Sans
└── docs/
    ├── design/     # Figma exports of each page (PDF)
    └── screenshots/
```

## Run locally

It is a static site, so any web server works:

```bash
git clone https://github.com/sitowork07/Kuro-Restaurant-Website.git
cd Kuro-Restaurant-Website
python3 -m http.server 8000
# open http://localhost:8000
```

## Design

The original Figma designs for every page are in [`docs/design`](docs/design).

## Author

**Blas Vilar Martín** · Web developer based in Granada, Spain
[GitHub](https://github.com/sitowork07) · blasvilarm@gmail.com

## License

Code released under the [MIT License](LICENSE). Kuro is a fictional brand created for this project. Photography is used for demonstration purposes only.
