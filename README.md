# 🧠 MemFlip — Memory Card Flip Challenge

> A responsive, frontend-only Memory Card Matching web application with score tracking, leaderboard, community forum, and a premium mode.

**By Ashish SK Gupta · Roll No: 150096725084**  
**ITM Skills University — School of Future Tech**

---

## 📌 About

MemFlip is a browser-based memory card game where players flip cards to find matching pairs. It features three difficulty levels, real-time performance tracking, a persistent leaderboard, a community forum, and a premium 8×8 hard mode — all built with zero backend.

---

## 🎮 Features

- **3 Difficulty Levels** — Easy (4×4), Medium (6×6), Hard 8×8 👑 (Premium)
- **Real-time HUD** — Live timer, move counter & progress bar
- **Score System** — Base score + time bonus + move bonus formula
- **Leaderboard** — Persistent high scores via `localStorage`
- **Community Forum** — Post tips & strategies, stored locally
- **Premium Gating** — 8×8 mode prompts upgrade on every click
- **Win Modal** — Confetti animation + save score to leaderboard
- **Fully Responsive** — Works on mobile, tablet & desktop

---

## 🗂️ File Structure

```
project/
├── index.html   # All pages, modals & navigation
├── style.css    # Layout, animations & responsive design
└── game.js      # Game logic, shuffle, scoring & localStorage
```

---

## 🚀 How to Run

1. Download all 3 files into the same folder
2. Open `index.html` in any browser
3. No installation, no server, no dependencies needed

---

## ⚙️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure, modals, navigation |
| CSS3 | 3D flip animations, CSS Grid, responsive |
| JavaScript (ES6) | Game logic, Fisher-Yates shuffle, DOM |
| localStorage API | Score & forum persistence |
| Google Fonts | Nunito typeface |

---

## 🧮 Score Formula

```
Score = (Pairs × 100) + max(0, 300 − seconds) × 5 + max(0, Pairs × 3 − moves) × 10
```

---

## 👑 Premium Mode

Clicking the **8×8 Hard** button shows a premium popup (₹99/month) every time. Clicking **Unlock Now** closes the popup and starts the hard-mode game immediately.

---

## 📄 Pages

| Page | Description |
|------|-------------|
| 🏠 Home | Introduction, how-to-play tips |
| 🎮 Play | Game board with HUD and controls |
| 🏆 Scores | Filterable leaderboard (All / 4×4 / 6×6 / 8×8) |
| 💬 Forum | Community post board |

---

## © Copyright

© 2026 Ashish SK Gupta. All rights reserved.

This project was created as a case study submission for **ITM Skills University — School of Future Tech**. Unauthorized copying, redistribution, or commercial use of this code without explicit written permission from the author is strictly prohibited.
