// ============================================================================
// HEROQUEST TRACKER - CHARACTER TRACKING APPLICATION
// ============================================================================
// A comprehensive character tracking application for HeroQuest tabletop game.
// 
// Created by: Corrupt Sintax (dj.sintax@gmail.com)
// Developed with: Claude.ai
// Version: Rev 3 - Optimized Modular Architecture
// 
// FILE ORGANIZATION:
// - Section 1:  Imports & Dependencies
// - Section 2:  Constants & Game Data
// - Section 3:  Utility Functions
// - Section 4:  Main Component & State
// - Section 5:  Effects (useEffect hooks)
// - Section 6:  Storage Functions
// - Section 7:  Character Functions
// - Section 8:  Inventory & Equipment Functions
// - Section 9:  Combat Functions
// - Section 10: Level Range Functions
// - Section 11: Monster Functions
// - Section 12: Hero Functions
// - Section 13: Equipment Config Functions
// - Section 14: Render - Main Layout & Tabs
// - Section 15: Render - Character Tab
// - Section 16: Render - Combat Tab
// - Section 17: Render - Config Tab
// - Section 18: Render - About Tab
// ============================================================================

// ============================================================================
// SECTION 1: IMPORTS & DEPENDENCIES
// ============================================================================

import React, { useState, useEffect } from 'react';
import { User, Heart, Brain, Coins, Sword, Shield, Plus, Minus, X, Save, Upload, Download } from 'lucide-react';

// ============================================================================
// SECTION 2: CONSTANTS & GAME DATA
// ============================================================================
// All static game data including character classes, weapons, armor,
// monsters, heroes, and default configurations.
// ============================================================================

// ========== WEAPONS LIST ==========
const WEAPONS = [
  'Dagger', 'Short Sword', 'Broadsword', 'Longsword', 
  'Battle Axe', 'Staff', 'Crossbow'
];

// ========== ARMORS LIST ==========
const ARMORS = [
  'None', 'Chain Mail', 'Plate Armor', 'Shield (Small)', 
  'Shield (Large)', 'Bracers', "Wizard's Cloak", 'Helmet', "Borin's Armor"
];

// ========== DEFAULT EQUIPMENT ==========
const DEFAULT_EQUIPMENT = [
  // Weapons
  { name: 'Dagger', type: 'Weapon', attackDiagonally: true, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf', 'Elf', 'Wizard'] },
  { name: 'Short Sword', type: 'Weapon', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  { name: 'Broadsword', type: 'Weapon', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf'] },
  { name: 'Longsword', type: 'Weapon', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  { name: 'Battle Axe', type: 'Weapon', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf'] },
  { name: 'Staff', type: 'Weapon', attackDiagonally: true, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Elf', 'Wizard'] },
  { name: 'Crossbow', type: 'Weapon', attackDiagonally: true, rangedAttack: true, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  // Armor
  { name: 'Chain Mail', type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: ['Plate Armor'], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  { name: 'Plate Armor', type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: ['Chain Mail'], allowedClasses: ['Barbarian', 'Dwarf'] },
  { name: 'Shield (Small)', type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: ['Shield (Large)'], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  { name: 'Shield (Large)', type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: ['Shield (Small)'], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  { name: 'Bracers', type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf', 'Elf', 'Wizard'] },
  { name: "Wizard's Cloak", type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Wizard'] },
  { name: 'Helmet', type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf', 'Elf'] },
  { name: "Borin's Armor", type: 'Armor', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: ['Barbarian', 'Dwarf'] }
];

// ========== DEFAULT EQUIPMENT NAMES (Non-deletable) ==========
const DEFAULT_EQUIPMENT_NAMES = [
  'Dagger', 'Short Sword', 'Broadsword', 'Longsword', 'Battle Axe', 'Staff', 'Crossbow',
  'Chain Mail', 'Plate Armor', 'Shield (Small)', 'Shield (Large)', 'Bracers', "Wizard's Cloak", 'Helmet', "Borin's Armor"
];

// ========== DEFAULT LEVEL RANGES ==========
const DEFAULT_LEVEL_RANGES = [
  { level: 1, minXP: 0, maxXP: 100, bonuses: [] },
  { level: 2, minXP: 101, maxXP: 250, bonuses: [] },
  { level: 3, minXP: 251, maxXP: 450, bonuses: [] },
  { level: 4, minXP: 451, maxXP: 700, bonuses: [] },
  { level: 5, minXP: 701, maxXP: 1000, bonuses: [] },
];

// ========== DEFAULT MONSTERS ==========
const DEFAULT_MONSTERS = [
  { name: 'Goblin', hitXP: 1, killXP: 3, gold: 0, movement: 10, attack: 2, defend: 1, body: 1, mind: 1 },
  { name: 'Orc', hitXP: 1, killXP: 3, gold: 0, movement: 8, attack: 3, defend: 2, body: 1, mind: 2 },
  { name: 'Skeleton', hitXP: 1, killXP: 3, gold: 0, movement: 6, attack: 2, defend: 2, body: 1, mind: 0 },
  { name: 'Zombie', hitXP: 1, killXP: 3, gold: 0, movement: 5, attack: 2, defend: 3, body: 1, mind: 0 },
  { name: 'Abomination', hitXP: 1, killXP: 3, gold: 0, movement: 6, attack: 3, defend: 3, body: 2, mind: 3 },
  { name: 'Mummy', hitXP: 1, killXP: 3, gold: 0, movement: 4, attack: 3, defend: 4, body: 2, mind: 0 },
  { name: 'Dread Warrior', hitXP: 1, killXP: 3, gold: 0, movement: 7, attack: 4, defend: 4, body: 3, mind: 3 },
  { name: 'Gargoyle', hitXP: 1, killXP: 3, gold: 0, movement: 6, attack: 4, defend: 5, body: 3, mind: 4 }
];

// ========== DEFAULT MONSTER NAMES (Non-deletable) ==========
const DEFAULT_MONSTER_NAMES = ['Goblin', 'Orc', 'Skeleton', 'Zombie', 'Abomination', 'Mummy', 'Dread Warrior', 'Gargoyle'];

// ========== DEFAULT HEROES ==========
const DEFAULT_HEROES = [
  {
    className: 'Barbarian', attack: 3, defend: 2, body: 8, mind: 2, movement: 2,
    startingWeapon: 'Broadsword', canUseMagic: false,
    allowedWeapons: ['Dagger', 'Short Sword', 'Broadsword', 'Longsword', 'Battle Axe', 'Crossbow'],
    allowedArmor: ['Chain Mail', 'Plate Armor', 'Shield (Small)', 'Shield (Large)', 'Bracers', 'Helmet', "Borin's Armor"]
  },
  {
    className: 'Dwarf', attack: 2, defend: 2, body: 7, mind: 3, movement: 2,
    startingWeapon: 'Short Sword', canUseMagic: false,
    allowedWeapons: ['Dagger', 'Short Sword', 'Broadsword', 'Longsword', 'Battle Axe', 'Crossbow'],
    allowedArmor: ['Chain Mail', 'Plate Armor', 'Shield (Small)', 'Shield (Large)', 'Bracers', 'Helmet', "Borin's Armor"]
  },
  {
    className: 'Elf', attack: 2, defend: 2, body: 6, mind: 4, movement: 2,
    startingWeapon: 'Short Sword', canUseMagic: true, mana: 15,
    allowedWeapons: ['Dagger', 'Short Sword', 'Longsword', 'Staff', 'Crossbow'],
    allowedArmor: ['Chain Mail', 'Shield (Small)', 'Shield (Large)', 'Bracers', 'Helmet']
  },
  {
    className: 'Wizard', attack: 1, defend: 2, body: 4, mind: 6, movement: 2,
    startingWeapon: 'Dagger', canUseMagic: true, mana: 25,
    allowedWeapons: ['Dagger', 'Staff'],
    allowedArmor: ['Bracers', "Wizard's Cloak"]
  }
];

// ========== DEFAULT MANA VALUES ==========
const DEFAULT_WIZARD_MANA = 25;
const DEFAULT_ELF_MANA = 15;

// ========== STORAGE KEYS ==========
const STORAGE_KEYS = {
  CHARACTER_PREFIX: 'character:',
  GLOBAL_LEVEL_RANGES: 'global-level-ranges',
  GLOBAL_MONSTERS: 'global-monsters',
  GLOBAL_HEROES: 'global-heroes',
  GLOBAL_EQUIPMENT: 'global-equipment'
};

// ========== UI CONSTANTS ==========
const COMBAT_LOG_MAX_ENTRIES = 10;
const COMBAT_ACTION_HISTORY_MAX = 4;
const MESSAGE_TIMEOUT_MS = 5000;
const SAVE_MESSAGE_TIMEOUT_MS = 7000;
const WARNING_TIMEOUT_MS = 3000;

// ========== DEFAULT HERO CLASSES (Non-deletable) ==========
const DEFAULT_HERO_CLASSES = ['Barbarian', 'Dwarf', 'Elf', 'Wizard'];

// ============================================================================
// SECTION 3: UTILITY FUNCTIONS
// ============================================================================
// Helper functions for calculations, XML handling, and data manipulation.
// ============================================================================

// ========== LEVEL BONUS CALCULATIONS ==========
const calculateBonusesForLevel = (charType, currentLevel, levelRanges) => {
  const totalBonuses = { body: 0, mind: 0, attack: 0, defense: 0, movement: 0, mana: 0 };
  if (!charType || !levelRanges) return totalBonuses;

  for (let i = 0; i < levelRanges.length; i++) {
    const range = levelRanges[i];
    if (range.level <= currentLevel && range.bonuses) {
      range.bonuses.forEach(bonus => {
        if (bonus.characterClass === 'All Classes' || bonus.characterClass === charType) {
          totalBonuses.body += parseInt(bonus.body) || 0;
          totalBonuses.mind += parseInt(bonus.mind) || 0;
          totalBonuses.attack += parseInt(bonus.attack) || 0;
          totalBonuses.defense += parseInt(bonus.defense) || 0;
          totalBonuses.movement += parseInt(bonus.movement) || 0;
          totalBonuses.mana += parseInt(bonus.mana) || 0;
        }
      });
    }
  }
  return totalBonuses;
};

// ========== XML GENERATION - LEVEL RANGES ==========
const levelRangesToXML = (levelRanges) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<LevelRanges>\n';
  levelRanges.forEach(range => {
    xml += `  <Level number="${range.level}">\n`;
    xml += `    <MinXP>${range.minXP}</MinXP>\n`;
    xml += `    <MaxXP>${range.maxXP}</MaxXP>\n`;
    if (range.bonuses && range.bonuses.length > 0) {
      xml += '    <Bonuses>\n';
      range.bonuses.forEach(bonus => {
        xml += '      <Bonus>\n';
        xml += `        <CharacterClass>${bonus.characterClass}</CharacterClass>\n`;
        xml += `        <Body>${bonus.body}</Body>\n`;
        xml += `        <Mind>${bonus.mind}</Mind>\n`;
        xml += `        <Attack>${bonus.attack}</Attack>\n`;
        xml += `        <Defense>${bonus.defense}</Defense>\n`;
        xml += `        <Movement>${bonus.movement}</Movement>\n`;
        xml += `        <Mana>${bonus.mana}</Mana>\n`;
        xml += '      </Bonus>\n';
      });
      xml += '    </Bonuses>\n';
    }
    xml += '  </Level>\n';
  });
  xml += '</LevelRanges>';
  return xml;
};

// ========== JSON GENERATION - LEVEL RANGES ==========
const levelRangesToJSON = (levelRanges) => {
  return JSON.stringify({ levelRanges }, null, 2);
};

// ========== XML PARSING - LEVEL RANGES ==========
const parseLevelRangesXML = (xmlText) => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      return { success: false, error: 'Invalid XML file!' };
    }
    const levels = xmlDoc.getElementsByTagName('Level');
    const newRanges = [];
    for (let i = 0; i < levels.length; i++) {
      const level = levels[i];
      const bonuses = [];
      const bonusesNode = level.getElementsByTagName('Bonuses')[0];
      if (bonusesNode) {
        const bonusNodes = bonusesNode.getElementsByTagName('Bonus');
        for (let j = 0; j < bonusNodes.length; j++) {
          const bn = bonusNodes[j];
          bonuses.push({
            characterClass: bn.getElementsByTagName('CharacterClass')[0].textContent,
            body: parseInt(bn.getElementsByTagName('Body')[0].textContent) || 0,
            mind: parseInt(bn.getElementsByTagName('Mind')[0].textContent) || 0,
            attack: parseInt(bn.getElementsByTagName('Attack')[0].textContent) || 0,
            defense: parseInt(bn.getElementsByTagName('Defense')[0].textContent) || 0,
            movement: parseInt(bn.getElementsByTagName('Movement')[0].textContent) || 0,
            mana: parseInt(bn.getElementsByTagName('Mana')[0].textContent) || 0
          });
        }
      }
      newRanges.push({
        level: parseInt(level.getAttribute('number')),
        minXP: parseInt(level.getElementsByTagName('MinXP')[0].textContent),
        maxXP: parseInt(level.getElementsByTagName('MaxXP')[0].textContent),
        bonuses
      });
    }
    return { success: true, data: newRanges };
  } catch (error) {
    return { success: false, error: 'Failed to parse XML file!' };
  }
};

// ========== JSON PARSING - LEVEL RANGES ==========
const parseLevelRangesJSON = (jsonText) => {
  try {
    const data = JSON.parse(jsonText);
    if (data.levelRanges && Array.isArray(data.levelRanges)) {
      return { success: true, data: data.levelRanges };
    }
    return { success: false, error: 'Invalid JSON structure!' };
  } catch (error) {
    return { success: false, error: 'Failed to parse JSON file!' };
  }
};

// ========== XML GENERATION - MONSTERS ==========
const monstersToXML = (monsters) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<Monsters>\n';
  monsters.forEach(monster => {
    xml += '  <Monster>\n';
    xml += `    <Name>${monster.name}</Name>\n`;
    xml += `    <HitXP>${monster.hitXP}</HitXP>\n`;
    xml += `    <KillXP>${monster.killXP}</KillXP>\n`;
    xml += `    <Gold>${monster.gold || 0}</Gold>\n`;
    xml += `    <Movement>${monster.movement || 1}</Movement>\n`;
    xml += `    <Attack>${monster.attack || 1}</Attack>\n`;
    xml += `    <Defend>${monster.defend || 1}</Defend>\n`;
    xml += `    <Body>${monster.body || 1}</Body>\n`;
    xml += `    <Mind>${monster.mind || 1}</Mind>\n`;
    xml += '  </Monster>\n';
  });
  xml += '</Monsters>';
  return xml;
};

// ========== JSON GENERATION - MONSTERS ==========
const monstersToJSON = (monsters) => {
  return JSON.stringify({ monsters }, null, 2);
};

// ========== XML PARSING - MONSTERS ==========
const parseMonstersXML = (xmlText) => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      return { success: false, error: 'Invalid XML file!' };
    }
    const monsterNodes = xmlDoc.getElementsByTagName('Monster');
    const newMonsters = [];
    for (let i = 0; i < monsterNodes.length; i++) {
      const mn = monsterNodes[i];
      const nameEl = mn.getElementsByTagName('Name')[0] || mn.getElementsByTagName('n')[0];
      newMonsters.push({
        name: nameEl.textContent,
        hitXP: parseInt(mn.getElementsByTagName('HitXP')[0]?.textContent) || 0,
        killXP: parseInt(mn.getElementsByTagName('KillXP')[0]?.textContent) || 0,
        gold: parseInt(mn.getElementsByTagName('Gold')[0]?.textContent) || 0,
        movement: parseInt(mn.getElementsByTagName('Movement')[0]?.textContent) || 1,
        attack: parseInt(mn.getElementsByTagName('Attack')[0]?.textContent) || 1,
        defend: parseInt(mn.getElementsByTagName('Defend')[0]?.textContent) || 1,
        body: parseInt(mn.getElementsByTagName('Body')[0]?.textContent) || 1,
        mind: parseInt(mn.getElementsByTagName('Mind')[0]?.textContent) || 1
      });
    }
    return { success: true, data: newMonsters };
  } catch (error) {
    return { success: false, error: 'Failed to parse XML file!' };
  }
};

// ========== JSON PARSING - MONSTERS ==========
const parseMonstersJSON = (jsonText) => {
  try {
    const data = JSON.parse(jsonText);
    if (data.monsters && Array.isArray(data.monsters)) {
      return { success: true, data: data.monsters };
    }
    return { success: false, error: 'Invalid JSON structure!' };
  } catch (error) {
    return { success: false, error: 'Failed to parse JSON file!' };
  }
};

// ========== XML GENERATION - HEROES ==========
const heroesToXML = (heroes) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<Heroes>\n';
  heroes.forEach(hero => {
    xml += '  <Hero>\n';
    xml += `    <ClassName>${hero.className}</ClassName>\n`;
    xml += `    <Attack>${hero.attack}</Attack>\n`;
    xml += `    <Defend>${hero.defend}</Defend>\n`;
    xml += `    <Body>${hero.body}</Body>\n`;
    xml += `    <Mind>${hero.mind}</Mind>\n`;
    xml += `    <Movement>${hero.movement}</Movement>\n`;
    xml += `    <CanUseMagic>${hero.canUseMagic}</CanUseMagic>\n`;
    xml += `    <Mana>${hero.mana || 0}</Mana>\n`;
    xml += `    <StartingWeapon>${hero.startingWeapon || ''}</StartingWeapon>\n`;
    xml += '    <AllowedWeapons>\n';
    (hero.allowedWeapons || []).forEach(w => {
      xml += `      <Weapon>${w}</Weapon>\n`;
    });
    xml += '    </AllowedWeapons>\n';
    xml += '    <AllowedArmor>\n';
    (hero.allowedArmor || []).forEach(a => {
      xml += `      <Armor>${a}</Armor>\n`;
    });
    xml += '    </AllowedArmor>\n';
    xml += '  </Hero>\n';
  });
  xml += '</Heroes>';
  return xml;
};

// ========== JSON GENERATION - HEROES ==========
const heroesToJSON = (heroes) => {
  return JSON.stringify({ heroes }, null, 2);
};

// ========== XML PARSING - HEROES ==========
const parseHeroesXML = (xmlText) => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      return { success: false, error: 'Invalid XML file!' };
    }
    const heroNodes = xmlDoc.getElementsByTagName('Hero');
    const newHeroes = [];
    for (let i = 0; i < heroNodes.length; i++) {
      const hn = heroNodes[i];
      const allowedWeapons = [];
      const allowedArmor = [];
      const weaponNodes = hn.getElementsByTagName('AllowedWeapons')[0]?.getElementsByTagName('Weapon') || [];
      const armorNodes = hn.getElementsByTagName('AllowedArmor')[0]?.getElementsByTagName('Armor') || [];
      for (let j = 0; j < weaponNodes.length; j++) {
        allowedWeapons.push(weaponNodes[j].textContent);
      }
      for (let j = 0; j < armorNodes.length; j++) {
        allowedArmor.push(armorNodes[j].textContent);
      }
      newHeroes.push({
        className: hn.getElementsByTagName('ClassName')[0]?.textContent || '',
        attack: parseInt(hn.getElementsByTagName('Attack')[0]?.textContent) || 1,
        defend: parseInt(hn.getElementsByTagName('Defend')[0]?.textContent) || 1,
        body: parseInt(hn.getElementsByTagName('Body')[0]?.textContent) || 1,
        mind: parseInt(hn.getElementsByTagName('Mind')[0]?.textContent) || 1,
        movement: parseInt(hn.getElementsByTagName('Movement')[0]?.textContent) || 2,
        canUseMagic: hn.getElementsByTagName('CanUseMagic')[0]?.textContent === 'true',
        mana: parseInt(hn.getElementsByTagName('Mana')[0]?.textContent) || 0,
        startingWeapon: hn.getElementsByTagName('StartingWeapon')[0]?.textContent || '',
        allowedWeapons,
        allowedArmor
      });
    }
    return { success: true, data: newHeroes };
  } catch (error) {
    return { success: false, error: 'Failed to parse XML file!' };
  }
};

// ========== JSON PARSING - HEROES ==========
const parseHeroesJSON = (jsonText) => {
  try {
    const data = JSON.parse(jsonText);
    if (data.heroes && Array.isArray(data.heroes)) {
      return { success: true, data: data.heroes };
    }
    return { success: false, error: 'Invalid JSON structure!' };
  } catch (error) {
    return { success: false, error: 'Failed to parse JSON file!' };
  }
};

// ========== XML GENERATION - EQUIPMENT ==========
const equipmentToXML = (equipment) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<Equipment>\n';
  equipment.forEach(equip => {
    xml += '  <Item>\n';
    xml += `    <Name>${equip.name}</Name>\n`;
    xml += `    <Type>${equip.type}</Type>\n`;
    xml += `    <AttackDiagonally>${equip.attackDiagonally || false}</AttackDiagonally>\n`;
    xml += `    <RangedAttack>${equip.rangedAttack || false}</RangedAttack>\n`;
    xml += `    <IncompatibleWith>${(equip.incompatibleWith || []).join(',')}</IncompatibleWith>\n`;
    xml += `    <AllowedClasses>${(equip.allowedClasses || []).join(',')}</AllowedClasses>\n`;
    xml += '  </Item>\n';
  });
  xml += '</Equipment>';
  return xml;
};

// ========== JSON GENERATION - EQUIPMENT ==========
const equipmentToJSON = (equipment) => {
  return JSON.stringify({ equipment }, null, 2);
};

// ========== XML PARSING - EQUIPMENT ==========
const parseEquipmentXML = (xmlText) => {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      return { success: false, error: 'Invalid XML file!' };
    }
    const itemNodes = xmlDoc.getElementsByTagName('Item');
    const newEquipment = [];
    for (let i = 0; i < itemNodes.length; i++) {
      const item = itemNodes[i];
      const nameEl = item.getElementsByTagName('Name')[0] || item.getElementsByTagName('n')[0];
      const incompatibleStr = item.getElementsByTagName('IncompatibleWith')[0]?.textContent || '';
      const allowedStr = item.getElementsByTagName('AllowedClasses')[0]?.textContent || '';
      newEquipment.push({
        name: nameEl?.textContent || '',
        type: item.getElementsByTagName('Type')[0]?.textContent || 'Weapon',
        attackDiagonally: item.getElementsByTagName('AttackDiagonally')[0]?.textContent === 'true',
        rangedAttack: item.getElementsByTagName('RangedAttack')[0]?.textContent === 'true',
        incompatibleWith: incompatibleStr ? incompatibleStr.split(',').filter(s => s.trim()) : [],
        allowedClasses: allowedStr ? allowedStr.split(',').filter(s => s.trim()) : []
      });
    }
    return { success: true, data: newEquipment };
  } catch (error) {
    return { success: false, error: 'Failed to parse XML file!' };
  }
};

// ========== JSON PARSING - EQUIPMENT ==========
const parseEquipmentJSON = (jsonText) => {
  try {
    const data = JSON.parse(jsonText);
    if (data.equipment && Array.isArray(data.equipment)) {
      return { success: true, data: data.equipment };
    }
    return { success: false, error: 'Invalid JSON structure!' };
  } catch (error) {
    return { success: false, error: 'Failed to parse JSON file!' };
  }
};

// ========== FILE DOWNLOAD HELPER ==========
const downloadFile = (content, filename, format) => {
  const mimeType = format === 'json' ? 'application/json' : 'application/xml';
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};


// ============================================================================
// SECTION 4: MAIN COMPONENT & STATE DECLARATIONS
// ============================================================================
// The main HeroQuestTracker component with all state variables organized
// by category for easy navigation.
// ============================================================================

export default function HeroQuestTracker() {
  // ========== CHARACTER IDENTITY STATE ==========
  const [characterName, setCharacterName] = useState('');
  const [characterType, setCharacterType] = useState('');
  const [pendingCharacterType, setPendingCharacterType] = useState('');
  const [showClassConfirm, setShowClassConfirm] = useState(false);

  // ========== CORE STATS STATE ==========
  const [maxBodyPoints, setMaxBodyPoints] = useState('');
  const [currentBodyPoints, setCurrentBodyPoints] = useState('');
  const [maxMindPoints, setMaxMindPoints] = useState('');
  const [currentMindPoints, setCurrentMindPoints] = useState('');
  const [attackDice, setAttackDice] = useState(0);
  const [defenseDice, setDefenseDice] = useState(0);
  const [movementDice, setMovementDice] = useState('2');

  // ========== MANA STATE ==========
  const [maxMana, setMaxMana] = useState('');
  const [currentMana, setCurrentMana] = useState('');
  const [useManaAmount, setUseManaAmount] = useState(0);

  // ========== RESOURCES STATE ==========
  const [gold, setGold] = useState(0);
  const [addGoldAmount, setAddGoldAmount] = useState(0);

  // ========== EQUIPMENT STATE ==========
  const [equipment, setEquipment] = useState([]);
  const [newEquipment, setNewEquipment] = useState('');
  const [weaponsList, setWeaponsList] = useState([]);
  const [armorsList, setArmorsList] = useState([]);
  const [selectedWeapon, setSelectedWeapon] = useState('');
  const [selectedArmor, setSelectedArmor] = useState('');
  const [weaponWarning, setWeaponWarning] = useState('');
  const [armorWarning, setArmorWarning] = useState('');
  const [weaponToDelete, setWeaponToDelete] = useState(null);
  const [armorToDelete, setArmorToDelete] = useState(null);
  const [inventoryToDelete, setInventoryToDelete] = useState(null);

  // ========== XP AND LEVEL STATE ==========
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);

  // ========== COMBAT STATE ==========
  const [combatMessage, setCombatMessage] = useState('');
  const [combatLog, setCombatLog] = useState([]);
  const [combatActionHistory, setCombatActionHistory] = useState([]);
  const [monsterKillCounts, setMonsterKillCounts] = useState({});
  const [showQuestXPInput, setShowQuestXPInput] = useState(false);
  const [questXPAmount, setQuestXPAmount] = useState(0);
  const [levelUpMessage, setLevelUpMessage] = useState('');
  const [expandedMonsterStats, setExpandedMonsterStats] = useState({});

  // ========== SAVED CHARACTERS STATE ==========
  const [savedCharacters, setSavedCharacters] = useState([]);
  const [savedCharactersData, setSavedCharactersData] = useState({});
  const [showLoadMenu, setShowLoadMenu] = useState(false);
  const [characterToDelete, setCharacterToDelete] = useState(null);
  const [showNewCharacterConfirm, setShowNewCharacterConfirm] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  // ========== UI STATE ==========
  const [activeTab, setActiveTab] = useState('Character');
  const [showLevelXP, setShowLevelXP] = useState(true);
  const [showMana, setShowMana] = useState(true);

  // ========== MANA SETTINGS STATE ==========
  const [wizardBaseMana, setWizardBaseMana] = useState(DEFAULT_WIZARD_MANA);
  const [elfBaseMana, setElfBaseMana] = useState(DEFAULT_ELF_MANA);
  const [showManaUpdateSuccess, setShowManaUpdateSuccess] = useState(false);

  // ========== LEVEL RANGES STATE ==========
  const [levelRanges, setLevelRanges] = useState(DEFAULT_LEVEL_RANGES);
  const [showLevelRanges, setShowLevelRanges] = useState(false);
  const [showRemoveLevelConfirm, setShowRemoveLevelConfirm] = useState(false);
  const [showUpdateSuccess, setShowUpdateSuccess] = useState(false);
  const [importMessage, setImportMessage] = useState({ text: '', type: '' });

  // ========== BONUS FORM STATE ==========
  const [expandedBonusLevel, setExpandedBonusLevel] = useState(null);
  const [editingBonus, setEditingBonus] = useState(null);
  const [bonusToDelete, setBonusToDelete] = useState(null);
  const [bonusForm, setBonusForm] = useState({
    characterClass: 'All Classes', body: 0, mind: 0, attack: 0, defense: 0, movement: 0, mana: 0
  });

  // ========== MONSTERS STATE ==========
  const [monsters, setMonsters] = useState([]);
  const [showMonsters, setShowMonsters] = useState(false);
  const [showAddMonsterForm, setShowAddMonsterForm] = useState(false);
  const [newMonsterName, setNewMonsterName] = useState('');
  const [monsterToDelete, setMonsterToDelete] = useState(null);
  const [showMonstersUpdateSuccess, setShowMonstersUpdateSuccess] = useState(false);
  const [monstersImportMessage, setMonstersImportMessage] = useState({ text: '', type: '' });

  // ========== HEROES STATE ==========
  const [heroes, setHeroes] = useState([]);
  const [showHeroes, setShowHeroes] = useState(false);
  const [showAddHeroForm, setShowAddHeroForm] = useState(false);
  const [expandedHeroRules, setExpandedHeroRules] = useState({});
  const [heroToDelete, setHeroToDelete] = useState(null);
  const [newHeroForm, setNewHeroForm] = useState({
    className: '', attack: 1, defend: 1, body: 1, mind: 1, movement: 2,
    canUseMagic: false, mana: 0, allowedWeapons: [], allowedArmor: []
  });
  const [showHeroesUpdateSuccess, setShowHeroesUpdateSuccess] = useState(false);
  const [heroesImportMessage, setHeroesImportMessage] = useState({ text: '', type: '' });

  // ========== EQUIPMENT CONFIG STATE ==========
  const [equipmentConfig, setEquipmentConfig] = useState([]);
  const [showEquipmentConfig, setShowEquipmentConfig] = useState(false);
  const [showWeaponsExpanded, setShowWeaponsExpanded] = useState(false);
  const [showArmorExpanded, setShowArmorExpanded] = useState(false);
  const [showAddEquipmentForm, setShowAddEquipmentForm] = useState(false);
  const [expandedEquipmentRules, setExpandedEquipmentRules] = useState({});
  const [equipmentToDelete, setEquipmentToDelete] = useState(null);
  const [newEquipmentForm, setNewEquipmentForm] = useState({
    name: '', type: 'Weapon', attackDiagonally: false, rangedAttack: false,
    incompatibleWith: [], allowedClasses: []
  });
  const [showEquipmentUpdateSuccess, setShowEquipmentUpdateSuccess] = useState(false);
  const [equipmentImportMessage, setEquipmentImportMessage] = useState({ text: '', type: '' });

  // ========== DOWNLOAD FORMAT MODAL STATE ==========
  const [downloadModal, setDownloadModal] = useState({ show: false, type: null });
  const [copyModal, setCopyModal] = useState({ show: false, content: '', type: '' });

  // ========== FILE INPUT REFS ==========
  const fileInputRef = React.useRef(null);
  const heroesFileInputRef = React.useRef(null);
  const equipmentFileInputRef = React.useRef(null);

  // ========== DERIVED VALUES ==========
  const canUseMana = heroes.find(h => h.className === characterType)?.canUseMagic || false;
  const currentBonuses = (characterType && showLevelXP) 
    ? calculateBonusesForLevel(characterType, level, levelRanges) 
    : { body: 0, mind: 0, attack: 0, defense: 0, movement: 0, mana: 0 };

  // ============================================================================
  // SECTION 5: EFFECTS (useEffect hooks)
  // ============================================================================

  // ========== INITIALIZATION EFFECT ==========
  useEffect(() => {
    loadSavedCharactersList();
    loadGlobalLevelRanges();
    loadGlobalMonsters();
    loadGlobalHeroes();
    loadGlobalEquipment();
  }, []);

  // ========== COMBAT TAB DISABLE EFFECT ==========
  useEffect(() => {
    if (activeTab === 'Combat' && !showLevelXP) {
      setActiveTab('Character');
    }
  }, [showLevelXP, activeTab]);

  // ========== MANA CAP EFFECT ==========
  useEffect(() => {
    if (maxMana && characterType) {
      const bonuses = calculateBonusesForLevel(characterType, level, levelRanges);
      const maxManaWithBonuses = parseInt(maxMana) + bonuses.mana;
      if (currentMana > maxManaWithBonuses) {
        setCurrentMana(maxManaWithBonuses);
      }
    }
  }, [maxMana, currentMana, level, characterType, levelRanges]);

  // ========== LEVEL CALCULATION EFFECT ==========
  useEffect(() => {
    const calculateLevel = () => {
      const oldLevel = level;
      for (let i = 0; i < levelRanges.length; i++) {
        if (xp >= levelRanges[i].minXP && xp <= levelRanges[i].maxXP) {
          const newLevel = levelRanges[i].level;
          setLevel(newLevel);
          if (characterName && newLevel > oldLevel) {
            const msg = `${characterName} has achieved Level ${newLevel}`;
            setLevelUpMessage(msg);
            setCombatLog(prev => [msg, ...prev].slice(0, COMBAT_LOG_MAX_ENTRIES));
            setTimeout(() => setLevelUpMessage(''), MESSAGE_TIMEOUT_MS);
          }
          return;
        }
      }
      if (xp > levelRanges[levelRanges.length - 1].maxXP) {
        const maxLevel = levelRanges[levelRanges.length - 1].level;
        setLevel(maxLevel);
        if (characterName && maxLevel > oldLevel) {
          const msg = `${characterName} has achieved Level ${maxLevel}`;
          setLevelUpMessage(msg);
          setCombatLog(prev => [msg, ...prev].slice(0, COMBAT_LOG_MAX_ENTRIES));
          setTimeout(() => setLevelUpMessage(''), MESSAGE_TIMEOUT_MS);
        }
      }
    };
    calculateLevel();
  }, [xp, levelRanges, characterName, level]);


  // ============================================================================
  // SECTION 6: STORAGE FUNCTIONS
  // ============================================================================

  // ========== LOAD SAVED CHARACTERS LIST ==========
  const loadSavedCharactersList = async () => {
    try {
      const result = await window.storage.list(STORAGE_KEYS.CHARACTER_PREFIX, false);
      if (result && result.keys && result.keys.length > 0) {
        const names = result.keys.map(k => decodeURIComponent(k.replace(STORAGE_KEYS.CHARACTER_PREFIX, '')));
        setSavedCharacters(names);
        const dataMap = {};
        for (const name of names) {
          try {
            const charResult = await window.storage.get(`${STORAGE_KEYS.CHARACTER_PREFIX}${encodeURIComponent(name)}`, false);
            if (charResult?.value) dataMap[name] = JSON.parse(charResult.value);
          } catch (e) { console.log(`Failed to load data for ${name}`); }
        }
        setSavedCharactersData(dataMap);
      } else {
        setSavedCharacters([]);
        setSavedCharactersData({});
      }
    } catch (e) {
      setSavedCharacters([]);
      setSavedCharactersData({});
    }
  };

  // ========== LOAD GLOBAL LEVEL RANGES ==========
  const loadGlobalLevelRanges = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEYS.GLOBAL_LEVEL_RANGES, false);
      if (result?.value) setLevelRanges(JSON.parse(result.value));
    } catch (e) { console.log('No global level ranges saved'); }
  };

  // ========== SAVE GLOBAL LEVEL RANGES ==========
  const saveGlobalLevelRanges = async () => {
    try {
      await window.storage.set(STORAGE_KEYS.GLOBAL_LEVEL_RANGES, JSON.stringify(levelRanges), false);
    } catch (e) { console.error('Failed to save level ranges:', e); }
  };

  // ========== LOAD GLOBAL MONSTERS ==========
  const loadGlobalMonsters = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEYS.GLOBAL_MONSTERS, false);
      if (result?.value) {
        const savedMonsters = JSON.parse(result.value);
        // If empty array was saved, restore defaults
        if (!Array.isArray(savedMonsters) || savedMonsters.length === 0) {
          setMonsters(DEFAULT_MONSTERS);
          try { await window.storage.set(STORAGE_KEYS.GLOBAL_MONSTERS, JSON.stringify(DEFAULT_MONSTERS), false); } catch (e) {}
          return;
        }
        // Always ensure defaults are included
        const savedMap = new Map();
        savedMonsters.forEach(m => savedMap.set(m.name.toLowerCase(), m));
        const merged = DEFAULT_MONSTERS.map(dm => {
          const saved = savedMap.get(dm.name.toLowerCase());
          if (saved) { savedMap.delete(dm.name.toLowerCase()); return saved; }
          return dm;
        });
        const finalMonsters = [...merged, ...Array.from(savedMap.values())];
        setMonsters(finalMonsters);
        // Re-save to ensure defaults are persisted
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_MONSTERS, JSON.stringify(finalMonsters), false); } catch (e) {}
      } else {
        setMonsters(DEFAULT_MONSTERS);
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_MONSTERS, JSON.stringify(DEFAULT_MONSTERS), false); } catch (e) {}
      }
    } catch (e) { setMonsters(DEFAULT_MONSTERS); }
  };

  // ========== SAVE GLOBAL MONSTERS ==========
  const saveGlobalMonsters = async () => {
    try {
      await window.storage.set(STORAGE_KEYS.GLOBAL_MONSTERS, JSON.stringify(monsters), false);
    } catch (e) { console.error('Failed to save monsters:', e); }
  };

  // ========== LOAD GLOBAL HEROES ==========
  const loadGlobalHeroes = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEYS.GLOBAL_HEROES, false);
      if (result?.value) {
        const savedHeroes = JSON.parse(result.value);
        // If empty array was saved, restore defaults
        if (!Array.isArray(savedHeroes) || savedHeroes.length === 0) {
          setHeroes(DEFAULT_HEROES);
          try { await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(DEFAULT_HEROES), false); } catch (e) {}
          return;
        }
        // Always ensure defaults are included
        const savedMap = new Map();
        savedHeroes.forEach(h => savedMap.set(h.className.toLowerCase(), h));
        const merged = DEFAULT_HEROES.map(dh => {
          const saved = savedMap.get(dh.className.toLowerCase());
          if (saved) { savedMap.delete(dh.className.toLowerCase()); return saved; }
          return dh;
        });
        const finalHeroes = [...merged, ...Array.from(savedMap.values())];
        setHeroes(finalHeroes);
        // Re-save to ensure defaults are persisted
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(finalHeroes), false); } catch (e) {}
      } else {
        setHeroes(DEFAULT_HEROES);
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(DEFAULT_HEROES), false); } catch (e) {}
      }
    } catch (e) { setHeroes(DEFAULT_HEROES); }
  };

  // ========== SAVE GLOBAL HEROES ==========
  const saveGlobalHeroes = async () => {
    try {
      await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(heroes), false);
    } catch (e) { console.error('Failed to save heroes:', e); }
  };

  // ========== LOAD GLOBAL EQUIPMENT ==========
  const loadGlobalEquipment = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEYS.GLOBAL_EQUIPMENT, false);
      if (result?.value) {
        const savedEquipment = JSON.parse(result.value);
        // If empty array was saved, restore defaults
        if (!Array.isArray(savedEquipment) || savedEquipment.length === 0) {
          setEquipmentConfig(DEFAULT_EQUIPMENT);
          try { await window.storage.set(STORAGE_KEYS.GLOBAL_EQUIPMENT, JSON.stringify(DEFAULT_EQUIPMENT), false); } catch (e) {}
          return;
        }
        // Always ensure defaults are included
        const savedMap = new Map();
        savedEquipment.forEach(e => savedMap.set(e.name.toLowerCase(), e));
        const merged = DEFAULT_EQUIPMENT.map(de => {
          const saved = savedMap.get(de.name.toLowerCase());
          if (saved) { savedMap.delete(de.name.toLowerCase()); return saved; }
          return de;
        });
        const finalEquipment = [...merged, ...Array.from(savedMap.values())];
        setEquipmentConfig(finalEquipment);
        // Re-save to ensure defaults are persisted
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_EQUIPMENT, JSON.stringify(finalEquipment), false); } catch (e) {}
      } else {
        setEquipmentConfig(DEFAULT_EQUIPMENT);
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_EQUIPMENT, JSON.stringify(DEFAULT_EQUIPMENT), false); } catch (e) {}
      }
    } catch (e) { setEquipmentConfig(DEFAULT_EQUIPMENT); }
  };

  // ========== SAVE GLOBAL EQUIPMENT ==========
  const saveGlobalEquipment = async () => {
    try {
      await window.storage.set(STORAGE_KEYS.GLOBAL_EQUIPMENT, JSON.stringify(equipmentConfig), false);
    } catch (e) { console.error('Failed to save equipment:', e); }
  };

  // ========== SAVE ALL CONFIG SECTIONS ==========
  const saveAllConfig = async () => {
    try {
      await Promise.all([
        saveGlobalLevelRanges(),
        saveGlobalMonsters(),
        saveGlobalHeroes(),
        saveGlobalEquipment()
      ]);
      setShowUpdateSuccess(true);
      setShowMonstersUpdateSuccess(true);
      setShowHeroesUpdateSuccess(true);
      setShowEquipmentUpdateSuccess(true);
      setTimeout(() => {
        setShowUpdateSuccess(false);
        setShowMonstersUpdateSuccess(false);
        setShowHeroesUpdateSuccess(false);
        setShowEquipmentUpdateSuccess(false);
      }, 3000);
    } catch (e) { 
      console.error('Failed to save config:', e);
      alert('Failed to save some configuration!'); 
    }
  };

  // ============================================================================
  // SECTION 7: CHARACTER FUNCTIONS
  // ============================================================================

  // ========== APPLY CHARACTER STATS ==========
  const applyCharacterStats = (classType) => {
    const heroConfig = heroes.find(h => h.className === classType);
    if (classType && heroConfig) {
      setMaxBodyPoints(heroConfig.body);
      setMaxMindPoints(heroConfig.mind);
      setAttackDice(heroConfig.attack);
      setDefenseDice(heroConfig.defend);
      setCurrentBodyPoints(heroConfig.body);
      setCurrentMindPoints(heroConfig.mind);
      setMovementDice(String(heroConfig.movement || 2));
      setIsLoaded(false);
      setIsSaved(false);
      
      // Set mana if hero can use magic
      if (heroConfig.canUseMagic) {
        const baseMana = classType === 'Wizard' ? wizardBaseMana : (classType === 'Elf' ? elfBaseMana : 10);
        setMaxMana(baseMana);
        setCurrentMana(baseMana);
      } else {
        setMaxMana('');
        setCurrentMana('');
      }
      
      setWeaponsList([]);
      setArmorsList([]);
      setEquipment([]);
      setGold(0);
      
      // Set starting weapon if defined
      if (heroConfig.startingWeapon) setWeaponsList([heroConfig.startingWeapon]);
    }
  };

  // ========== HANDLE SELECT CLASS ==========
  const handleSelectClass = () => {
    if (!pendingCharacterType) { alert('Please select a character class first!'); return; }
    if (characterType) setShowClassConfirm(true);
    else { setCharacterType(pendingCharacterType); applyCharacterStats(pendingCharacterType); }
  };

  // ========== CONFIRM/CANCEL CLASS CHANGE ==========
  const confirmClassChange = () => {
    setCharacterType(pendingCharacterType);
    applyCharacterStats(pendingCharacterType);
    setShowClassConfirm(false);
  };

  const cancelClassChange = () => {
    setPendingCharacterType(characterType);
    setShowClassConfirm(false);
  };

  // ========== SAVE CHARACTER ==========
  const saveCharacter = async () => {
    if (!characterName.trim()) { alert('Please enter a character name!'); return; }
    const data = {
      characterName, characterType, maxBodyPoints, currentBodyPoints,
      maxMindPoints, currentMindPoints, maxMana, currentMana, gold, equipment,
      attackDice, defenseDice, weaponsList, armorsList, level, xp,
      showLevelXP, showMana, wizardBaseMana, elfBaseMana, combatLog, monsterKillCounts,
      movementDice, savedAt: new Date().toISOString()
    };
    try {
      await window.storage.set(`${STORAGE_KEYS.CHARACTER_PREFIX}${encodeURIComponent(characterName)}`, JSON.stringify(data), false);
      setIsLoaded(false);
      setIsSaved(true);
      setSaveFailed(false);
      setTimeout(() => setIsSaved(false), SAVE_MESSAGE_TIMEOUT_MS);
      await loadSavedCharactersList();
    } catch (e) {
      setSaveFailed(true);
      setIsSaved(false);
      setTimeout(() => setSaveFailed(false), SAVE_MESSAGE_TIMEOUT_MS);
    }
  };

  // ========== LOAD CHARACTER ==========
  const loadCharacter = async (name) => {
    try {
      const result = await window.storage.get(`${STORAGE_KEYS.CHARACTER_PREFIX}${encodeURIComponent(name)}`, false);
      if (result?.value) {
        const d = JSON.parse(result.value);
        setCharacterName(d.characterName || '');
        setCharacterType(d.characterType || '');
        setPendingCharacterType(d.characterType || '');
        setMaxBodyPoints(d.maxBodyPoints || '');
        setCurrentBodyPoints(d.currentBodyPoints || '');
        setMaxMindPoints(d.maxMindPoints || '');
        setCurrentMindPoints(d.currentMindPoints || '');
        setMaxMana(d.maxMana || '');
        setCurrentMana(d.currentMana || '');
        setGold(d.gold || 0);
        setEquipment(d.equipment || []);
        setAttackDice(d.attackDice || 0);
        setDefenseDice(d.defenseDice || 0);
        setWeaponsList(d.weaponsList || []);
        setArmorsList(d.armorsList || []);
        setLevel(d.level || 1);
        setXp(d.xp || 0);
        setShowLevelXP(d.showLevelXP !== undefined ? d.showLevelXP : true);
        setShowMana(d.showMana !== undefined ? d.showMana : true);
        setWizardBaseMana(d.wizardBaseMana !== undefined ? d.wizardBaseMana : DEFAULT_WIZARD_MANA);
        setElfBaseMana(d.elfBaseMana !== undefined ? d.elfBaseMana : DEFAULT_ELF_MANA);
        setCombatLog(d.combatLog || []);
        setMonsterKillCounts(d.monsterKillCounts || {});
        setMovementDice(d.movementDice !== undefined ? d.movementDice : '2');
        setShowLoadMenu(false);
        setIsLoaded(true);
        setIsSaved(false);
        setTimeout(() => setIsLoaded(false), SAVE_MESSAGE_TIMEOUT_MS);
      }
    } catch (e) { alert('Load failed!'); }
  };

  // ========== DELETE CHARACTER ==========
  const deleteCharacter = (name) => setCharacterToDelete(name);
  
  const confirmDeleteCharacter = async () => {
    if (!characterToDelete) return;
    setSavedCharacters(prev => prev.filter(n => n !== characterToDelete));
    setSavedCharactersData(prev => { const d = {...prev}; delete d[characterToDelete]; return d; });
    try {
      await window.storage.delete(`${STORAGE_KEYS.CHARACTER_PREFIX}${encodeURIComponent(characterToDelete)}`, false);
      alert(`"${characterToDelete}" deleted successfully!`);
    } catch (e) { alert('Delete failed!'); await loadSavedCharactersList(); }
    setCharacterToDelete(null);
  };

  const cancelDelete = () => setCharacterToDelete(null);

  // ========== NEW CHARACTER ==========
  const newCharacter = () => setShowNewCharacterConfirm(true);
  
  const confirmNewCharacter = () => {
    setCharacterName(''); setCharacterType(''); setPendingCharacterType('');
    setShowClassConfirm(false); setMaxBodyPoints(''); setCurrentBodyPoints('');
    setMaxMindPoints(''); setCurrentMindPoints(''); setMaxMana(''); setCurrentMana('');
    setGold(0); setEquipment([]); setAttackDice(0); setDefenseDice(0);
    setWeaponsList([]); setArmorsList([]); setLevel(1); setXp(0);
    setCombatLog([]); setMonsterKillCounts({}); setMovementDice('2');
    setShowLoadMenu(false); setShowNewCharacterConfirm(false);
    setIsLoaded(false); setIsSaved(false); setActiveTab('Character');
  };

  const cancelNewCharacter = () => setShowNewCharacterConfirm(false);

  // ============================================================================
  // SECTION 8: INVENTORY & EQUIPMENT FUNCTIONS
  // ============================================================================

  // ========== INVENTORY MANAGEMENT ==========
  const addEquipment = () => {
    if (newEquipment.trim()) { setEquipment(prev => [...prev, newEquipment.trim()]); setNewEquipment(''); }
  };
  const removeEquipment = (i) => { setEquipment(prev => prev.filter((_, idx) => idx !== i)); setInventoryToDelete(null); };

  // ========== WEAPON MANAGEMENT ==========
  const addWeapon = () => {
    if (selectedWeapon) {
      // Check hero's allowed weapons
      const heroConfig = heroes.find(h => h.className === characterType);
      if (heroConfig && heroConfig.allowedWeapons && !heroConfig.allowedWeapons.includes(selectedWeapon)) {
        setWeaponWarning(`${characterType} cannot equip ${selectedWeapon}!`);
        setTimeout(() => setWeaponWarning(''), WARNING_TIMEOUT_MS);
        return;
      }
      // Check equipment's allowed classes
      const equipConfig = equipmentConfig.find(e => e.name === selectedWeapon);
      if (equipConfig && equipConfig.allowedClasses && equipConfig.allowedClasses.length > 0 && !equipConfig.allowedClasses.includes(characterType)) {
        setWeaponWarning(`${selectedWeapon} cannot be used by ${characterType}!`);
        setTimeout(() => setWeaponWarning(''), WARNING_TIMEOUT_MS);
        return;
      }
      setWeaponsList(prev => [...prev, selectedWeapon]);
      setSelectedWeapon('');
    }
  };
  const removeWeapon = (i) => { setWeaponsList(prev => prev.filter((_, idx) => idx !== i)); setWeaponToDelete(null); };

  // ========== ARMOR MANAGEMENT ==========
  const addArmor = () => {
    if (selectedArmor) {
      // Check hero's allowed armor
      const heroConfig = heroes.find(h => h.className === characterType);
      if (heroConfig && heroConfig.allowedArmor && !heroConfig.allowedArmor.includes(selectedArmor)) {
        setArmorWarning(`${characterType} cannot equip ${selectedArmor}!`);
        setTimeout(() => setArmorWarning(''), WARNING_TIMEOUT_MS);
        return;
      }
      // Check equipment's allowed classes
      const equipConfig = equipmentConfig.find(e => e.name === selectedArmor);
      if (equipConfig && equipConfig.allowedClasses && equipConfig.allowedClasses.length > 0 && !equipConfig.allowedClasses.includes(characterType)) {
        setArmorWarning(`${selectedArmor} cannot be used by ${characterType}!`);
        setTimeout(() => setArmorWarning(''), WARNING_TIMEOUT_MS);
        return;
      }
      setArmorsList(prev => [...prev, selectedArmor]);
      setSelectedArmor('');
    }
  };
  const removeArmor = (i) => { setArmorsList(prev => prev.filter((_, idx) => idx !== i)); setArmorToDelete(null); };

  // ============================================================================
  // SECTION 9: COMBAT FUNCTIONS
  // ============================================================================

  // ========== MONSTER HIT ==========
  const handleMonsterHit = (monster) => {
    const xpGained = parseInt(monster.hitXP) || 0;
    setXp(prev => prev + xpGained);
    setCombatMessage(`Hit ${monster.name} for ${xpGained} XP!`);
    setTimeout(() => setCombatMessage(''), MESSAGE_TIMEOUT_MS);
    setCombatActionHistory(prev => [...prev, { type: 'hit', xp: xpGained, gold: 0, monster: monster.name }].slice(-COMBAT_ACTION_HISTORY_MAX));
    setCombatLog(prev => [`Hit ${monster.name} for ${xpGained} XP`, ...prev].slice(0, COMBAT_LOG_MAX_ENTRIES));
  };

  // ========== MONSTER KILLED ==========
  const handleMonsterKilled = (monster) => {
    const totalXP = (parseInt(monster.hitXP) || 0) + (parseInt(monster.killXP) || 0);
    const goldGained = parseInt(monster.gold) || 0;
    setXp(prev => prev + totalXP);
    setGold(prev => prev + goldGained);
    setCombatMessage(`Killed ${monster.name} for ${totalXP} XP / ${goldGained} Gold!`);
    setTimeout(() => setCombatMessage(''), MESSAGE_TIMEOUT_MS);
    setCombatActionHistory(prev => [...prev, { type: 'killed', xp: totalXP, gold: goldGained, monster: monster.name }].slice(-COMBAT_ACTION_HISTORY_MAX));
    setMonsterKillCounts(prev => ({ ...prev, [monster.name]: (prev[monster.name] || 0) + 1 }));
    setCombatLog(prev => [`Killed ${monster.name} for ${totalXP} XP / ${goldGained} Gold`, ...prev].slice(0, COMBAT_LOG_MAX_ENTRIES));
  };

  // ========== UNDO LAST COMBAT ==========
  const undoLastCombat = () => {
    if (combatActionHistory.length === 0) return;
    const last = combatActionHistory[combatActionHistory.length - 1];
    setXp(prev => Math.max(0, prev - last.xp));
    let msg = `UNDO: ${last.type === 'hit' ? 'Hit' : 'Killed'} ${last.monster}`;
    if (last.xp > 0) msg += ` (-${last.xp} XP)`;
    if (last.gold > 0) msg += ` (-${last.gold} Gold)`;
    setCombatLog(prev => [msg, ...prev].slice(0, COMBAT_LOG_MAX_ENTRIES));
    if (last.type === 'killed') {
      setMonsterKillCounts(prev => ({ ...prev, [last.monster]: Math.max(0, (prev[last.monster] || 0) - 1) }));
      if (last.gold) setGold(prev => Math.max(0, prev - last.gold));
    }
    setCombatActionHistory(prev => prev.slice(0, -1));
  };

  // ========== QUEST XP ==========
  const addQuestXP = () => {
    const gained = parseInt(questXPAmount) || 0;
    if (gained > 0) {
      setXp(prev => prev + gained);
      setCombatLog(prev => [`Quest completed for ${gained} XP`, ...prev].slice(0, COMBAT_LOG_MAX_ENTRIES));
    }
    setQuestXPAmount(0);
    setShowQuestXPInput(false);
  };

  // ========== GOLD MANAGEMENT ==========
  const addGold = () => {
    const amount = parseInt(addGoldAmount) || 0;
    if (amount !== 0) setGold(prev => Math.max(0, prev + amount));
    setAddGoldAmount(0);
  };

  // ========== STAT RESET FUNCTIONS ==========
  const resetBodyPoints = () => setCurrentBodyPoints((parseInt(maxBodyPoints) || 0) + currentBonuses.body);
  const resetMindPoints = () => setCurrentMindPoints((parseInt(maxMindPoints) || 0) + currentBonuses.mind);
  const handleUseMana = () => { setCurrentMana(Math.max(0, (currentMana || 0) - (parseInt(useManaAmount) || 0))); setUseManaAmount(0); };
  const handleResetMana = () => setCurrentMana((parseInt(maxMana) || 0) + currentBonuses.mana);


  // ============================================================================
  // SECTION 10: LEVEL RANGE FUNCTIONS
  // ============================================================================

  // ========== UPDATE LEVEL RANGE ==========
  const updateLevelRange = (levelIndex, field, value) => {
    const newRanges = [...levelRanges];
    const newValue = parseInt(value) || 0;
    if (field === 'maxXP' && levelIndex < levelRanges.length - 1) {
      if (newValue >= levelRanges[levelIndex + 1].minXP) {
        alert(`Max XP cannot exceed ${levelRanges[levelIndex + 1].minXP - 1}`);
        return;
      }
    }
    if (field === 'minXP' && levelIndex > 0) {
      if (newValue <= levelRanges[levelIndex - 1].maxXP) {
        alert(`Min XP must be greater than ${levelRanges[levelIndex - 1].maxXP}`);
        return;
      }
    }
    newRanges[levelIndex][field] = newValue;
    setLevelRanges(newRanges);
  };

  // ========== ADD/REMOVE LEVEL ==========
  const addLevel = () => {
    const last = levelRanges[levelRanges.length - 1];
    setLevelRanges([...levelRanges, { level: levelRanges.length + 1, minXP: last.maxXP + 1, maxXP: last.maxXP + 200, bonuses: [] }]);
  };

  const removeLevel = () => {
    if (levelRanges.length > 1) setShowRemoveLevelConfirm(true);
    else alert('Cannot remove the last level!');
  };

  const confirmRemoveLevel = () => {
    setLevelRanges(prev => prev.slice(0, -1));
    setShowRemoveLevelConfirm(false);
  };

  // ========== BONUS MANAGEMENT ==========
  const toggleBonusForm = (levelNum) => {
    if (expandedBonusLevel === levelNum) { setExpandedBonusLevel(null); setEditingBonus(null); }
    else { setExpandedBonusLevel(levelNum); setEditingBonus(null); setBonusForm({ characterClass: 'All Classes', body: 0, mind: 0, attack: 0, defense: 0, movement: 0, mana: 0 }); }
  };

  const updateBonusForm = (field, value) => setBonusForm(prev => ({ ...prev, [field]: value }));

  const saveLevelBonus = (levelNum) => {
    setLevelRanges(prev => prev.map(range => {
      if (range.level === levelNum) {
        if (editingBonus !== null) {
          const newBonuses = [...(range.bonuses || [])];
          newBonuses[editingBonus] = { ...bonusForm };
          return { ...range, bonuses: newBonuses };
        }
        return { ...range, bonuses: [...(range.bonuses || []), { ...bonusForm }] };
      }
      return range;
    }));
    setExpandedBonusLevel(null);
    setEditingBonus(null);
  };

  const editLevelBonus = (levelNum, bonusIndex, bonus) => {
    setExpandedBonusLevel(levelNum);
    setEditingBonus(bonusIndex);
    setBonusForm({ ...bonus });
  };

  const deleteLevelBonus = (levelNum, bonusIndex) => {
    setLevelRanges(prev => prev.map(range => range.level === levelNum ? { ...range, bonuses: range.bonuses.filter((_, i) => i !== bonusIndex) } : range));
    setBonusToDelete(null);
  };

  // ========== DOWNLOAD/UPLOAD LEVEL RANGES ==========
  const showLevelRangesDownload = () => setDownloadModal({ show: true, type: 'levelRanges' });
  
  const executeLevelRangesDownload = (format) => {
    // Export all level ranges data
    if (format === 'json') {
      downloadFile(levelRangesToJSON(levelRanges), 'heroquest-level-ranges.json', 'json');
    } else {
      downloadFile(levelRangesToXML(levelRanges), 'heroquest-level-ranges.xml', 'xml');
    }
    setDownloadModal({ show: false, type: null });
  };

  const uploadLevelRanges = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileContent = e.target.result;
      const isJSON = file.name.toLowerCase().endsWith('.json');
      const result = isJSON ? parseLevelRangesJSON(fileContent) : parseLevelRangesXML(fileContent);
      if (result.success) {
        // Overwrite with imported data
        setLevelRanges(result.data);
        try {
          await window.storage.set(STORAGE_KEYS.GLOBAL_LEVEL_RANGES, JSON.stringify(result.data), false);
          setImportMessage({ text: 'Level ranges imported and saved!', type: 'success' });
        } catch (err) { setImportMessage({ text: 'Imported but failed to save!', type: 'error' }); }
      } else { setImportMessage({ text: result.error, type: 'error' }); }
      setTimeout(() => setImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  // ========== UPDATE MANA BASE STATS ==========
  const updateManaBaseStats = () => {
    if (characterType === 'Wizard') { setMaxMana(wizardBaseMana); if (currentMana > wizardBaseMana) setCurrentMana(wizardBaseMana); }
    else if (characterType === 'Elf') { setMaxMana(elfBaseMana); if (currentMana > elfBaseMana) setCurrentMana(elfBaseMana); }
    setShowManaUpdateSuccess(true);
    setTimeout(() => setShowManaUpdateSuccess(false), WARNING_TIMEOUT_MS);
  };

  // ============================================================================
  // SECTION 11: MONSTER FUNCTIONS
  // ============================================================================

  // ========== ADD MONSTER ==========
  const addMonster = () => {
    if (newMonsterName.trim()) {
      setMonsters(prev => [...prev, { name: newMonsterName.trim(), hitXP: 1, killXP: 3, gold: 0, movement: 1, attack: 1, defend: 1, body: 1, mind: 1 }]);
      setNewMonsterName('');
      setShowAddMonsterForm(false);
    }
  };

  // ========== DELETE MONSTER ==========
  const deleteMonster = (index) => {
    if (DEFAULT_MONSTER_NAMES.includes(monsters[index]?.name)) return;
    setMonsterToDelete(index);
  };
  const confirmDeleteMonster = () => { setMonsters(prev => prev.filter((_, i) => i !== monsterToDelete)); setMonsterToDelete(null); };
  const cancelDeleteMonster = () => setMonsterToDelete(null);

  // ========== UPDATE MONSTER ==========
  const updateMonsterField = (index, field, value) => {
    setMonsters(prev => prev.map((m, i) => {
      if (i !== index) return m;
      if (field === 'name') return { ...m, name: value };
      const numValue = parseInt(value) || 0;
      if (field === 'hitXP') {
        // hitXP cannot exceed killXP
        const maxHit = m.killXP || 0;
        return { ...m, hitXP: Math.min(numValue, maxHit) };
      }
      if (field === 'killXP') {
        // If killXP is reduced below hitXP, also reduce hitXP
        const newKill = numValue;
        const newHit = m.hitXP > newKill ? newKill : m.hitXP;
        return { ...m, killXP: newKill, hitXP: newHit };
      }
      return { ...m, [field]: numValue };
    }));
  };

  // ========== TOGGLE MONSTER STATS ==========
  const toggleMonsterStats = (index) => setExpandedMonsterStats(prev => ({ ...prev, [index]: !prev[index] }));

  // ========== DOWNLOAD/UPLOAD MONSTERS ==========
  const showMonstersDownload = () => setDownloadModal({ show: true, type: 'monsters' });
  
  const executeMonstersDownload = (format) => {
    // Only export user-added monsters (not defaults)
    const userMonsters = monsters.filter(m => !DEFAULT_MONSTER_NAMES.includes(m.name));
    if (userMonsters.length === 0) {
      setMonstersImportMessage({ text: 'No user-added monsters to export!', type: 'error' });
      setTimeout(() => setMonstersImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
      setDownloadModal({ show: false, type: null });
      return;
    }
    if (format === 'json') {
      downloadFile(monstersToJSON(userMonsters), 'heroquest-monsters.json', 'json');
    } else {
      downloadFile(monstersToXML(userMonsters), 'heroquest-monsters.xml', 'xml');
    }
    setDownloadModal({ show: false, type: null });
  };

  const uploadMonsters = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileContent = e.target.result;
      const isJSON = file.name.toLowerCase().endsWith('.json');
      const result = isJSON ? parseMonstersJSON(fileContent) : parseMonstersXML(fileContent);
      if (result.success) {
        // Merge imported monsters with defaults (don't overwrite defaults)
        const importedMonsters = result.data.filter(m => !DEFAULT_MONSTER_NAMES.includes(m.name));
        const currentUserMonsters = monsters.filter(m => !DEFAULT_MONSTER_NAMES.includes(m.name));
        // Add imported monsters that don't already exist
        const newUserMonsters = importedMonsters.filter(im => 
          !currentUserMonsters.some(cm => cm.name.toLowerCase() === im.name.toLowerCase())
        );
        const mergedMonsters = [...monsters, ...newUserMonsters];
        setMonsters(mergedMonsters);
        try {
          await window.storage.set(STORAGE_KEYS.GLOBAL_MONSTERS, JSON.stringify(mergedMonsters), false);
          setMonstersImportMessage({ text: `${newUserMonsters.length} monster(s) imported!`, type: 'success' });
        } catch (err) { setMonstersImportMessage({ text: 'Imported but failed to save!', type: 'error' }); }
      } else { setMonstersImportMessage({ text: result.error, type: 'error' }); }
      setTimeout(() => setMonstersImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const triggerMonsterFileInput = () => document.getElementById('monster-file-input')?.click();

  // ============================================================================
  // SECTION 12: HERO FUNCTIONS
  // ============================================================================

  // ========== ADD HERO ==========
  const addHero = () => {
    if (!newHeroForm.className.trim()) { alert('Please enter a class name!'); return; }
    if (heroes.some(h => h.className.toLowerCase() === newHeroForm.className.trim().toLowerCase())) {
      alert('A hero class with this name already exists!'); return;
    }
    setHeroes(prev => [...prev, { ...newHeroForm, className: newHeroForm.className.trim(), startingWeapon: newHeroForm.allowedWeapons[0] || 'Dagger' }]);
    setNewHeroForm({ className: '', attack: 1, defend: 1, body: 1, mind: 1, movement: 2, canUseMagic: false, mana: 0, allowedWeapons: [], allowedArmor: [] });
    setShowAddHeroForm(false);
  };

  // ========== DELETE HERO ==========
  const deleteHero = (index) => {
    if (DEFAULT_HERO_CLASSES.includes(heroes[index]?.className)) { alert('Cannot delete default hero classes!'); return; }
    setHeroToDelete(index);
  };
  const confirmDeleteHero = () => { setHeroes(prev => prev.filter((_, i) => i !== heroToDelete)); setHeroToDelete(null); };
  const cancelDeleteHero = () => setHeroToDelete(null);

  // ========== UPDATE HERO ==========
  const updateHeroField = (index, field, value) => {
    setHeroes(prev => prev.map((h, i) => {
      if (i !== index) return h;
      if (['attack', 'defend', 'body', 'mind', 'movement', 'mana'].includes(field)) return { ...h, [field]: parseInt(value) || 0 };
      if (field === 'canUseMagic') return { ...h, [field]: value };
      return { ...h, [field]: value };
    }));
  };

  // ========== UPDATE HERO STARTING WEAPON ==========
  const updateHeroStartingWeapon = (index, weapon) => {
    setHeroes(prev => prev.map((h, i) => i === index ? { ...h, startingWeapon: weapon } : h));
  };

  // ========== TOGGLE HERO RULES ==========
  const toggleHeroRules = (index) => setExpandedHeroRules(prev => ({ ...prev, [index]: !prev[index] }));

  // ========== WEAPON/ARMOR TOGGLES (BIDIRECTIONAL) ==========
  const toggleHeroWeapon = (index, weapon) => {
    const hero = heroes[index];
    const isCurrentlyAllowed = (hero.allowedWeapons || []).includes(weapon);
    
    // Update hero's allowedWeapons
    setHeroes(prev => prev.map((h, i) => {
      if (i !== index) return h;
      const allowed = h.allowedWeapons || [];
      return { ...h, allowedWeapons: isCurrentlyAllowed ? allowed.filter(w => w !== weapon) : [...allowed, weapon] };
    }));
    
    // Update equipment's allowedClasses (bidirectional)
    setEquipmentConfig(prev => prev.map(e => {
      if (e.name !== weapon || e.type !== 'Weapon') return e;
      const allowed = e.allowedClasses || [];
      return { ...e, allowedClasses: isCurrentlyAllowed ? allowed.filter(c => c !== hero.className) : [...allowed, hero.className] };
    }));
  };

  const toggleHeroArmor = (index, armor) => {
    const hero = heroes[index];
    const isCurrentlyAllowed = (hero.allowedArmor || []).includes(armor);
    
    // Update hero's allowedArmor
    setHeroes(prev => prev.map((h, i) => {
      if (i !== index) return h;
      const allowed = h.allowedArmor || [];
      return { ...h, allowedArmor: isCurrentlyAllowed ? allowed.filter(a => a !== armor) : [...allowed, armor] };
    }));
    
    // Update equipment's allowedClasses (bidirectional)
    setEquipmentConfig(prev => prev.map(e => {
      if (e.name !== armor || e.type !== 'Armor') return e;
      const allowed = e.allowedClasses || [];
      return { ...e, allowedClasses: isCurrentlyAllowed ? allowed.filter(c => c !== hero.className) : [...allowed, hero.className] };
    }));
  };

  // ========== UPDATE NEW HERO FORM ==========
  const updateNewHeroForm = (field, value) => setNewHeroForm(prev => ({ ...prev, [field]: value }));
  const toggleNewHeroWeapon = (weapon) => setNewHeroForm(prev => ({ ...prev, allowedWeapons: prev.allowedWeapons.includes(weapon) ? prev.allowedWeapons.filter(w => w !== weapon) : [...prev.allowedWeapons, weapon] }));
  const toggleNewHeroArmor = (armor) => setNewHeroForm(prev => ({ ...prev, allowedArmor: prev.allowedArmor.includes(armor) ? prev.allowedArmor.filter(a => a !== armor) : [...prev.allowedArmor, armor] }));

  // ========== DOWNLOAD/UPLOAD HEROES ==========
  const showHeroesDownload = () => setDownloadModal({ show: true, type: 'heroes' });
  
  const executeHeroesDownload = (format) => {
    // Only export user-added heroes (not defaults)
    const userHeroes = heroes.filter(h => !DEFAULT_HERO_CLASSES.includes(h.className));
    if (userHeroes.length === 0) {
      setHeroesImportMessage({ text: 'No user-added heroes to export!', type: 'error' });
      setTimeout(() => setHeroesImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
      setDownloadModal({ show: false, type: null });
      return;
    }
    if (format === 'json') {
      downloadFile(heroesToJSON(userHeroes), 'heroquest-heroes.json', 'json');
    } else {
      downloadFile(heroesToXML(userHeroes), 'heroquest-heroes.xml', 'xml');
    }
    setDownloadModal({ show: false, type: null });
  };

  const uploadHeroes = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileContent = e.target.result;
      const isJSON = file.name.toLowerCase().endsWith('.json');
      const result = isJSON ? parseHeroesJSON(fileContent) : parseHeroesXML(fileContent);
      if (result.success) {
        // Merge imported heroes with defaults (don't overwrite defaults)
        const importedHeroes = result.data.filter(h => !DEFAULT_HERO_CLASSES.includes(h.className));
        const currentUserHeroes = heroes.filter(h => !DEFAULT_HERO_CLASSES.includes(h.className));
        // Add imported heroes that don't already exist
        const newUserHeroes = importedHeroes.filter(ih => 
          !currentUserHeroes.some(ch => ch.className.toLowerCase() === ih.className.toLowerCase())
        );
        const mergedHeroes = [...heroes, ...newUserHeroes];
        setHeroes(mergedHeroes);
        try {
          await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(mergedHeroes), false);
          setHeroesImportMessage({ text: `${newUserHeroes.length} hero(es) imported!`, type: 'success' });
        } catch (err) { setHeroesImportMessage({ text: 'Imported but failed to save!', type: 'error' }); }
      } else { setHeroesImportMessage({ text: result.error, type: 'error' }); }
      setTimeout(() => setHeroesImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const triggerHeroesFileInput = () => heroesFileInputRef.current?.click();

  // ========== DOWNLOAD/UPLOAD EQUIPMENT ==========
  const showEquipmentDownload = () => setDownloadModal({ show: true, type: 'equipment' });
  
  const executeEquipmentDownload = (format) => {
    // Only export user-added equipment (not defaults)
    const userEquipment = equipmentConfig.filter(e => !DEFAULT_EQUIPMENT_NAMES.includes(e.name));
    if (userEquipment.length === 0) {
      setEquipmentImportMessage({ text: 'No user-added equipment to export!', type: 'error' });
      setTimeout(() => setEquipmentImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
      setDownloadModal({ show: false, type: null });
      return;
    }
    if (format === 'json') {
      downloadFile(equipmentToJSON(userEquipment), 'heroquest-equipment.json', 'json');
    } else {
      downloadFile(equipmentToXML(userEquipment), 'heroquest-equipment.xml', 'xml');
    }
    setDownloadModal({ show: false, type: null });
  };

  const uploadEquipment = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const fileContent = e.target.result;
      const isJSON = file.name.toLowerCase().endsWith('.json');
      const result = isJSON ? parseEquipmentJSON(fileContent) : parseEquipmentXML(fileContent);
      if (result.success) {
        // Merge imported equipment with defaults (don't overwrite defaults)
        const importedEquipment = result.data.filter(eq => !DEFAULT_EQUIPMENT_NAMES.includes(eq.name));
        const currentUserEquipment = equipmentConfig.filter(eq => !DEFAULT_EQUIPMENT_NAMES.includes(eq.name));
        // Add imported equipment that doesn't already exist
        const newUserEquipment = importedEquipment.filter(ie => 
          !currentUserEquipment.some(ce => ce.name.toLowerCase() === ie.name.toLowerCase())
        );
        const mergedEquipment = [...equipmentConfig, ...newUserEquipment];
        setEquipmentConfig(mergedEquipment);
        try {
          await window.storage.set(STORAGE_KEYS.GLOBAL_EQUIPMENT, JSON.stringify(mergedEquipment), false);
          setEquipmentImportMessage({ text: `${newUserEquipment.length} equipment item(s) imported!`, type: 'success' });
        } catch (err) { setEquipmentImportMessage({ text: 'Imported but failed to save!', type: 'error' }); }
      } else { setEquipmentImportMessage({ text: result.error, type: 'error' }); }
      setTimeout(() => setEquipmentImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const triggerEquipmentFileInput = () => equipmentFileInputRef.current?.click();

  // ========== EXECUTE DOWNLOAD (COMMON) ==========
  const executeDownload = (format) => {
    if (downloadModal.type === 'levelRanges') {
      executeLevelRangesDownload(format);
    } else if (downloadModal.type === 'monsters') {
      executeMonstersDownload(format);
    } else if (downloadModal.type === 'heroes') {
      executeHeroesDownload(format);
    } else if (downloadModal.type === 'equipment') {
      executeEquipmentDownload(format);
    }
  };

  const showCopyModal = () => {
    let content = '';
    let typeName = '';
    if (downloadModal.type === 'levelRanges') {
      // Copy all level ranges data
      content = levelRangesToXML(levelRanges);
      typeName = 'Level Ranges';
    } else if (downloadModal.type === 'monsters') {
      const userMonsters = monsters.filter(m => !DEFAULT_MONSTER_NAMES.includes(m.name));
      if (userMonsters.length === 0) {
        setMonstersImportMessage({ text: 'No user-added monsters to copy!', type: 'error' });
        setTimeout(() => setMonstersImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
        setDownloadModal({ show: false, type: null });
        return;
      }
      content = monstersToXML(userMonsters);
      typeName = 'Monsters';
    } else if (downloadModal.type === 'heroes') {
      const userHeroes = heroes.filter(h => !DEFAULT_HERO_CLASSES.includes(h.className));
      if (userHeroes.length === 0) {
        setHeroesImportMessage({ text: 'No user-added heroes to copy!', type: 'error' });
        setTimeout(() => setHeroesImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
        setDownloadModal({ show: false, type: null });
        return;
      }
      content = heroesToXML(userHeroes);
      typeName = 'Heroes';
    } else if (downloadModal.type === 'equipment') {
      const userEquipment = equipmentConfig.filter(e => !DEFAULT_EQUIPMENT_NAMES.includes(e.name));
      if (userEquipment.length === 0) {
        setEquipmentImportMessage({ text: 'No user-added equipment to copy!', type: 'error' });
        setTimeout(() => setEquipmentImportMessage({ text: '', type: '' }), WARNING_TIMEOUT_MS);
        setDownloadModal({ show: false, type: null });
        return;
      }
      content = equipmentToXML(userEquipment);
      typeName = 'Equipment';
    }
    setCopyModal({ show: true, content, type: typeName });
    setDownloadModal({ show: false, type: null });
  };

  const closeCopyModal = () => setCopyModal({ show: false, content: '', type: '' });

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(copyModal.content);
      alert('Copied to clipboard!');
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = copyModal.content;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      alert('Copied to clipboard!');
    }
  };

  const cancelDownload = () => setDownloadModal({ show: false, type: null });


  // ============================================================================
  // SECTION 13: EQUIPMENT CONFIG FUNCTIONS
  // ============================================================================

  // ========== ADD EQUIPMENT ==========
  const addEquipmentConfig = () => {
    if (!newEquipmentForm.name.trim()) { alert('Please enter an equipment name!'); return; }
    if (equipmentConfig.some(e => e.name.toLowerCase() === newEquipmentForm.name.trim().toLowerCase())) {
      alert('Equipment with this name already exists!'); return;
    }
    const newEquipName = newEquipmentForm.name.trim();
    const newEquip = { ...newEquipmentForm, name: newEquipName };
    
    // Update existing equipment with bidirectional incompatibility
    setEquipmentConfig(prev => {
      const updated = prev.map(e => {
        if (newEquip.incompatibleWith.includes(e.name)) {
          const targetIncomp = e.incompatibleWith || [];
          if (!targetIncomp.includes(newEquipName)) {
            return { ...e, incompatibleWith: [...targetIncomp, newEquipName] };
          }
        }
        return e;
      });
      return [...updated, newEquip];
    });
    
    setNewEquipmentForm({ name: '', type: 'Weapon', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: [] });
    setShowAddEquipmentForm(false);
  };

  // ========== DELETE EQUIPMENT ==========
  const deleteEquipmentConfig = (index) => {
    if (DEFAULT_EQUIPMENT_NAMES.includes(equipmentConfig[index]?.name)) { 
      alert('Cannot delete default equipment!'); return; 
    }
    setEquipmentToDelete(index);
  };
  const confirmDeleteEquipment = () => { 
    const deletedName = equipmentConfig[equipmentToDelete]?.name;
    setEquipmentConfig(prev => prev
      .filter((_, i) => i !== equipmentToDelete)
      .map(e => ({
        ...e,
        incompatibleWith: (e.incompatibleWith || []).filter(n => n !== deletedName)
      }))
    ); 
    setEquipmentToDelete(null); 
  };
  const cancelDeleteEquipment = () => setEquipmentToDelete(null);

  // ========== UPDATE EQUIPMENT ==========
  const updateEquipmentField = (index, field, value) => {
    setEquipmentConfig(prev => prev.map((e, i) => {
      if (i !== index) return e;
      return { ...e, [field]: value };
    }));
  };

  // ========== TOGGLE EQUIPMENT RULES ==========
  const toggleEquipmentRules = (index) => setExpandedEquipmentRules(prev => ({ ...prev, [index]: !prev[index] }));

  // ========== TOGGLE INCOMPATIBLE EQUIPMENT (BIDIRECTIONAL) ==========
  const toggleIncompatibleEquipment = (index, equipName) => {
    setEquipmentConfig(prev => {
      const currentEquip = prev[index];
      const currentIncomp = currentEquip.incompatibleWith || [];
      const isCurrentlyIncompatible = currentIncomp.includes(equipName);
      
      return prev.map((e, i) => {
        // Update the source equipment
        if (i === index) {
          return { 
            ...e, 
            incompatibleWith: isCurrentlyIncompatible 
              ? currentIncomp.filter(n => n !== equipName) 
              : [...currentIncomp, equipName] 
          };
        }
        // Update the target equipment (bidirectional)
        if (e.name === equipName) {
          const targetIncomp = e.incompatibleWith || [];
          return { 
            ...e, 
            incompatibleWith: isCurrentlyIncompatible 
              ? targetIncomp.filter(n => n !== currentEquip.name) 
              : [...targetIncomp, currentEquip.name] 
          };
        }
        return e;
      });
    });
  };

  // ========== TOGGLE ALLOWED CLASS FOR EQUIPMENT (BIDIRECTIONAL) ==========
  const toggleEquipmentAllowedClass = (index, className) => {
    const equip = equipmentConfig[index];
    const isCurrentlyAllowed = (equip.allowedClasses || []).includes(className);
    
    // Update equipment's allowedClasses
    setEquipmentConfig(prev => prev.map((e, i) => {
      if (i !== index) return e;
      const allowed = e.allowedClasses || [];
      return { ...e, allowedClasses: isCurrentlyAllowed ? allowed.filter(c => c !== className) : [...allowed, className] };
    }));
    
    // Update hero's allowedWeapons or allowedArmor (bidirectional)
    setHeroes(prev => prev.map(h => {
      if (h.className !== className) return h;
      if (equip.type === 'Weapon') {
        const allowed = h.allowedWeapons || [];
        return { ...h, allowedWeapons: isCurrentlyAllowed ? allowed.filter(w => w !== equip.name) : [...allowed, equip.name] };
      } else if (equip.type === 'Armor') {
        const allowed = h.allowedArmor || [];
        return { ...h, allowedArmor: isCurrentlyAllowed ? allowed.filter(a => a !== equip.name) : [...allowed, equip.name] };
      }
      return h;
    }));
  };

  // ========== NEW EQUIPMENT FORM HELPERS ==========
  const updateNewEquipmentForm = (field, value) => setNewEquipmentForm(prev => ({ ...prev, [field]: value }));
  const toggleNewEquipmentIncompatible = (equipName) => setNewEquipmentForm(prev => ({ 
    ...prev, 
    incompatibleWith: prev.incompatibleWith.includes(equipName) 
      ? prev.incompatibleWith.filter(n => n !== equipName) 
      : [...prev.incompatibleWith, equipName] 
  }));
  const toggleNewEquipmentAllowedClass = (className) => setNewEquipmentForm(prev => ({ 
    ...prev, 
    allowedClasses: prev.allowedClasses.includes(className) 
      ? prev.allowedClasses.filter(c => c !== className) 
      : [...prev.allowedClasses, className] 
  }));

  // ========== GET ALL EQUIPMENT NAMES ==========
  const getAllEquipmentNames = () => equipmentConfig.map(e => e.name);
  const getWeaponNames = () => equipmentConfig.filter(e => e.type === 'Weapon').map(e => e.name);
  const getArmorNames = () => equipmentConfig.filter(e => e.type === 'Armor').map(e => e.name);


  // ============================================================================
  // SECTION 14: RENDER - MAIN LAYOUT & TAB NAVIGATION
  // ============================================================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-900 via-stone-800 to-gray-900 p-4">
      <div className="max-w-2xl mx-auto bg-gradient-to-br from-amber-50 to-stone-100 rounded-lg shadow-2xl border-4 border-amber-700 p-6">
        
        {/* ========== HEADER ========== */}
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-amber-900 mb-1">Hero Quest</h1>
          <p className="text-sm text-stone-600">Character Tracker</p>
        </div>

        {/* ========== TAB NAVIGATION ========== */}
        <div className="flex gap-2 mb-6 border-b-2 border-amber-700">
          {['Character', 'Combat', 'Config', 'About'].map((tab) => {
            const isDisabled = tab === 'Combat' && !showLevelXP;
            return (
              <button
                key={tab}
                onClick={() => !isDisabled && setActiveTab(tab)}
                disabled={isDisabled}
                className={`px-4 py-2 font-semibold transition-all ${
                  isDisabled
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : activeTab === tab
                      ? 'bg-amber-700 text-white border-t-2 border-l-2 border-r-2 border-amber-700 rounded-t-md'
                      : 'bg-amber-100 text-stone-700 hover:bg-amber-200'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* ========== DOWNLOAD FORMAT MODAL ========== */}
        {downloadModal.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg border-4 border-amber-700 p-6 max-w-sm w-full mx-4 shadow-2xl">
              <h3 className="text-lg font-bold text-amber-900 mb-4 text-center">Select Download Format</h3>
              <p className="text-sm text-stone-600 mb-4 text-center">
                Choose the file format for your {downloadModal.type === 'levelRanges' ? 'Level Ranges' : downloadModal.type === 'monsters' ? 'Monsters' : 'Heroes'} data:
              </p>
              <div className="flex gap-3 mb-3">
                <button
                  onClick={() => executeDownload('json')}
                  className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 font-medium"
                >
                  <div className="text-lg">JSON</div>
                  <div className="text-xs opacity-80">Recommended</div>
                </button>
                <button
                  onClick={() => executeDownload('xml')}
                  className="flex-1 bg-purple-600 text-white px-4 py-3 rounded-md hover:bg-purple-700 font-medium"
                >
                  <div className="text-lg">XML</div>
                  <div className="text-xs opacity-80">Legacy</div>
                </button>
              </div>
              <button
                onClick={showCopyModal}
                className="w-full bg-amber-600 text-white px-4 py-3 rounded-md hover:bg-amber-700 font-medium mb-3"
              >
                <div className="text-lg">Copy XML</div>
                <div className="text-xs opacity-80">Manual Copy/Paste</div>
              </button>
              <button
                onClick={cancelDownload}
                className="w-full bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ========== COPY XML MODAL ========== */}
        {copyModal.show && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg border-4 border-amber-700 p-6 max-w-2xl w-full mx-4 shadow-2xl max-h-[90vh] flex flex-col">
              <h3 className="text-lg font-bold text-amber-900 mb-2 text-center">{copyModal.type} - XML</h3>
              <p className="text-sm text-stone-600 mb-3 text-center">
                Copy the content below and save it as a .xml file
              </p>
              <textarea
                readOnly
                value={copyModal.content}
                className="flex-1 w-full p-3 border-2 border-amber-600 rounded-md font-mono text-xs bg-gray-50 resize-none min-h-[300px]"
                onClick={(e) => e.target.select()}
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={copyToClipboard}
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium"
                >
                  Copy to Clipboard
                </button>
                <button
                  onClick={closeCopyModal}
                  className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================================ */}
        {/* SECTION 15: RENDER - CHARACTER TAB */}
        {/* ============================================================================ */}
        {activeTab === 'Character' && (
          <div>
            {/* ========== CHARACTER NAME ========== */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-stone-700 mb-2">
                <User className="inline w-4 h-4 mr-1" />Character Name
              </label>
              <input type="text" value={characterName} onChange={(e) => setCharacterName(e.target.value)} placeholder="Enter hero name" className="w-full px-4 py-2 border-2 border-amber-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white" />
            </div>

            {/* ========== CHARACTER CLASS ========== */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-stone-700 mb-2">Character Class</label>
              <div className="flex gap-2">
                <select value={pendingCharacterType} onChange={(e) => setPendingCharacterType(e.target.value)} className="flex-1 px-4 py-2 border-2 border-amber-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white">
                  <option value="">Select character class...</option>
                  {heroes.map(h => <option key={h.className} value={h.className}>{h.className}</option>)}
                </select>
                <button onClick={handleSelectClass} className="bg-amber-700 text-white px-6 py-2 rounded-md hover:bg-amber-800 font-medium">Select</button>
              </div>
              {showClassConfirm && (
                <div className="mt-2">
                  <div className="flex gap-2">
                    <button onClick={confirmClassChange} className="flex-1 bg-amber-700 text-white px-4 py-1.5 rounded-md hover:bg-amber-800 font-medium">Confirm</button>
                    <button onClick={cancelClassChange} className="flex-1 bg-gray-600 text-white px-4 py-1.5 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
                  </div>
                  <p className="text-xs text-center text-red-600 mt-1 font-semibold">(This action will clear all Weapons/Armor/Inventory to default!)</p>
                </div>
              )}
            </div>

            {/* ========== XP & LEVEL ========== */}
            {showLevelXP && (
              <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-stone-800 text-sm">XP (Level {level})</h3>
                  <div className="flex items-center gap-2">
                    {showQuestXPInput && <input type="number" value={questXPAmount} onChange={(e) => setQuestXPAmount(parseInt(e.target.value) || 0)} min="0" className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" placeholder="XP" />}
                    <button onClick={() => showQuestXPInput ? addQuestXP() : setShowQuestXPInput(true)} className="bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">{showQuestXPInput ? 'OK' : 'Quest Completed'}</button>
                  </div>
                </div>
                <div className="flex-1 h-8 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                  <div 
                    className="h-full bg-amber-700 transition-all duration-300" 
                    style={{ 
                      width: `${(() => {
                        const currentLevelRange = levelRanges.find(r => r.level === level);
                        if (!currentLevelRange) return 0;
                        const progress = ((xp - currentLevelRange.minXP) / (currentLevelRange.maxXP - currentLevelRange.minXP)) * 100;
                        return Math.min(100, Math.max(0, progress));
                      })()}%` 
                    }}
                  ></div>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">
                    {xp} / {(() => {
                      const currentLevelRange = levelRanges.find(r => r.level === level);
                      return currentLevelRange ? currentLevelRange.maxXP : 0;
                    })()}
                  </div>
                </div>
              </div>
            )}

            {/* ========== LEVEL UP MESSAGE ========== */}
            {levelUpMessage && (
              <div className="mb-4 p-4 bg-green-100 border-2 border-green-700 rounded-md">
                <p className="text-center text-2xl font-bold text-green-900">{levelUpMessage}</p>
              </div>
            )}

            {/* ========== BASE STATS & COMBAT DICE ========== */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                <h3 className="font-bold text-stone-800 mb-2 text-sm">Base Stats</h3>
                <div className="space-y-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1"><Heart className="inline w-3 h-3 mr-1 text-red-600" />Body Points</label>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setMaxBodyPoints(Math.max(0, (parseInt(maxBodyPoints) || 0) - 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                      <div className="flex-1 px-2 py-0.5 border-2 border-amber-600 rounded-md bg-gray-100 text-center text-lg font-bold">
                        {parseInt(maxBodyPoints) || 0}{currentBonuses.body > 0 && <span className="text-green-600"> (+{currentBonuses.body})</span>}
                      </div>
                      <button onClick={() => setMaxBodyPoints((parseInt(maxBodyPoints) || 0) + 1)} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1"><Brain className="inline w-3 h-3 mr-1 text-blue-600" />Mind Points</label>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setMaxMindPoints(Math.max(0, (parseInt(maxMindPoints) || 0) - 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                      <div className="flex-1 px-2 py-0.5 border-2 border-amber-600 rounded-md bg-gray-100 text-center text-lg font-bold">
                        {parseInt(maxMindPoints) || 0}{currentBonuses.mind > 0 && <span className="text-green-600"> (+{currentBonuses.mind})</span>}
                      </div>
                      <button onClick={() => setMaxMindPoints((parseInt(maxMindPoints) || 0) + 1)} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                <h3 className="font-bold text-stone-800 mb-2 text-sm">Combat Dice</h3>
                <div className="space-y-2">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1"><Sword className="inline w-3 h-3 mr-1 text-red-700" />Attack Dice</label>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setAttackDice(Math.max(0, attackDice - 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                      <div className="flex-1 px-2 py-0.5 border-2 border-amber-600 rounded-md bg-gray-100 text-center text-lg font-bold">
                        {attackDice}{currentBonuses.attack > 0 && <span className="text-green-600"> (+{currentBonuses.attack})</span>}
                      </div>
                      <button onClick={() => setAttackDice(attackDice + 1)} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1"><Shield className="inline w-3 h-3 mr-1 text-blue-700" />Defense Dice</label>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setDefenseDice(Math.max(0, defenseDice - 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                      <div className="flex-1 px-2 py-0.5 border-2 border-amber-600 rounded-md bg-gray-100 text-center text-lg font-bold">
                        {defenseDice}{currentBonuses.defense > 0 && <span className="text-green-600"> (+{currentBonuses.defense})</span>}
                      </div>
                      <button onClick={() => setDefenseDice(defenseDice + 1)} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========== GOLD & MOVEMENT ========== */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-stone-800 text-sm"><Coins className="inline w-4 h-4 mr-1 text-yellow-600" />Gold</h3>
                  <div className="flex items-center gap-1">
                    <input type="number" value={addGoldAmount} onChange={(e) => setAddGoldAmount(Math.max(0, parseInt(e.target.value) || 0))} min="0" className="w-16 px-1 py-0.5 border-2 border-amber-600 rounded-md bg-white text-center text-xs" placeholder="0" />
                    <button onClick={() => { setGold(gold + (parseInt(addGoldAmount) || 0)); setAddGoldAmount(0); }} className="bg-stone-600 text-white p-1.5 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    <button onClick={() => { setGold(Math.max(0, gold - (parseInt(addGoldAmount) || 0))); setAddGoldAmount(0); }} className="bg-stone-600 text-white p-1.5 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                  </div>
                </div>
                <div className="w-full px-3 py-1 border-2 border-amber-600 rounded-md bg-gray-100 text-center text-xl font-bold text-amber-900 mb-2">
                  {gold}
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setGold(Math.max(0, gold - 10))} className="flex-1 bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">-10</button>
                  <button onClick={() => setGold(Math.max(0, gold - 1))} className="flex-1 bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">-1</button>
                  <button onClick={() => setGold(gold + 1)} className="flex-1 bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">+1</button>
                  <button onClick={() => setGold(gold + 10)} className="flex-1 bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">+10</button>
                </div>
              </div>
              <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                <h3 className="font-bold text-stone-800 mb-2 text-sm">Movement</h3>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Dice</label>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setMovementDice(String(Math.max(0, parseInt(movementDice) - 1)))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                    <div className="flex-1 px-2 py-0.5 border-2 border-amber-600 rounded-md bg-gray-100 text-center text-lg font-bold">
                      {parseInt(movementDice) || 0}{currentBonuses.movement > 0 && <span className="text-green-600"> (+{currentBonuses.movement})</span>}
                    </div>
                    <button onClick={() => setMovementDice(String((parseInt(movementDice) || 0) + 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* ========== BODY POINTS BAR ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-stone-800 text-sm"><Heart className="inline w-4 h-4 mr-1 text-red-600" />Body Points</h3>
                <button onClick={resetBodyPoints} className="bg-amber-700 text-white px-2 py-0.5 rounded-md hover:bg-amber-800 text-xs font-medium">Reset to Max</button>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setCurrentBodyPoints(Math.max(0, (currentBodyPoints || 0) - 1))} className="bg-stone-600 text-white p-2 rounded-md hover:bg-stone-700"><Minus className="w-4 h-4" /></button>
                <div className="flex-1 h-8 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                  <div className="h-full bg-amber-700 transition-all duration-300" style={{ width: `${maxBodyPoints ? ((currentBodyPoints || 0) / ((parseInt(maxBodyPoints) || 0) + currentBonuses.body)) * 100 : 0}%` }}></div>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">{currentBodyPoints || 0} / {(parseInt(maxBodyPoints) || 0) + currentBonuses.body}</div>
                </div>
                <button onClick={() => setCurrentBodyPoints(Math.min((parseInt(maxBodyPoints) || 0) + currentBonuses.body, (currentBodyPoints || 0) + 1))} className="bg-stone-600 text-white p-2 rounded-md hover:bg-stone-700"><Plus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* ========== MIND POINTS BAR ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-stone-800 text-sm"><Brain className="inline w-4 h-4 mr-1 text-blue-600" />Mind Points</h3>
                <button onClick={resetMindPoints} className="bg-amber-700 text-white px-2 py-0.5 rounded-md hover:bg-amber-800 text-xs font-medium">Reset to Max</button>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setCurrentMindPoints(Math.max(0, (currentMindPoints || 0) - 1))} className="bg-stone-600 text-white p-2 rounded-md hover:bg-stone-700"><Minus className="w-4 h-4" /></button>
                <div className="flex-1 h-8 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                  <div className="h-full bg-amber-700 transition-all duration-300" style={{ width: `${maxMindPoints ? ((currentMindPoints || 0) / ((parseInt(maxMindPoints) || 0) + currentBonuses.mind)) * 100 : 0}%` }}></div>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">{currentMindPoints || 0} / {(parseInt(maxMindPoints) || 0) + currentBonuses.mind}</div>
                </div>
                <button onClick={() => setCurrentMindPoints(Math.min((parseInt(maxMindPoints) || 0) + currentBonuses.mind, (currentMindPoints || 0) + 1))} className="bg-stone-600 text-white p-2 rounded-md hover:bg-stone-700"><Plus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* ========== MANA BAR ========== */}
            {canUseMana && showMana && (
              <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-stone-800 text-sm"><Brain className="inline w-4 h-4 mr-1 text-purple-600" />Mana</h3>
                  <button onClick={handleResetMana} className="bg-amber-700 text-white px-2 py-0.5 rounded-md hover:bg-amber-800 text-xs font-medium">Reset to Max</button>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <button onClick={() => setCurrentMana(Math.max(0, (currentMana || 0) - 1))} className="bg-stone-600 text-white p-2 rounded-md hover:bg-stone-700"><Minus className="w-4 h-4" /></button>
                  <div className="flex-1 h-8 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                    <div className="h-full bg-amber-700 transition-all duration-300" style={{ width: `${maxMana ? ((currentMana || 0) / ((parseInt(maxMana) || 0) + currentBonuses.mana)) * 100 : 0}%` }}></div>
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">{currentMana || 0} / {(parseInt(maxMana) || 0) + currentBonuses.mana}</div>
                  </div>
                  <button onClick={() => setCurrentMana(Math.min((parseInt(maxMana) || 0) + currentBonuses.mana, (currentMana || 0) + 1))} className="bg-stone-600 text-white p-2 rounded-md hover:bg-stone-700"><Plus className="w-4 h-4" /></button>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" value={useManaAmount} onChange={(e) => setUseManaAmount(parseInt(e.target.value) || 0)} min="0" className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" />
                  <button onClick={handleUseMana} className="bg-amber-700 text-white px-4 py-1 rounded-md hover:bg-amber-800 font-medium">Use Mana</button>
                </div>
              </div>
            )}

            {/* ========== WEAPONS ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-2 text-sm"><Sword className="inline w-4 h-4 mr-1 text-red-700" />Weapons</h3>
              <div className="flex gap-2 mb-3">
                <select value={selectedWeapon} onChange={(e) => setSelectedWeapon(e.target.value)} className="flex-1 px-3 py-2 border-2 border-amber-600 rounded-md bg-white">
                  <option value="">Select weapon...</option>
                  {equipmentConfig.filter(e => e.type === 'Weapon').map(e => <option key={e.name} value={e.name}>{e.name}</option>)}
                </select>
                <button onClick={addWeapon} className="bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium">Add</button>
              </div>
              {weaponWarning && <p className="text-red-600 text-sm font-semibold mb-2 text-center">{weaponWarning}</p>}
              <div className="space-y-2">
                {weaponsList.length === 0 ? <p className="text-sm text-stone-500 italic text-center py-2">No weapons yet</p> : weaponsList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                    <span className="text-stone-800">{item}</span>
                    {weaponToDelete === i ? (
                      <div className="flex gap-1">
                        <button onClick={() => removeWeapon(i)} className="bg-red-600 text-white px-2 py-0.5 rounded text-xs font-medium">Yes</button>
                        <button onClick={() => setWeaponToDelete(null)} className="bg-gray-600 text-white px-2 py-0.5 rounded text-xs font-medium">No</button>
                      </div>
                    ) : (
                      <button onClick={() => setWeaponToDelete(i)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ========== ARMOR ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-2 text-sm"><Shield className="inline w-4 h-4 mr-1 text-blue-700" />Armor</h3>
              <div className="flex gap-2 mb-3">
                <select value={selectedArmor} onChange={(e) => setSelectedArmor(e.target.value)} className="flex-1 px-3 py-2 border-2 border-amber-600 rounded-md bg-white">
                  <option value="">Select armor...</option>
                  {equipmentConfig.filter(e => e.type === 'Armor').map(e => <option key={e.name} value={e.name}>{e.name}</option>)}
                </select>
                <button onClick={addArmor} className="bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium">Add</button>
              </div>
              {armorWarning && <p className="text-red-600 text-sm font-semibold mb-2 text-center">{armorWarning}</p>}
              <div className="space-y-2">
                {armorsList.length === 0 ? <p className="text-sm text-stone-500 italic text-center py-2">No armor yet</p> : armorsList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                    <span className="text-stone-800">{item}</span>
                    {armorToDelete === i ? (
                      <div className="flex gap-1">
                        <button onClick={() => removeArmor(i)} className="bg-red-600 text-white px-2 py-0.5 rounded text-xs font-medium">Yes</button>
                        <button onClick={() => setArmorToDelete(null)} className="bg-gray-600 text-white px-2 py-0.5 rounded text-xs font-medium">No</button>
                      </div>
                    ) : (
                      <button onClick={() => setArmorToDelete(i)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* ========== INVENTORY ========== */}
            <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-2 text-sm">Inventory</h3>
              <div className="flex gap-2 mb-3">
                <input type="text" value={newEquipment} onChange={(e) => setNewEquipment(e.target.value)} placeholder="Add item..." className="flex-1 px-3 py-2 border-2 border-amber-600 rounded-md bg-white" />
                <button onClick={addEquipment} className="bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium">Add</button>
              </div>
              <div className="space-y-2">
                {equipment.length === 0 ? <p className="text-sm text-stone-500 italic text-center py-2">No items yet</p> : equipment.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                    <span className="text-stone-800">{item}</span>
                    {inventoryToDelete === i ? (
                      <div className="flex gap-1">
                        <button onClick={() => removeEquipment(i)} className="bg-red-600 text-white px-2 py-0.5 rounded text-xs font-medium">Yes</button>
                        <button onClick={() => setInventoryToDelete(null)} className="bg-gray-600 text-white px-2 py-0.5 rounded text-xs font-medium">No</button>
                      </div>
                    ) : (
                      <button onClick={() => setInventoryToDelete(i)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* ============================================================================ */}
        {/* SECTION 16: RENDER - COMBAT TAB */}
        {/* ============================================================================ */}
        {activeTab === 'Combat' && showLevelXP && (
          <div>
            {/* ========== XP & LEVEL ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-stone-800 text-base">XP (Level {level})</h3>
                <div className="flex items-center gap-2">
                  {showQuestXPInput && <input type="number" value={questXPAmount} onChange={(e) => setQuestXPAmount(parseInt(e.target.value) || 0)} min="0" className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" />}
                  <button onClick={() => showQuestXPInput ? addQuestXP() : setShowQuestXPInput(true)} className="bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">{showQuestXPInput ? 'OK' : 'Quest Completed'}</button>
                </div>
              </div>
              <div className="flex-1 h-8 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                <div 
                  className="h-full bg-amber-700 transition-all duration-300" 
                  style={{ 
                    width: `${(() => {
                      const currentLevelRange = levelRanges.find(r => r.level === level);
                      if (!currentLevelRange) return 0;
                      const progress = ((xp - currentLevelRange.minXP) / (currentLevelRange.maxXP - currentLevelRange.minXP)) * 100;
                      return Math.min(100, Math.max(0, progress));
                    })()}%` 
                  }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">
                  {xp} / {(() => {
                    const currentLevelRange = levelRanges.find(r => r.level === level);
                    return currentLevelRange ? currentLevelRange.maxXP : 0;
                  })()}
                </div>
              </div>
            </div>

            {/* ========== LEVEL UP MESSAGE ========== */}
            {levelUpMessage && (
              <div className="mb-4 p-4 bg-green-100 border-2 border-green-700 rounded-md">
                <p className="text-center text-2xl font-bold text-green-900">{levelUpMessage}</p>
              </div>
            )}

            {/* ========== COMBAT SECTION ========== */}
            <div className="mb-4 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-stone-800 text-base">Combat <span className="text-stone-600 text-xs">(Hit/Kill XP | Gold from kill)</span></h3>
                <div className="flex items-center gap-2">
                  {combatMessage && <span className="font-bold text-green-600 text-sm">{combatMessage}</span>}
                  <button onClick={undoLastCombat} disabled={combatActionHistory.length === 0} className="bg-red-600 text-white px-2 py-1 rounded-md hover:bg-red-700 text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed">Undo</button>
                  <span className="text-stone-600 text-xs font-medium">X {combatActionHistory.length}</span>
                </div>
              </div>
              <div className="space-y-2">
                {monsters.length === 0 ? (
                  <p className="text-sm text-stone-500 italic text-center py-2">No monsters configured. Add monsters in Config tab.</p>
                ) : (
                  monsters.map((monster, index) => (
                    <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleMonsterStats(index)} className="text-amber-700 hover:text-amber-900 font-bold text-2xl">{expandedMonsterStats[index] ? '−' : '+'}</button>
                        <span className="text-stone-700 flex-1"><span className="font-bold">{monster.name}</span> = ({monster.hitXP} / {monster.killXP} XP) ({monster.gold || 0}<Coins className="inline w-3 h-3 ml-0.5 text-yellow-600" />)</span>
                        <span className="text-stone-600 text-sm font-medium">Slain: {monsterKillCounts[monster.name] || 0}</span>
                        <button onClick={() => handleMonsterHit(monster)} className="bg-yellow-700 text-white px-3 py-1 rounded-md hover:bg-yellow-800 text-sm font-medium">Hit</button>
                        <button onClick={() => handleMonsterKilled(monster)} className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 text-sm font-medium">Killed</button>
                      </div>
                      {expandedMonsterStats[index] && (
                        <div className="mt-2 pt-2 border-t border-amber-400 grid grid-cols-5 gap-2 text-xs text-center">
                          <div><span className="font-bold text-stone-700">Move</span><br/>{monster.movement}</div>
                          <div><span className="font-bold text-stone-700">Atk</span><br/>{monster.attack}</div>
                          <div><span className="font-bold text-stone-700">Def</span><br/>{monster.defend}</div>
                          <div><span className="font-bold text-stone-700">Body</span><br/>{monster.body}</div>
                          <div><span className="font-bold text-stone-700">Mind</span><br/>{monster.mind}</div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* ========== COMBAT LOG ========== */}
            <div className="p-4 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-3 text-base">Combat Log</h3>
              <div className="space-y-1">
                {combatLog.length === 0 ? (
                  <p className="text-sm text-stone-500 italic text-center py-2">No combat actions yet</p>
                ) : (
                  <ul className="list-disc list-inside space-y-1">
                    {combatLog.map((entry, index) => (
                      <li key={index} className={`text-sm ${entry.startsWith('UNDO:') ? 'text-red-600' : entry.includes('achieved Level') ? 'text-green-700 font-bold' : 'text-stone-700'}`}>{entry}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}


        {/* ============================================================================ */}
        {/* SECTION 17: RENDER - CONFIG TAB */}
        {/* ============================================================================ */}
        {activeTab === 'Config' && (
          <div>
            {/* ========== LEVEL RANGES SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowLevelRanges(!showLevelRanges)}
              >
                <span className="text-amber-700 font-bold text-2xl">{showLevelRanges ? '−' : '+'}</span>
                <h3 className="font-bold text-stone-800 text-base">Level Ranges <span className="font-normal text-stone-600">(min/max XP)</span></h3>
              </div>
              {showLevelRanges && (
                <>
                  <div className="flex justify-end gap-1 mb-3 mt-3">
                    <button onClick={addLevel} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-xs font-medium">Add Level</button>
                    <button onClick={removeLevel} className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 text-xs font-medium">Remove Level</button>
                  </div>
                  {showRemoveLevelConfirm && (
                    <div className="mb-3 p-3 bg-red-50 border-2 border-red-600 rounded-md">
                      <p className="text-sm text-stone-800 mb-2 text-center">Remove Level {levelRanges.length}?</p>
                      <div className="flex gap-2">
                        <button onClick={confirmRemoveLevel} className="flex-1 bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 text-sm font-medium">Confirm</button>
                        <button onClick={() => setShowRemoveLevelConfirm(false)} className="flex-1 bg-gray-600 text-white px-3 py-1 rounded-md hover:bg-gray-700 text-sm font-medium">Cancel</button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 mb-3">
                    {levelRanges.map((range, index) => (
                      <div key={index}>
                        <div className="flex items-center gap-2">
                          <span className="w-8 text-center font-bold text-stone-700 flex-shrink-0">{range.level}</span>
                          <input type="number" value={range.minXP} onChange={(e) => updateLevelRange(index, 'minXP', e.target.value)} className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" />
                          <span className="text-stone-600 flex-shrink-0">-</span>
                          <input type="number" value={range.maxXP} onChange={(e) => updateLevelRange(index, 'maxXP', e.target.value)} className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" />
                          {range.level === 1 ? (
                            <span className="ml-2 font-bold text-stone-700 text-xs">(No Bonus Available!)</span>
                          ) : (
                            expandedBonusLevel !== range.level && (
                              <button onClick={() => toggleBonusForm(range.level)} className="ml-2 bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">Add Level Bonus</button>
                            )
                          )}
                        </div>
                        {/* Bonus Form */}
                        {expandedBonusLevel === range.level && (
                          <div className="mt-2 p-3 bg-amber-50 border-2 border-amber-600 rounded-md">
                            <div className="space-y-2">
                              <div>
                                <label className="block text-xs font-bold text-stone-700 mb-1">Character Class</label>
                                <select value={bonusForm.characterClass} onChange={(e) => updateBonusForm('characterClass', e.target.value)} className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-sm">
                                  <option>All Classes</option>
                                  {heroes.map(h => <option key={h.className}>{h.className}</option>)}
                                </select>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {['body', 'mind', 'attack', 'defense', 'movement'].map(stat => (
                                  <div key={stat}>
                                    <label className="block text-xs font-bold text-stone-700 mb-1">{stat.charAt(0).toUpperCase() + stat.slice(1)}</label>
                                    <input type="number" value={bonusForm[stat]} onChange={(e) => updateBonusForm(stat, e.target.value)} className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" />
                                  </div>
                                ))}
                                {(bonusForm.characterClass === 'All Classes' || heroes.find(h => h.className === bonusForm.characterClass)?.canUseMagic) && (
                                  <div>
                                    <label className="block text-xs font-bold text-stone-700 mb-1">Mana</label>
                                    <input type="number" value={bonusForm.mana} onChange={(e) => updateBonusForm('mana', e.target.value)} className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" />
                                  </div>
                                )}
                              </div>
                              <div className="flex gap-2 justify-end">
                                <button onClick={() => saveLevelBonus(range.level)} className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-1.5 rounded-md text-sm font-medium">{editingBonus !== null ? 'Update' : 'Save'}</button>
                                <button onClick={() => { setExpandedBonusLevel(null); setEditingBonus(null); }} className="bg-gray-600 text-white px-4 py-1.5 rounded-md hover:bg-gray-700 text-sm font-medium">Cancel</button>
                              </div>
                            </div>
                          </div>
                        )}
                        {/* Display saved bonuses */}
                        {range.bonuses && range.bonuses.length > 0 && (
                          <div className="mt-2 ml-10 space-y-1">
                            {range.bonuses.map((bonus, bonusIdx) => {
                              // Hide the bonus being edited
                              if (editingBonus === bonusIdx && expandedBonusLevel === range.level) {
                                return null;
                              }
                              return (
                              <div key={bonusIdx} className="flex items-center justify-between bg-amber-100 border border-amber-600 rounded-md px-2 py-1 text-xs">
                                <span className="text-amber-900">
                                  <span className="font-bold">{bonus.characterClass}:</span>
                                  {bonus.body != 0 && ` (Body+${bonus.body})`}
                                  {bonus.mind != 0 && ` (Mind+${bonus.mind})`}
                                  {bonus.attack != 0 && ` (Atk+${bonus.attack})`}
                                  {bonus.defense != 0 && ` (Def+${bonus.defense})`}
                                  {bonus.movement != 0 && ` (Move+${bonus.movement})`}
                                  {bonus.mana != 0 && ` (Mana+${bonus.mana})`}
                                </span>
                                <div className="flex gap-1 items-center">
                                  <button onClick={() => editLevelBonus(range.level, bonusIdx, bonus)} className="bg-amber-700 text-white px-2 py-1 rounded-md hover:bg-amber-800 text-xs font-medium">Edit</button>
                                  {bonusToDelete?.level === range.level && bonusToDelete?.idx === bonusIdx ? (
                                    <>
                                      <button onClick={() => deleteLevelBonus(range.level, bonusIdx)} className="bg-red-600 text-white px-2 py-0.5 rounded text-xs font-medium">Yes</button>
                                      <button onClick={() => setBonusToDelete(null)} className="bg-gray-600 text-white px-2 py-0.5 rounded text-xs font-medium">No</button>
                                    </>
                                  ) : (
                                    <button onClick={() => setBonusToDelete({ level: range.level, idx: bonusIdx })} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                                  )}
                                </div>
                              </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <button onClick={saveAllConfig} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                      <button onClick={showLevelRangesDownload} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 font-medium flex items-center gap-1 text-sm"><Download className="w-4 h-4" />Export</button>
                      <button onClick={triggerFileInput} className="bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 font-medium flex items-center gap-1 text-sm"><Upload className="w-4 h-4" />Import</button>
                      <input ref={fileInputRef} type="file" accept=".xml,.json" onChange={uploadLevelRanges} className="hidden" />
                    </div>
                    {showUpdateSuccess && <span className="text-green-600 font-semibold">Update Successful</span>}
                    {importMessage.text && <span className={`font-semibold ${importMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{importMessage.text}</span>}
                  </div>
                </>              )}
            </div>


            {/* ========== MONSTERS SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowMonsters(!showMonsters)}
              >
                <span className="text-amber-700 font-bold text-2xl">{showMonsters ? '−' : '+'}</span>
                <h3 className="text-stone-800 text-base"><span className="font-bold">Monsters</span> (Name | Hit/Kill XP | Gold)</h3>
              </div>
              {showMonsters && (
                <>
                  <div className="flex justify-end mb-3 mt-3">
                    <button onClick={() => !showAddMonsterForm && setShowAddMonsterForm(true)} className={`bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-medium ${showAddMonsterForm ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}>Add Monster</button>
                  </div>
                  {showAddMonsterForm && (
                    <div className="mb-3 p-3 bg-amber-50 border-2 border-amber-600 rounded-md">
                      <input type="text" value={newMonsterName} onChange={(e) => setNewMonsterName(e.target.value)} placeholder="Monster name..." className="w-full px-3 py-1 border-2 border-amber-600 rounded-md bg-white mb-2" />
                      <div className="flex gap-2 justify-end">
                        <button onClick={addMonster} className="bg-amber-700 text-white px-4 py-1 rounded-md hover:bg-amber-800 text-sm font-medium">Add</button>
                        <button onClick={() => { setShowAddMonsterForm(false); setNewMonsterName(''); }} className="bg-gray-500 text-white px-4 py-1 rounded-md hover:bg-gray-600 text-sm font-medium">Cancel</button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 mb-3">
                    {monsters.length === 0 ? (
                      <p className="text-sm text-stone-500 italic text-center py-2">No monsters yet</p>
                    ) : (
                      monsters.map((monster, index) => (
                        <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <button onClick={() => toggleMonsterStats(index)} className="text-amber-700 hover:text-amber-900 font-bold text-2xl flex-shrink-0">{expandedMonsterStats[index] ? '−' : '+'}</button>
                            <input type="text" value={monster.name} onChange={(e) => updateMonsterField(index, 'name', e.target.value)} className="flex-1 min-w-24 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-sm font-medium" />
                            <div className="flex items-center gap-1">
                              <span className="text-stone-600">(</span>
                              <input type="number" value={monster.hitXP} onChange={(e) => updateMonsterField(index, 'hitXP', e.target.value)} className="w-12 px-1 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" min="0" title="Hit XP" />
                              <span className="text-stone-600">/</span>
                              <input type="number" value={monster.killXP} onChange={(e) => updateMonsterField(index, 'killXP', e.target.value)} className="w-12 px-1 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" min="0" title="Kill XP" />
                              <span className="text-stone-600 text-xs">XP)</span>
                              <input type="number" value={monster.gold || 0} onChange={(e) => updateMonsterField(index, 'gold', e.target.value)} className="w-12 px-1 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" min="0" title="Gold" />
                              <span className="text-stone-600 text-xs">Gold</span>
                            </div>
                            {!DEFAULT_MONSTER_NAMES.includes(monster.name) && (
                              monsterToDelete === index ? (
                                <div className="flex gap-1">
                                  <button onClick={confirmDeleteMonster} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
                                  <button onClick={cancelDeleteMonster} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
                                </div>
                              ) : (
                                <button onClick={() => deleteMonster(index)} className="text-red-600 hover:text-red-800 flex-shrink-0"><X className="w-5 h-5" /></button>
                              )
                            )}
                          </div>
                          {expandedMonsterStats[index] && (
                            <div className="mt-2 pt-2 border-t border-amber-400 grid grid-cols-5 gap-2 text-xs text-center">
                              <div>
                                <span className="font-bold text-stone-700">Move</span>
                                <input type="number" value={monster.movement || 1} onChange={(e) => updateMonsterField(index, 'movement', e.target.value)} className="w-full px-1 py-0.5 border border-amber-600 rounded bg-white text-center" min="0" />
                              </div>
                              <div>
                                <span className="font-bold text-stone-700">Atk</span>
                                <input type="number" value={monster.attack || 1} onChange={(e) => updateMonsterField(index, 'attack', e.target.value)} className="w-full px-1 py-0.5 border border-amber-600 rounded bg-white text-center" min="0" />
                              </div>
                              <div>
                                <span className="font-bold text-stone-700">Def</span>
                                <input type="number" value={monster.defend || 1} onChange={(e) => updateMonsterField(index, 'defend', e.target.value)} className="w-full px-1 py-0.5 border border-amber-600 rounded bg-white text-center" min="0" />
                              </div>
                              <div>
                                <span className="font-bold text-stone-700">Body</span>
                                <input type="number" value={monster.body || 1} onChange={(e) => updateMonsterField(index, 'body', e.target.value)} className="w-full px-1 py-0.5 border border-amber-600 rounded bg-white text-center" min="0" />
                              </div>
                              <div>
                                <span className="font-bold text-stone-700">Mind</span>
                                <input type="number" value={monster.mind || 1} onChange={(e) => updateMonsterField(index, 'mind', e.target.value)} className="w-full px-1 py-0.5 border border-amber-600 rounded bg-white text-center" min="0" />
                              </div>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <button onClick={saveAllConfig} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                      <button onClick={showMonstersDownload} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 font-medium flex items-center gap-1 text-sm"><Download className="w-4 h-4" />Export</button>
                      <button onClick={triggerMonsterFileInput} className="bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 font-medium flex items-center gap-1 text-sm"><Upload className="w-4 h-4" />Import</button>
                      <input id="monster-file-input" type="file" accept=".xml,.json" onChange={uploadMonsters} className="hidden" />
                    </div>
                    {showMonstersUpdateSuccess && <span className="text-green-600 font-semibold">Update Successful</span>}
                    {monstersImportMessage.text && <span className={`font-semibold ${monstersImportMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{monstersImportMessage.text}</span>}
                  </div>
                </>
              )}
            </div>

            {/* ========== HEROES SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowHeroes(!showHeroes)}
              >
                <span className="text-amber-700 font-bold text-2xl">{showHeroes ? '−' : '+'}</span>
                <h3 className="font-bold text-stone-800 text-base">Heroes</h3>
              </div>
              {showHeroes && (
                <>
                  <div className="flex justify-end mb-3 mt-3">
                    <button onClick={() => !showAddHeroForm && setShowAddHeroForm(true)} className={`bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-medium ${showAddHeroForm ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}>Add Hero Class</button>
                  </div>
                  {showAddHeroForm && (
                    <div className="mb-3 p-3 bg-amber-50 border-2 border-amber-600 rounded-md">
                      <input type="text" value={newHeroForm.className} onChange={(e) => updateNewHeroForm('className', e.target.value)} placeholder="Class name..." className="w-full px-3 py-1 border-2 border-amber-600 rounded-md bg-white mb-2" />
                      <div className="flex gap-2 justify-end">
                        <button onClick={addHero} className="bg-amber-700 text-white px-4 py-1 rounded-md hover:bg-amber-800 text-sm font-medium">Add</button>
                        <button onClick={() => { setShowAddHeroForm(false); setNewHeroForm({ className: '', attack: 1, defend: 1, body: 1, mind: 1, movement: 2, canUseMagic: false, mana: 0, allowedWeapons: [], allowedArmor: [] }); }} className="bg-gray-500 text-white px-4 py-1 rounded-md hover:bg-gray-600 text-sm font-medium">Cancel</button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 mb-3">
                    {heroes.length === 0 ? (
                      <p className="text-sm text-stone-500 italic text-center py-2">No heroes configured</p>
                    ) : (
                      heroes.map((hero, index) => (
                      <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span 
                            className="text-amber-700 hover:text-amber-900 font-bold text-2xl cursor-pointer"
                            onClick={() => toggleHeroRules(index)}
                          >{expandedHeroRules[index] ? '−' : '+'}</span>
                          <span 
                            className="font-bold text-stone-800 flex-1 cursor-pointer hover:text-amber-700"
                            onClick={() => toggleHeroRules(index)}
                          >{hero.className}</span>
                          <span className="text-xs text-stone-600">A:{hero.attack} D:{hero.defend} B:{hero.body} M:{hero.mind} Mv:{hero.movement}{hero.canUseMagic && hero.mana ? ` Mana:${hero.mana}` : ''}</span>
                          {heroToDelete === index ? (
                            <div className="flex gap-1">
                              <button onClick={confirmDeleteHero} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
                              <button onClick={cancelDeleteHero} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
                            </div>
                          ) : (
                            !DEFAULT_HERO_CLASSES.includes(hero.className) && (
                              <button onClick={() => deleteHero(index)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                            )
                          )}
                        </div>
                        {expandedHeroRules[index] && (
                          <div className="mt-2 pt-2 border-t border-amber-400 space-y-2">
                            <div className="grid grid-cols-5 gap-2 text-xs text-center">
                              {['attack', 'defend', 'body', 'mind', 'movement'].map(stat => (
                                <div key={stat}>
                                  <span className="font-bold text-stone-700">{stat.charAt(0).toUpperCase() + stat.slice(1)}</span>
                                  <input type="number" value={hero[stat]} onChange={(e) => updateHeroField(index, stat, e.target.value)} className="w-full px-1 py-0.5 border border-amber-600 rounded bg-white text-center" min="0" />
                                </div>
                              ))}
                            </div>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={hero.canUseMagic} onChange={(e) => updateHeroField(index, 'canUseMagic', e.target.checked)} className="w-4 h-4" />
                              <span className="text-stone-700 text-sm font-medium">Can Use Magic</span>
                            </label>
                            {hero.canUseMagic && (
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                  <label className="text-xs font-bold text-stone-700">Base Mana:</label>
                                  <input type="number" value={hero.mana || 0} onChange={(e) => updateHeroField(index, 'mana', e.target.value)} className="w-16 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" min="0" />
                                </div>
                                <div className="flex items-center gap-2 flex-1">
                                  <label className="text-xs font-bold text-stone-700">Starting Weapon:</label>
                                  <select
                                    value={hero.startingWeapon || ''}
                                    onChange={(e) => updateHeroStartingWeapon(index, e.target.value)}
                                    className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white text-sm"
                                  >
                                    <option value="">Select weapon...</option>
                                    {equipmentConfig.filter(e => e.type === 'Weapon').map(e => <option key={e.name} value={e.name}>{e.name}</option>)}
                                  </select>
                                </div>
                              </div>
                            )}
                            {!hero.canUseMagic && (
                              <div className="flex items-center gap-2">
                                <label className="text-xs font-bold text-stone-700">Starting Weapon:</label>
                                <select
                                  value={hero.startingWeapon || ''}
                                  onChange={(e) => updateHeroStartingWeapon(index, e.target.value)}
                                  className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white text-sm"
                                >
                                  <option value="">Select weapon...</option>
                                  {equipmentConfig.filter(e => e.type === 'Weapon').map(e => <option key={e.name} value={e.name}>{e.name}</option>)}
                                </select>
                              </div>
                            )}
                            <div>
                              <span className="text-xs font-bold text-stone-700">Allowed Weapons:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {equipmentConfig.filter(e => e.type === 'Weapon').map(e => (
                                  <button key={e.name} onClick={() => toggleHeroWeapon(index, e.name)} className={`px-2 py-0.5 rounded text-xs ${(hero.allowedWeapons || []).includes(e.name) ? 'bg-amber-700 text-white' : 'bg-gray-200 text-stone-700'}`}>{e.name}</button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="text-xs font-bold text-stone-700">Allowed Armor:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {equipmentConfig.filter(e => e.type === 'Armor').map(e => (
                                  <button key={e.name} onClick={() => toggleHeroArmor(index, e.name)} className={`px-2 py-0.5 rounded text-xs ${(hero.allowedArmor || []).includes(e.name) ? 'bg-amber-700 text-white' : 'bg-gray-200 text-stone-700'}`}>{e.name}</button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <button onClick={saveAllConfig} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                      <button onClick={showHeroesDownload} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 font-medium flex items-center gap-1 text-sm"><Download className="w-4 h-4" />Export</button>
                      <button onClick={triggerHeroesFileInput} className="bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 font-medium flex items-center gap-1 text-sm"><Upload className="w-4 h-4" />Import</button>
                      <input ref={heroesFileInputRef} type="file" accept=".xml,.json" onChange={uploadHeroes} className="hidden" />
                    </div>
                    {showHeroesUpdateSuccess && <span className="text-green-600 font-semibold">Update Successful</span>}
                    {heroesImportMessage.text && <span className={`font-semibold ${heroesImportMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{heroesImportMessage.text}</span>}
                  </div>
                </>
              )}
            </div>

            {/* ========== EQUIPMENT CONFIG SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowEquipmentConfig(!showEquipmentConfig)}
              >
                <span className="text-amber-700 font-bold text-2xl">{showEquipmentConfig ? '−' : '+'}</span>
                <h3 className="font-bold text-stone-800 text-base">Weapons/Armor</h3>
              </div>
              {showEquipmentConfig && (
                <>
                  <div className="flex justify-end mb-3 mt-3">
                    <button onClick={() => !showAddEquipmentForm && setShowAddEquipmentForm(true)} className={`bg-blue-600 text-white px-3 py-1 rounded-md text-xs font-medium ${showAddEquipmentForm ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}>Add Equipment</button>
                  </div>
                  {showAddEquipmentForm && (
                    <div className="mb-3 p-3 bg-amber-50 border-2 border-amber-600 rounded-md">
                      <div className="flex gap-2 mb-2">
                        <input type="text" value={newEquipmentForm.name} onChange={(e) => updateNewEquipmentForm('name', e.target.value)} placeholder="Equipment name..." className="flex-1 px-3 py-1 border-2 border-amber-600 rounded-md bg-white" />
                        <select value={newEquipmentForm.type} onChange={(e) => updateNewEquipmentForm('type', e.target.value)} className="px-3 py-1 border-2 border-amber-600 rounded-md bg-white">
                          <option value="Weapon">Weapon</option>
                          <option value="Armor">Armor</option>
                        </select>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button onClick={addEquipmentConfig} className="bg-amber-700 text-white px-4 py-1 rounded-md hover:bg-amber-800 text-sm font-medium">Add</button>
                        <button onClick={() => { setShowAddEquipmentForm(false); setNewEquipmentForm({ name: '', type: 'Weapon', attackDiagonally: false, rangedAttack: false, incompatibleWith: [], allowedClasses: [] }); }} className="bg-gray-500 text-white px-4 py-1 rounded-md hover:bg-gray-600 text-sm font-medium">Cancel</button>
                      </div>
                    </div>
                  )}

                  {/* ========== WEAPONS CONTAINER ========== */}
                  <div className="mb-3 border-2 border-red-300 rounded-md">
                    <div 
                      className="flex items-center gap-2 bg-red-100 px-3 py-2 cursor-pointer"
                      onClick={() => setShowWeaponsExpanded(!showWeaponsExpanded)}
                    >
                      <span className="text-red-700 font-bold text-2xl">{showWeaponsExpanded ? '−' : '+'}</span>
                      <span className="font-bold text-red-800">Weapons ({equipmentConfig.filter(e => e.type === 'Weapon').length})</span>
                    </div>
                    {showWeaponsExpanded && (
                      <div className="p-2 space-y-2">
                        {equipmentConfig.filter(e => e.type === 'Weapon').map((equip) => {
                          const index = equipmentConfig.findIndex(e => e.name === equip.name);
                          return (
                            <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                              <div className="flex items-center gap-2">
                                <span 
                                  className="text-amber-700 hover:text-amber-900 font-bold text-2xl cursor-pointer"
                                  onClick={() => toggleEquipmentRules(index)}
                                >{expandedEquipmentRules[index] ? '−' : '+'}</span>
                                <span 
                                  className="font-bold text-stone-800 flex-1 cursor-pointer hover:text-amber-700"
                                  onClick={() => toggleEquipmentRules(index)}
                                >{equip.name}</span>
                                {equip.attackDiagonally && <span className="text-xs text-purple-600 font-bold" title="Attack Diagonally">↗</span>}
                                {equip.rangedAttack && <span className="text-xs text-green-600 font-bold" title="Ranged Attack">🏹</span>}
                                {equipmentToDelete === index ? (
                                  <div className="flex gap-1">
                                    <button onClick={confirmDeleteEquipment} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
                                    <button onClick={cancelDeleteEquipment} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
                                  </div>
                                ) : (
                                  !DEFAULT_EQUIPMENT_NAMES.includes(equip.name) && (
                                    <button onClick={() => deleteEquipmentConfig(index)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                                  )
                                )}
                              </div>
                              {expandedEquipmentRules[index] && (
                                <div className="mt-2 pt-2 border-t border-amber-400 space-y-2">
                                  <div className="flex gap-4">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input type="checkbox" checked={equip.attackDiagonally || false} onChange={(e) => updateEquipmentField(index, 'attackDiagonally', e.target.checked)} className="w-4 h-4" />
                                      <span className="text-stone-700 text-sm font-medium">Attack Diagonally</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input type="checkbox" checked={equip.rangedAttack || false} onChange={(e) => updateEquipmentField(index, 'rangedAttack', e.target.checked)} className="w-4 h-4" />
                                      <span className="text-stone-700 text-sm font-medium">Ranged Attack</span>
                                    </label>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-stone-700">Incompatible With (Armor):</span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {equipmentConfig.filter(e => e.type === 'Armor').map(e => (
                                        <button key={e.name} onClick={() => toggleIncompatibleEquipment(index, e.name)} className={`px-2 py-0.5 rounded text-xs ${(equip.incompatibleWith || []).includes(e.name) ? 'bg-red-600 text-white' : 'bg-gray-200 text-stone-700'}`}>{e.name}</button>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-stone-700">Allowed Classes:</span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {heroes.map(h => (
                                        <button key={h.className} onClick={() => toggleEquipmentAllowedClass(index, h.className)} className={`px-2 py-0.5 rounded text-xs ${(equip.allowedClasses || []).includes(h.className) ? 'bg-amber-700 text-white' : 'bg-gray-200 text-stone-700'}`}>{h.className}</button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                        {equipmentConfig.filter(e => e.type === 'Weapon').length === 0 && (
                          <p className="text-sm text-stone-500 italic text-center py-2">No weapons configured</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* ========== ARMOR CONTAINER ========== */}
                  <div className="mb-3 border-2 border-blue-300 rounded-md">
                    <div 
                      className="flex items-center gap-2 bg-blue-100 px-3 py-2 cursor-pointer"
                      onClick={() => setShowArmorExpanded(!showArmorExpanded)}
                    >
                      <span className="text-blue-700 font-bold text-2xl">{showArmorExpanded ? '−' : '+'}</span>
                      <span className="font-bold text-blue-800">Armor ({equipmentConfig.filter(e => e.type === 'Armor').length})</span>
                    </div>
                    {showArmorExpanded && (
                      <div className="p-2 space-y-2">
                        {equipmentConfig.filter(e => e.type === 'Armor').map((equip) => {
                          const index = equipmentConfig.findIndex(e => e.name === equip.name);
                          return (
                            <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                              <div className="flex items-center gap-2">
                                <span 
                                  className="text-amber-700 hover:text-amber-900 font-bold text-2xl cursor-pointer"
                                  onClick={() => toggleEquipmentRules(index)}
                                >{expandedEquipmentRules[index] ? '−' : '+'}</span>
                                <span 
                                  className="font-bold text-stone-800 flex-1 cursor-pointer hover:text-amber-700"
                                  onClick={() => toggleEquipmentRules(index)}
                                >{equip.name}</span>
                                {equipmentToDelete === index ? (
                                  <div className="flex gap-1">
                                    <button onClick={confirmDeleteEquipment} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
                                    <button onClick={cancelDeleteEquipment} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
                                  </div>
                                ) : (
                                  !DEFAULT_EQUIPMENT_NAMES.includes(equip.name) && (
                                    <button onClick={() => deleteEquipmentConfig(index)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                                  )
                                )}
                              </div>
                              {expandedEquipmentRules[index] && (
                                <div className="mt-2 pt-2 border-t border-amber-400 space-y-2">
                                  <div>
                                    <span className="text-xs font-bold text-stone-700">Incompatible With (Weapons):</span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {equipmentConfig.filter(e => e.type === 'Weapon').map(e => (
                                        <button key={e.name} onClick={() => toggleIncompatibleEquipment(index, e.name)} className={`px-2 py-0.5 rounded text-xs ${(equip.incompatibleWith || []).includes(e.name) ? 'bg-red-600 text-white' : 'bg-gray-200 text-stone-700'}`}>{e.name}</button>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-xs font-bold text-stone-700">Allowed Classes:</span>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {heroes.map(h => (
                                        <button key={h.className} onClick={() => toggleEquipmentAllowedClass(index, h.className)} className={`px-2 py-0.5 rounded text-xs ${(equip.allowedClasses || []).includes(h.className) ? 'bg-amber-700 text-white' : 'bg-gray-200 text-stone-700'}`}>{h.className}</button>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                        {equipmentConfig.filter(e => e.type === 'Armor').length === 0 && (
                          <p className="text-sm text-stone-500 italic text-center py-2">No armor configured</p>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <button onClick={saveAllConfig} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                      <button onClick={showEquipmentDownload} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 font-medium flex items-center gap-1 text-sm"><Download className="w-4 h-4" />Export</button>
                      <button onClick={triggerEquipmentFileInput} className="bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 font-medium flex items-center gap-1 text-sm"><Upload className="w-4 h-4" />Import</button>
                      <input ref={equipmentFileInputRef} type="file" accept=".xml,.json" onChange={uploadEquipment} className="hidden" />
                    </div>
                    {showEquipmentUpdateSuccess && <span className="text-green-600 font-semibold">Update Successful</span>}
                    {equipmentImportMessage.text && <span className={`font-semibold ${equipmentImportMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{equipmentImportMessage.text}</span>}
                  </div>
                </>
              )}
            </div>

            {/* ========== DISPLAY OPTIONS ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-3 text-base">Display Options</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showLevelXP} onChange={(e) => setShowLevelXP(e.target.checked)} className="w-4 h-4 cursor-pointer" />
                  <span className="text-stone-700 font-medium">Show/Hide (Level & XP)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showMana} onChange={(e) => setShowMana(e.target.checked)} className="w-4 h-4 cursor-pointer" />
                  <span className="text-stone-700 font-medium">Show/Hide (Mana for Magic Users)</span>
                </label>
              </div>
            </div>

            {/* ========== STATUS MESSAGES ========== */}
            {characterName && characterType && isLoaded && (
              <div className="mb-4 p-4 bg-amber-100 border-2 border-amber-700 rounded-md">
                <p className="text-center text-stone-800"><span className="font-bold text-lg">{characterName}</span> the <span className="font-bold text-amber-900">{characterType}</span> has been loaded.</p>
              </div>
            )}
            {characterName && characterType && isSaved && (
              <div className="mb-4 p-4 bg-green-100 border-2 border-green-700 rounded-md">
                <p className="text-center text-stone-800"><span className="font-bold text-lg">{characterName}</span> the <span className="font-bold text-green-900">{characterType}</span> has been saved.</p>
              </div>
            )}
            {saveFailed && (
              <div className="mb-4 p-4 bg-red-100 border-2 border-red-700 rounded-md">
                <p className="text-center text-red-800 font-bold">Save failed! Please try again.</p>
              </div>
            )}

            {/* ========== LOAD MENU ========== */}
            {showLoadMenu && (
              <div className="mb-4 p-3 bg-white border-2 border-blue-600 rounded-md">
                <h3 className="font-bold text-stone-800 mb-2 text-sm">Saved Characters</h3>
                <div className="space-y-2">
                  {savedCharacters.length === 0 ? (
                    <p className="text-sm text-stone-500 italic text-center py-2">No saved characters</p>
                  ) : (
                    <>
                      {savedCharacters.map((name, i) => (
                        <div key={i} className="flex items-center justify-between bg-blue-50 border border-blue-600 rounded-md px-3 py-2">
                          <span className="text-stone-800 font-medium">
                            {name}
                            {savedCharactersData[name]?.characterType && (
                              <span className="text-stone-600 text-sm ml-2">({savedCharactersData[name].characterType}{savedCharactersData[name]?.level && ` - Lvl ${savedCharactersData[name].level}`})</span>
                            )}
                          </span>
                          <div className="flex gap-2">
                            <button onClick={() => loadCharacter(name)} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm">Load</button>
                            <button onClick={() => deleteCharacter(name)} className="text-red-600 hover:text-red-800"><X className="w-5 h-5" /></button>
                          </div>
                        </div>
                      ))}
                      {characterToDelete && (
                        <div className="mt-3 p-3 bg-red-50 border-2 border-red-600 rounded-md">
                          <p className="text-sm text-stone-800 mb-2 text-center">Delete "<span className="font-bold">{characterToDelete}</span>"?</p>
                          <div className="flex gap-2">
                            <button onClick={confirmDeleteCharacter} className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 font-medium">Confirm Delete</button>
                            <button onClick={cancelDelete} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* ========== SAVE/LOAD/NEW BUTTONS ========== */}
            <div className="flex gap-2 mb-4">
              <button onClick={saveCharacter} className="flex-1 bg-green-700 text-white px-4 py-2 rounded-md hover:bg-green-800 font-medium flex items-center justify-center gap-2"><Save className="w-4 h-4" />Save Character</button>
              <button onClick={() => setShowLoadMenu(!showLoadMenu)} className={`flex-1 ${showLoadMenu ? 'bg-gray-600 hover:bg-gray-700' : 'bg-blue-700 hover:bg-blue-800'} text-white px-4 py-2 rounded-md font-medium flex items-center justify-center gap-2`}>{showLoadMenu ? <><X className="w-4 h-4" />Close Menu</> : <><Upload className="w-4 h-4" />Load Character</>}</button>
            </div>
            <button onClick={newCharacter} className="w-full bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium flex items-center justify-center gap-2 mb-4"><Plus className="w-4 h-4" />New Character</button>

            {/* ========== NEW CHARACTER CONFIRM ========== */}
            {showNewCharacterConfirm && (
              <div className="mb-4">
                <div className="flex gap-2">
                  <button onClick={confirmNewCharacter} className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 font-bold">Press to confirm!</button>
                  <button onClick={cancelNewCharacter} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
                </div>
                <p className="text-xs text-center text-red-700 mt-1 font-semibold">(This will clear any unsaved character!)</p>
              </div>
            )}

          </div>
        )}

        {/* ============================================================================ */}
        {/* SECTION 18: RENDER - ABOUT TAB */}
        {/* ============================================================================ */}
        {activeTab === 'About' && (
          <div className="p-6 bg-white border-2 border-amber-600 rounded-md">
            <div className="space-y-4 text-stone-700">
              <p className="text-center text-2xl font-bold text-amber-900">Hero Quest - Character Tracker</p>
              <p className="text-center">was developed entirely through Claude.ai.</p>
              <p className="text-center"><span className="font-semibold">Created by:</span> Corrupt Sintax</p>
              <p className="text-center"><span className="font-semibold">Email:</span> dj.sintax@gmail.com</p>
              <p className="text-sm leading-relaxed">* I saw a void and had fun filling that void with an automated Character Sheet. Claude.ai made it possible for me to manifest this idea into a real thing, without drowning myself in drudgery. I hope others that enjoy Hero Quest will find this useful. If you have any suggestions, complaints, or comments feel free to reach out to me at the email provided above.</p>
              <hr className="border-amber-300" />
              <p className="text-xs text-center text-stone-500">Rev 3 - Optimized Modular Architecture</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
