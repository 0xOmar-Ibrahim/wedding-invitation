# 💍 Wedding Invitation

**An animated, Arabic (right-to-left) single-page wedding invitation**, built with plain HTML, CSS and
JavaScript and hosted on GitHub Pages.

**Live: [0xomar-ibrahim.github.io/wedding-invitation](https://0xomar-ibrahim.github.io/wedding-invitation/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Features

- **Opening gate** animation that reveals the invitation.
- **Animated sky** drawn on a `<canvas>` with `requestAnimationFrame`, plus a falling-petal effect.
- **Live countdown** to the wedding date.
- **Background music** with a play/pause toggle (browsers only start audio after a tap).
- **Venue map** and **add-to-Google-Calendar** links for each event.
- **Share** through the Web Share API, with copy-to-clipboard as a fallback.
- **Scroll reveal** with `IntersectionObserver`.
- **Accessible motion**: respects `prefers-reduced-motion`.
- **RTL-first layout** (`lang="ar" dir="rtl"`), mobile-first and responsive.

## Tech

No frameworks and no build step: `index.html`, `style.css` and `main.js`.

## Run locally

```bash
git clone https://github.com/0xOmar-Ibrahim/wedding-invitation.git
cd wedding-invitation
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Author

**Omar Ibrahim** ([@0xOmar-Ibrahim](https://github.com/0xOmar-Ibrahim)) · [Portfolio](https://0xomar-ibrahim.github.io/Portfolio/)
