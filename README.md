# HeroQuest Tracker

A comprehensive character tracking application for the HeroQuest tabletop game.

**Version:** Rev 3 - Optimized Modular Architecture  
**Created by:** Corrupt Sintax (dj.sintax@gmail.com)  
**Developed with:** Claude.ai

---

## Overview

HeroQuest Tracker is a React-based web application designed to help players manage their characters during HeroQuest gameplay sessions. It provides an intuitive interface for tracking stats, equipment, combat, and progression.

---

## Features

### Character Management
- Create characters with name and class selection (Barbarian, Dwarf, Elf, Wizard + custom classes)
- Track Body Points, Mind Points, Attack/Defense/Movement Dice
- Mana system for Wizard and Elf classes
- Gold tracking with quick +/- buttons

### Combat Tracking
- Monster Hit XP and Kill XP tracking
- Gold drops from monster kills
- Combat log (up to 10 entries) with Undo support (up to 4 actions)
- Quest completion XP bonus

### Leveling System
- Automatic XP-based level calculation
- Configurable stat bonuses per level, per class
- Level-up notifications

### Configuration
- Customize Level Ranges, Monsters, Heroes, and Weapons/Armor
- Export/Import via XML and JSON
- Persistent browser-based storage for all data

---

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Lucide React** icons
- Browser `localStorage` for persistence

---

## Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:5173

---

## Project Structure

```
src/
├── main.jsx              # Entry point
├── index.css             # Tailwind directives
└── HeroQuestTracker.jsx  # Main application (18 modular sections)

docs/
├── README.md             # Full documentation
└── Development Guide.md  # Architecture & developer reference
```

---

## Documentation

Full documentation is available in the `/docs` folder:
- [README.md](docs/README.md) - User guide and feature reference
- [Development Guide.md](docs/Development%20Guide.md) - Architecture and developer reference

---

## License

This project is provided as-is for personal use by HeroQuest enthusiasts.

**Email:** dj.sintax@gmail.com
