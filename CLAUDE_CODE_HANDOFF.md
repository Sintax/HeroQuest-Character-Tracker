# HeroQuest Tracker - Claude Code Handoff Guide

## Project Overview
Deploying HeroQuest Tracker (Rev 3 - Optimized Modular Architecture) to GitHub.
Built with React + Vite + Tailwind CSS + Lucide React.

---

## Step 1: Get the Main Component File

The main app file **must** be placed at:
```
src/HeroQuestTracker.jsx
```

Download it from the Claude.ai outputs panel and place it in the `src/` folder.

---

## Step 2: Verify Project Structure

```
HeroQuest-Character_Tracker/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── docs/
│   ├── README.md
│   └── Development Guide.md
└── src/
    ├── main.jsx
    ├── index.css
    └── HeroQuestTracker.jsx   ← place downloaded file here
```

---

## Step 3: Install Dependencies

```bash
npm install
```

---

## Step 4: Test Locally

```bash
npm run dev
```

Verify the app runs correctly at http://localhost:5173

---

## Step 5: Deploy to GitHub

```bash
git init
git add .
git commit -m "Initial commit - HeroQuest Tracker Rev 3"
git remote add origin https://github.com/YOUR_USERNAME/heroquest-character-tracker.git
git push -u origin main
```

---

## Optional: GitHub Pages Deployment

Add this to `package.json` scripts:
```json
"deploy": "npm run build && gh-pages -d dist"
```

Install gh-pages:
```bash
npm install --save-dev gh-pages
```

Add to `vite.config.js`:
```js
base: '/heroquest-character-tracker/'
```

Deploy:
```bash
npm run deploy
```

---

## Tech Stack
- React 18
- Vite 5
- Tailwind CSS 3
- Lucide React icons
- Browser localStorage for persistence
