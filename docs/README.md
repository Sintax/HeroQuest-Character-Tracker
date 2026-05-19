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
- **Character Creation**: Create characters with name and class selection
- **Four Hero Classes**: Barbarian, Dwarf, Elf, and Wizard (with custom class support)
- **Base Stats**: Body Points, Mind Points, Attack Dice, Defense Dice, Movement Dice
- **Mana System**: Full mana tracking for Wizard and Elf classes
- **Gold Tracking**: Easy gold management with quick +/- buttons

### Equipment System
- **Weapons**: Dagger, Short Sword, Broadsword, Longsword, Battle Axe, Staff, Crossbow
- **Armor**: Chain Mail, Plate Armor, Shields, Bracers, Wizard's Cloak, Helmet, Borin's Armor
- **Class Restrictions**: Automatic enforcement of class-specific equipment rules
- **Custom Equipment**: Add user-defined weapons and armor with custom rules

### Combat Tracking
- **Monster XP Tracking**: Hit XP and Kill XP for each monster type
- **Gold Drops**: Track gold earned from monster kills
- **Combat Log**: Automatic logging of combat actions (up to 10 entries)
- **Undo System**: Undo up to 4 recent combat actions
- **Quest XP**: Add bonus XP for quest completion

### Leveling System
- **XP-Based Progression**: Automatic level calculation based on XP thresholds
- **Level Bonuses**: Configure stat bonuses per level, per class or for all classes
- **Level-Up Notifications**: Visual celebration when characters level up

### Configuration Options
- **Level Ranges**: Customize XP thresholds for each level
- **Monsters**: Add, edit, and configure monster stats and XP values
- **Heroes**: Modify hero class base stats and equipment permissions
- **Weapons/Armor**: Configure equipment properties and class restrictions
- **Display Options**: Show/hide Level & XP, Mana sections

### Data Persistence
- **Auto-Save**: Character data persists across sessions
- **Multiple Characters**: Save and load multiple characters
- **Export/Import**: XML and JSON support for all configuration data
- **Copy to Clipboard**: Quick copy of configuration data

---

## Tabs

### Character Tab
The main character sheet displaying:
- Character name and class
- Level and XP (when enabled)
- Base stats with level bonuses displayed
- Current Body Points, Mind Points, and Mana bars
- Gold with quick adjustment buttons
- Weapons, Armor, and Equipment inventory

### Combat Tab
Combat management interface featuring:
- Current Level and XP display
- Monster list with Hit/Killed buttons
- XP and Gold earned per action
- Expandable monster stats (Movement, Attack, Defense, Body, Mind)
- Kill count tracking per monster type
- Combat action log with undo capability
- Quest completion XP bonus

### Config Tab
Configuration and save/load interface:
- Save/Load/New Character buttons
- Display options toggles
- Level Ranges configuration with bonuses
- Monsters configuration with stats
- Heroes configuration with equipment permissions
- Weapons/Armor configuration with class restrictions
- Mana base stats for Wizard and Elf
- Export/Import functionality for all sections

### About Tab
Application information and credits.

---

## Default Game Data

### Default Monsters
| Monster | Hit XP | Kill XP | Gold | Move | Attack | Defend | Body | Mind |
|---------|--------|---------|------|------|--------|--------|------|------|
| Goblin | 1 | 3 | 0 | 10 | 2 | 1 | 1 | 1 |
| Orc | 1 | 3 | 0 | 8 | 3 | 2 | 1 | 2 |
| Skeleton | 1 | 3 | 0 | 6 | 2 | 2 | 1 | 0 |
| Zombie | 1 | 3 | 0 | 5 | 2 | 3 | 1 | 0 |
| Abomination | 1 | 3 | 0 | 6 | 3 | 3 | 2 | 3 |
| Mummy | 1 | 3 | 0 | 4 | 3 | 4 | 2 | 0 |
| Dread Warrior | 1 | 3 | 0 | 7 | 4 | 4 | 3 | 3 |
| Gargoyle | 1 | 3 | 0 | 6 | 4 | 5 | 3 | 4 |

### Default Heroes
| Class | Attack | Defend | Body | Mind | Movement | Magic | Starting Weapon |
|-------|--------|--------|------|------|----------|-------|-----------------|
| Barbarian | 3 | 2 | 8 | 2 | 2 | No | Broadsword |
| Dwarf | 2 | 2 | 7 | 3 | 2 | No | Short Sword |
| Elf | 2 | 2 | 6 | 4 | 2 | Yes | Short Sword |
| Wizard | 1 | 2 | 4 | 6 | 2 | Yes | Dagger |

### Default Level Ranges
| Level | Min XP | Max XP |
|-------|--------|--------|
| 1 | 0 | 100 |
| 2 | 101 | 250 |
| 3 | 251 | 450 |
| 4 | 451 | 700 |
| 5 | 701 | 1000 |

### Default Mana
- **Wizard**: 25 Mana
- **Elf**: 15 Mana

---

## Export/Import

### Supported Formats
- **XML**: Human-readable markup format
- **JSON**: JavaScript Object Notation format

### Exportable Data
- **Level Ranges**: All levels including bonuses (exports ALL data)
- **Monsters**: User-added monsters only (default monsters excluded)
- **Heroes**: User-added hero classes only (default classes excluded)
- **Weapons/Armor**: User-added equipment only (default equipment excluded)

### Import Behavior
- **Level Ranges**: Overwrites existing configuration
- **Monsters/Heroes/Equipment**: Merges with existing data (adds new entries)

---

## Storage

The application uses browser-based persistent storage with the following keys:
- `character:{name}` - Individual character save data
- `global-level-ranges` - Level configuration
- `global-monsters` - Monster configuration
- `global-heroes` - Hero class configuration
- `global-equipment` - Equipment configuration

---

## Technical Requirements

- Modern web browser with JavaScript enabled
- React 18+ environment
- Lucide React icons library

---

## Usage Tips

1. **Quick Character Creation**: Select a class and click "Select" to auto-populate base stats
2. **Combat Efficiency**: Use the Combat tab's Hit/Killed buttons for automatic XP tracking
3. **Undo Mistakes**: The Undo button in Combat tab reverses recent actions
4. **Backup Characters**: Use Export to save configuration to external files
5. **Share Configurations**: Export and share monster/hero configs with other players

---

## License

This project is provided as-is for personal use by HeroQuest enthusiasts.

---

## Contact

For suggestions, bug reports, or feedback:  
**Email:** dj.sintax@gmail.com
