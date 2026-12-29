# Nexora — Responsive SaaS Landing Page

**🔗 Live Demo:** https://pravinaa18.github.io/sdm-clone-land-page/

A complete, production-ready responsive landing page built for the **SDM Technology Full Stack Internship — Week 2**. The page showcases a modern analytics & workflow SaaS product using semantic **HTML5**, **CSS3 Flexbox & Grid**, and **Vanilla JavaScript** — with zero frameworks, zero build tools, and zero external runtime dependencies.

---

## ✨ Highlights

- **9 complete sections:** Navbar, Hero, About, Features, Services, Statistics, Testimonials, Contact, Footer
- **Layout mastery:** Flexbox for navigation, hero, about, and content flows; CSS Grid for feature cards, service cards, statistics, testimonials, and footer columns
- **Fully responsive:** Desktop (≥ 1025px), Tablet (769–1024px), and Mobile (≤ 768px) with an accessible hamburger menu and single-column layouts
- **Interactive polish:** Sticky header with scroll elevation, active-link highlighting, scroll-reveal animations, animated stat counters, smooth scrolling, and hover transitions
- **Validated contact form:** Real-time inline validation for name, email, and message, plus a success confirmation state
- **Self-contained assets:** Locally hosted royalty-free photography and a self-hosted variable font — no broken images, no CDN failures, no console errors
- **Accessible:** Skip link, semantic landmarks, ARIA labels/states, keyboard-friendly menu, visible focus rings, and `prefers-reduced-motion` support

---

## 📁 Project Structure

```text
responsive-landing-page/
├── index.html                  # Semantic markup for all 9 sections
├── style.css                   # Design tokens, Flexbox/Grid layouts, media queries
├── script.js                   # Menu, scroll effects, counters, form validation
├── README.md                   # Project documentation
├── assets/
│   ├── fonts/
│   │   └── plus-jakarta-sans-latin.woff2
│   └── images/
│       ├── about-team.jpg      # Team collaboration photo
│       ├── hero-preview.jpg    # Analytics dashboard photo
│       ├── workspace.jpg       # Office background for statistics band
│       ├── avatar-1.jpg        # Customer testimonial portrait
│       ├── avatar-2.jpg        # Customer testimonial portrait
│       ├── avatar-3.jpg        # Customer testimonial portrait
│       └── favicon.svg         # Brand favicon
└── screenshots/
    ├── desktop.png             # Full-page desktop capture (1440px)
    ├── desktop-hero.png        # Desktop above-the-fold capture
    ├── tablet.png              # Full-page tablet capture (834px)
    ├── mobile.png              # Full-page mobile capture (390px)
    ├── mobile-hero.png         # Mobile above-the-fold capture
    └── mobile-menu.png         # Mobile hamburger menu open
```

---

## 🚀 Getting Started

No installation or build step is required. Open `index.html` directly in a browser, or serve the folder locally for the best experience:

```bash
# Python 3
cd responsive-landing-page
python3 -m http.server 3000

# Then visit: http://localhost:3000
```

Alternatively with Node.js:

```bash
npx serve .
```

---

## 📐 Responsive Breakpoints

| Breakpoint | Width | Layout behaviour |
|---|---|---|
| Desktop | `> 1024px` | Full horizontal navigation, 3-column card grids, split hero and about sections |
| Tablet | `769px – 1024px` | Stacked hero/about, 2-column card grids, 2 × 2 statistics |
| Mobile | `≤ 768px` | Hamburger menu, single-column layouts, full-width buttons |
| Small mobile | `≤ 480px` | Compact typography, smaller dashboard metrics, tighter spacing |

Horizontal overflow is prevented with `overflow-x: clip`, flexible `minmax(0, 1fr)` grid tracks, fluid `clamp()` typography, and responsive images with `max-width: 100%`.

---

## ✅ Testing Checklist

- [x] Desktop (1440px), tablet (834px), and mobile (390px) layouts verified
- [x] Hamburger menu opens/closes via click, link selection, Escape, outside click, and resize
- [x] All navigation links and CTA buttons scroll to their target sections
- [x] Form rejects empty fields, short names, invalid emails, and short messages
- [x] Form displays a success message and resets after valid submission
- [x] Flexbox and Grid layouts confirmed across breakpoints; no horizontal scrolling
- [x] All images and font load locally; no broken assets or JavaScript console errors

---

## 🌐 Deployment

The project is static and ready for **GitHub Pages**, **Netlify**, **Vercel**, or any static host:

- **GitHub Pages:** Push the folder to a repository → *Settings → Pages → Deploy from a branch → main / root*
- **Netlify:** Drag and drop the `responsive-landing-page` folder into Netlify Drop
- **Vercel:** `npx vercel` inside the project folder

---

## 🖼️ Image & Font Credits

- Photography: [Unsplash](https://unsplash.com/license) (Unsplash License — free for commercial and non-commercial use). Files are stored locally in `assets/images/`.
- Typography: **Plus Jakarta Sans** by Tokotype, via [Google Fonts](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (SIL Open Font License 1.1), self-hosted in `assets/fonts/`.
- Hero dashboard illustration, icons, and brand mark: handcrafted HTML/CSS/SVG for this project.

---

## 📄 License

Free to use for learning and internship submission. Attribution appreciated.
