# GRIDPLAY — Browser Games Template

A clean, minimal, fully static browser games site.
No frameworks. No backend. No dependencies (except Google Fonts).

---

## Folder Structure

```
gamesite/
│
├── index.html                  ← Homepage (game grid, filters, hero)
│
├── css/
│   ├── style.css               ← Global styles, variables, navbar, grid, cards
│   └── game-page.css           ← Styles specific to the game embed page
│
├── js/
│   ├── games.js                ← ⭐ Central game registry — add games here
│   ├── main.js                 ← Homepage logic (render cards, filter, theme)
│   └── game-page.js            ← Game page logic (read URL param, load game)
│
├── games/
│   ├── game-template.html      ← Reusable template for all game pages
│   ├── snake/
│   │   └── index.html          ← Snake game (self-contained)
│   ├── memory/
│   │   └── index.html          ← Memory Match game (self-contained)
│   └── breakout/
│       └── index.html          ← Breakout game (self-contained)
│
└── assets/
    └── thumbnails/             ← (optional) Put real thumbnail images here
```

---

## How to Run

Just open `index.html` in a browser.
For the iframes to work correctly, serve from a local server:

```bash
# Python (built-in)
python3 -m http.server 8000

# Node.js (npx)
npx serve .
```

Then open: http://localhost:8000

---

## How to Add a New Game

### 1. Create your game folder

```
games/
└── mygame/
    └── index.html    ← your game, self-contained HTML file
```

### 2. Register it in js/games.js

```js
{
  id:          "mygame",          // unique slug
  title:       "My Game",
  category:    "puzzle",          // arcade | puzzle | action
  description: "How to play...",
  src:         "mygame/index.html",
  thumbColor:  "#ff99cc",         // thumbnail accent colour
  thumbIcon:   "🎮",              // thumbnail emoji
}
```

That's it. The card appears automatically on the homepage,
and the game page is handled by game-template.html.

---

## Features

- ✅ Responsive grid layout (auto-fill columns)
- ✅ Category filter (All / Arcade / Puzzle / Action)
- ✅ Light / dark mode toggle (persists via localStorage)
- ✅ Canvas-drawn placeholder thumbnails (no image files needed)
- ✅ Reusable game page template (URL param routing)
- ✅ Mobile-friendly (hamburger nav, fluid grid)
- ✅ Zero dependencies (vanilla JS only)
- ✅ Commented, beginner-readable code
