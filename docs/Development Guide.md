# HeroQuest Tracker - Development Guide

**Version:** Rev 3 - Optimized Modular Architecture  
**File:** HeroQuestTracker.jsx  
**Total Lines:** ~2,962

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [File Structure](#file-structure)
3. [Section Reference](#section-reference)
4. [Constants Reference](#constants-reference)
5. [State Management](#state-management)
6. [Utility Functions](#utility-functions)
7. [Storage System](#storage-system)
8. [UI Components](#ui-components)
9. [Styling Conventions](#styling-conventions)
10. [Adding New Features](#adding-new-features)

---

## Architecture Overview

The HeroQuest Tracker follows a **single-file modular architecture** organized into 18 clearly defined sections. This approach provides:

- Easy navigation with section markers
- Logical grouping of related functionality
- Clear separation of concerns
- Self-documenting code structure

### Design Principles

1. **Constants First**: All static data defined at the top
2. **Utility Functions External**: Pure functions outside the component
3. **Organized State**: State variables grouped by category
4. **Logical Function Grouping**: Related functions kept together
5. **Render Sections Separated**: Each tab has its own render section

---

## File Structure

```
HeroQuestTracker.jsx
├── Section 1:  Imports & Dependencies (Lines 31-36)
├── Section 2:  Constants & Game Data (Lines 38-157)
├── Section 3:  Utility Functions (Lines 159-511)
├── Section 4:  Main Component & State (Lines 513-657)
├── Section 5:  Effects (Lines 659-720)
├── Section 6:  Storage Functions (Lines 722-903)
├── Section 7:  Character Functions (Lines 905-1054)
├── Section 8:  Inventory & Equipment Functions (Lines 1056-1110)
├── Section 9:  Combat Functions (Lines 1112-1178)
├── Section 10: Level Range Functions (Lines 1180-1298)
├── Section 11: Monster Functions (Lines 1300-1394)
├── Section 12: Hero Functions (Lines 1396-1657)
├── Section 13: Equipment Config Functions (Lines 1659-1798)
├── Section 14: Render - Main Layout & Tabs (Lines 1800-1908)
├── Section 15: Render - Character Tab (Lines 1910-2208)
├── Section 16: Render - Combat Tab (Lines 2210-2307)
├── Section 17: Render - Config Tab (Lines 2309-2939)
└── Section 18: Render - About Tab (Lines 2941-2962)
```

---

## Section Reference

### Section 1: Imports & Dependencies
```javascript
import React, { useState, useEffect } from 'react';
import { User, Heart, Brain, Coins, Sword, Shield, Plus, Minus, X, Save, Upload, Download } from 'lucide-react';
```

### Section 2: Constants & Game Data

| Constant | Purpose |
|----------|---------|
| `WEAPONS` | Array of available weapon names |
| `ARMORS` | Array of available armor names |
| `DEFAULT_EQUIPMENT` | Full equipment definitions with rules |
| `DEFAULT_EQUIPMENT_NAMES` | Non-deletable equipment names |
| `DEFAULT_LEVEL_RANGES` | Initial level XP thresholds |
| `DEFAULT_MONSTERS` | Base monster configurations |
| `DEFAULT_MONSTER_NAMES` | Non-deletable monster names |
| `DEFAULT_HEROES` | Hero class base configurations |
| `DEFAULT_WIZARD_MANA` | Starting mana for Wizard (25) |
| `DEFAULT_ELF_MANA` | Starting mana for Elf (15) |
| `STORAGE_KEYS` | Storage key prefixes |
| `COMBAT_LOG_MAX_ENTRIES` | Max combat log entries (10) |
| `COMBAT_ACTION_HISTORY_MAX` | Max undo history (4) |
| `MESSAGE_TIMEOUT_MS` | General message timeout (5000) |
| `SAVE_MESSAGE_TIMEOUT_MS` | Save message timeout (7000) |
| `WARNING_TIMEOUT_MS` | Warning message timeout (3000) |
| `DEFAULT_HERO_CLASSES` | Non-deletable hero classes |

### Section 3: Utility Functions

| Function | Purpose |
|----------|---------|
| `calculateBonusesForLevel()` | Calculate cumulative stat bonuses |
| `levelRangesToXML()` | Convert level ranges to XML |
| `levelRangesToJSON()` | Convert level ranges to JSON |
| `parseLevelRangesXML()` | Parse XML to level ranges |
| `parseLevelRangesJSON()` | Parse JSON to level ranges |
| `monstersToXML()` | Convert monsters to XML |
| `monstersToJSON()` | Convert monsters to JSON |
| `parseMonstersXML()` | Parse XML to monsters |
| `parseMonstersJSON()` | Parse JSON to monsters |
| `heroesToXML()` | Convert heroes to XML |
| `heroesToJSON()` | Convert heroes to JSON |
| `parseHeroesXML()` | Parse XML to heroes |
| `parseHeroesJSON()` | Parse JSON to heroes |
| `equipmentToXML()` | Convert equipment to XML |
| `equipmentToJSON()` | Convert equipment to JSON |
| `parseEquipmentXML()` | Parse XML to equipment |
| `parseEquipmentJSON()` | Parse JSON to equipment |
| `downloadFile()` | Trigger file download |

### Section 4: Main Component & State

State variables organized by category:

```javascript
// Character Identity
characterName, characterType, pendingCharacterType, showClassConfirm

// Core Stats
maxBodyPoints, currentBodyPoints, maxMindPoints, currentMindPoints
attackDice, defenseDice, movementDice

// Mana
maxMana, currentMana, useManaAmount

// Resources
gold, addGoldAmount

// Equipment
equipment, newEquipment, weaponsList, armorsList
selectedWeapon, selectedArmor, weaponWarning, armorWarning

// XP and Level
level, xp

// Combat
combatMessage, combatLog, combatActionHistory, monsterKillCounts
showQuestXPInput, questXPAmount, levelUpMessage, expandedMonsterStats

// Saved Characters
savedCharacters, savedCharactersData, showLoadMenu
characterToDelete, showNewCharacterConfirm, isLoaded, isSaved, saveFailed

// UI State
activeTab, showLevelXP, showMana

// Configuration
wizardBaseMana, elfBaseMana, levelRanges, monsters, heroes, equipmentConfig
// ... plus many show/hide toggles and form states
```

### Section 5: Effects

| Effect | Trigger | Purpose |
|--------|---------|---------|
| Initialization | Mount | Load all saved data |
| Combat Tab Disable | `showLevelXP`, `activeTab` | Switch tab if Combat disabled |
| Mana Cap | `maxMana`, `currentMana`, `level` | Prevent mana exceeding max |
| Level Calculation | `xp`, `levelRanges` | Auto-calculate level from XP |

### Section 6: Storage Functions

| Function | Purpose |
|----------|---------|
| `loadSavedCharactersList()` | Load all character names and data |
| `loadGlobalLevelRanges()` | Load level configuration |
| `saveGlobalLevelRanges()` | Save level configuration |
| `loadGlobalMonsters()` | Load monster configuration |
| `saveGlobalMonsters()` | Save monster configuration |
| `loadGlobalHeroes()` | Load hero configuration |
| `saveGlobalHeroes()` | Save hero configuration |
| `loadGlobalEquipment()` | Load equipment configuration |
| `saveGlobalEquipment()` | Save equipment configuration |

### Section 7: Character Functions

| Function | Purpose |
|----------|---------|
| `applyCharacterStats()` | Apply class defaults to character |
| `handleSelectClass()` | Handle class selection |
| `confirmClassChange()` | Confirm class change |
| `cancelClassChange()` | Cancel class change |
| `saveCharacter()` | Save character to storage |
| `loadCharacter()` | Load character from storage |
| `deleteCharacter()` | Delete character from storage |
| `newCharacter()` | Reset to new character |

### Section 8: Inventory & Equipment Functions

| Function | Purpose |
|----------|---------|
| `addEquipment()` | Add item to inventory |
| `removeEquipment()` | Remove item from inventory |
| `addWeapon()` | Add weapon with class validation |
| `removeWeapon()` | Remove weapon |
| `addArmor()` | Add armor with class validation |
| `removeArmor()` | Remove armor |

### Section 9: Combat Functions

| Function | Purpose |
|----------|---------|
| `handleMonsterHit()` | Process monster hit XP |
| `handleMonsterKilled()` | Process monster kill XP + gold |
| `undoLastCombat()` | Undo last combat action |
| `addQuestXP()` | Add quest completion XP |
| `addGold()` | Add/subtract gold |
| `resetBodyPoints()` | Reset body to max |
| `resetMindPoints()` | Reset mind to max |
| `handleUseMana()` | Use mana amount |
| `handleResetMana()` | Reset mana to max |

### Section 10: Level Range Functions

| Function | Purpose |
|----------|---------|
| `updateLevelRange()` | Update level XP thresholds |
| `addLevel()` | Add new level |
| `removeLevel()` | Remove last level |
| `toggleBonusForm()` | Toggle bonus editor |
| `updateBonusForm()` | Update bonus form field |
| `saveLevelBonus()` | Save level bonus |
| `editLevelBonus()` | Edit existing bonus |
| `deleteLevelBonus()` | Delete level bonus |
| `downloadLevelRanges()` | Export level ranges |
| `uploadLevelRanges()` | Import level ranges |

### Section 11: Monster Functions

| Function | Purpose |
|----------|---------|
| `addMonster()` | Add new monster |
| `deleteMonster()` | Delete monster |
| `updateMonsterField()` | Update monster property |
| `toggleMonsterStats()` | Toggle monster stats view |
| `downloadMonsters()` | Export monsters |
| `uploadMonsters()` | Import monsters |

### Section 12: Hero Functions

| Function | Purpose |
|----------|---------|
| `addHero()` | Add new hero class |
| `deleteHero()` | Delete hero class |
| `updateHeroField()` | Update hero property |
| `updateHeroStartingWeapon()` | Change starting weapon |
| `toggleHeroRules()` | Toggle hero rules view |
| `toggleHeroWeapon()` | Toggle allowed weapon |
| `toggleHeroArmor()` | Toggle allowed armor |
| `downloadHeroes()` | Export heroes |
| `uploadHeroes()` | Import heroes |

### Section 13: Equipment Config Functions

| Function | Purpose |
|----------|---------|
| `addEquipmentConfig()` | Add new equipment |
| `deleteEquipmentConfig()` | Delete equipment |
| `updateEquipmentField()` | Update equipment property |
| `toggleEquipmentRules()` | Toggle equipment rules view |
| `toggleIncompatibleEquipment()` | Toggle incompatibility |
| `toggleAllowedClassForEquipment()` | Toggle class permission |
| `downloadEquipment()` | Export equipment |
| `uploadEquipment()` | Import equipment |

---

## Constants Reference

### Timeout Constants
```javascript
MESSAGE_TIMEOUT_MS = 5000        // General messages
SAVE_MESSAGE_TIMEOUT_MS = 7000   // Save/Load confirmations
WARNING_TIMEOUT_MS = 3000        // Warnings and errors
```

### Limit Constants
```javascript
COMBAT_LOG_MAX_ENTRIES = 10      // Combat log history
COMBAT_ACTION_HISTORY_MAX = 4    // Undo history depth
```

### Storage Keys
```javascript
STORAGE_KEYS = {
  CHARACTER_PREFIX: 'character:',
  GLOBAL_LEVEL_RANGES: 'global-level-ranges',
  GLOBAL_MONSTERS: 'global-monsters',
  GLOBAL_HEROES: 'global-heroes',
  GLOBAL_EQUIPMENT: 'global-equipment'
}
```

---

## State Management

### State Categories

1. **Character Identity** - Name, class, pending changes
2. **Core Stats** - Body, Mind, Attack, Defense, Movement
3. **Mana** - Current/max mana, usage tracking
4. **Resources** - Gold tracking
5. **Equipment** - Weapons, Armor, Inventory lists
6. **Progression** - Level, XP
7. **Combat** - Log, history, kill counts
8. **Persistence** - Saved characters, load states
9. **UI** - Active tab, show/hide toggles
10. **Configuration** - Level ranges, monsters, heroes, equipment
11. **Forms** - New item forms, editing states

### Derived Values
```javascript
const canUseMana = characterType === 'Wizard' || characterType === 'Elf';

const currentBonuses = (characterType && showLevelXP) 
  ? calculateBonusesForLevel(characterType, level, levelRanges) 
  : { body: 0, mind: 0, attack: 0, defense: 0, movement: 0, mana: 0 };
```

---

## Utility Functions

### XML Generation Pattern
```javascript
const dataToXML = (data) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<RootElement>\n';
  data.forEach(item => {
    xml += '  <Item>\n';
    xml += `    <Property>${item.property}</Property>\n`;
    xml += '  </Item>\n';
  });
  xml += '</RootElement>';
  return xml;
};
```

### XML Parsing Pattern
```javascript
const parseDataXML = (xmlText) => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      return { success: false, error: 'Invalid XML file!' };
    }
    // Parse nodes...
    return { success: true, data: parsedData };
  } catch (error) {
    return { success: false, error: 'Failed to parse XML file!' };
  }
};
```

---

## Storage System

### Save Pattern
```javascript
const saveData = async () => {
  try {
    await window.storage.set(STORAGE_KEYS.KEY, JSON.stringify(data), false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), WARNING_TIMEOUT_MS);
  } catch (error) {
    console.error('Save failed:', error);
  }
};
```

### Load Pattern
```javascript
const loadData = async () => {
  try {
    const result = await window.storage.get(STORAGE_KEYS.KEY, false);
    if (result?.value) {
      setData(JSON.parse(result.value));
    }
  } catch (error) {
    console.log('No saved data, using defaults');
    setData(DEFAULT_DATA);
  }
};
```

---

## UI Components

### Expandable Section Pattern
```jsx
<div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
  <div 
    className="flex items-center gap-2 cursor-pointer"
    onClick={() => setShowSection(!showSection)}
  >
    <span className="text-amber-700 font-bold text-2xl">
      {showSection ? '−' : '+'}
    </span>
    <h3 className="font-bold text-stone-800 text-base">Section Title</h3>
  </div>
  {showSection && (
    <div className="mt-3">
      {/* Section content */}
    </div>
  )}
</div>
```

### Confirmation Pattern
```jsx
{itemToDelete === index ? (
  <div className="flex gap-1">
    <button onClick={confirmDelete} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
    <button onClick={cancelDelete} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
  </div>
) : (
  <button onClick={() => setItemToDelete(index)} className="text-red-600 hover:text-red-800">
    <X className="w-5 h-5" />
  </button>
)}
```

---

## Styling Conventions

### Color Scheme
- **Primary**: Amber (`amber-600`, `amber-700`, `amber-800`)
- **Background**: Stone gradients (`stone-800`, `gray-900`)
- **Success**: Green (`green-600`, `green-700`)
- **Danger**: Red (`red-600`, `red-700`)
- **Info**: Blue (`blue-600`, `blue-700`)
- **Mana**: Purple (`purple-500`, `purple-600`)

### Button Sizes
- **Standard**: `px-4 py-2`
- **Small**: `px-3 py-1`
- **Extra Small**: `px-2 py-1`

### Icon Sizes
- **Large Toggle**: `text-2xl`
- **Standard**: `w-4 h-4` or `w-5 h-5`
- **Small**: `w-3 h-3`

---

## Adding New Features

### Adding a New Monster Property

1. **Update DEFAULT_MONSTERS** (Section 2):
```javascript
{ name: 'Goblin', hitXP: 1, killXP: 3, gold: 0, newProperty: value, ... }
```

2. **Update Monster XML Generation** (Section 3):
```javascript
xml += `    <NewProperty>${monster.newProperty}</NewProperty>\n`;
```

3. **Update Monster XML Parsing** (Section 3):
```javascript
newProperty: parseInt(mn.getElementsByTagName('NewProperty')[0]?.textContent) || 0
```

4. **Update Config Tab Render** (Section 17):
Add input field in monster expanded view.

### Adding a New Tab

1. **Add Tab State** (Section 4):
```javascript
const [showNewTab, setShowNewTab] = useState(false);
```

2. **Update Tab Navigation** (Section 14):
```javascript
{['Character', 'Combat', 'NewTab', 'Config', 'About'].map((tab) => ...)}
```

3. **Add Tab Render Section** (New Section):
```jsx
{activeTab === 'NewTab' && (
  <div>
    {/* Tab content */}
  </div>
)}
```

4. **Update File Header** (Lines 1-29):
Add new section to FILE ORGANIZATION list.

---

## Best Practices

1. **Use Constants**: Never hardcode values that appear multiple times
2. **Timeout Consistency**: Use `WARNING_TIMEOUT_MS`, `MESSAGE_TIMEOUT_MS`, or `SAVE_MESSAGE_TIMEOUT_MS`
3. **Section Comments**: Keep section markers updated
4. **State Grouping**: Add new state to appropriate category
5. **Consistent Styling**: Follow existing Tailwind patterns
6. **Error Handling**: Always wrap storage operations in try/catch
7. **Default Protection**: Check `DEFAULT_*_NAMES` before allowing deletion

---

## Version History

| Version | Description |
|---------|-------------|
| Rev 1 | Initial implementation |
| Rev 2 | Modular Architecture reorganization |
| Rev 3 | Optimized Modular Architecture with proper section numbering, consolidated timeout constants, and comprehensive documentation |
