// ============================================================================
// HEROQUEST TRACKER - CHARACTER TRACKING APPLICATION
// ============================================================================
// A comprehensive character tracking application for HeroQuest tabletop game.
// 
// Created by: Corrupt Sintax (dj.sintax@gmail.com)
// Developed with: Claude.ai
// Version: Rev 2 - Modular Architecture
// 
// FILE ORGANIZATION:
// - Section 1:  Imports & Dependencies
// - Section 2:  Constants & Game Data
// - Section 3:  Utility Functions
// - Section 4:  Main Component & State
// - Section 5:  Effects (useEffect hooks)
// - Section 6:  Storage Functions
// - Section 7:  Character Functions
// - Section 8:  Equipment Functions
// - Section 9:  Combat Functions
// - Section 10: Level Range Functions
// - Section 11: Monster Functions
// - Section 12: Hero Functions
// - Section 13: Render - Main Layout & Tabs
// - Section 14: Render - Character Tab
// - Section 15: Render - Combat Tab
// - Section 16: Render - Config Tab
// - Section 17: Render - About Tab
// ============================================================================

// ============================================================================
// SECTION 1: IMPORTS & DEPENDENCIES
// ============================================================================

import React, { useState, useEffect } from 'react';
import { User, Heart, Brain, Coins, Sword, Shield, Plus, Minus, X, Save, Upload, Download, Edit } from 'lucide-react';

// ============================================================================
// SECTION 2: CONSTANTS & GAME DATA
// ============================================================================
// All static game data including character classes, weapons, armor,
// monsters, heroes, and default configurations.
// ============================================================================

// ========== CHARACTER TYPES ==========
const CHARACTER_TYPES = ['Barbarian', 'Wizard', 'Elf', 'Dwarf'];

// ========== DEFAULT CHARACTER STATS ==========
const DEFAULT_CHARACTER_STATS = {
  'Barbarian': { body: 8, mind: 2, attack: 3, defense: 2 },
  'Dwarf': { body: 7, mind: 3, attack: 2, defense: 2 },
  'Elf': { body: 6, mind: 4, attack: 2, defense: 2 },
  'Wizard': { body: 4, mind: 6, attack: 1, defense: 2 }
};

// ========== DEFAULT STARTING WEAPONS ==========
const DEFAULT_STARTING_WEAPONS = {
  'Barbarian': 'Broadsword',
  'Wizard': 'Dagger',
  'Elf': 'Short Sword',
  'Dwarf': 'Short Sword'
};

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

// ========== CLASS RESTRICTIONS ==========
const WIZARD_RESTRICTED_WEAPONS = ['Short Sword', 'Broadsword', 'Longsword'];
const WIZARD_RESTRICTED_ARMOR = ['Helmet', 'Shield (Small)', 'Shield (Large)', 'Plate Armor'];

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
  { name: 'Goblin', hitXP: 2, killXP: 1, gold: 0, movement: 10, attack: 2, defend: 1, body: 1, mind: 1 },
  { name: 'Orc', hitXP: 2, killXP: 1, gold: 0, movement: 8, attack: 3, defend: 2, body: 1, mind: 2 },
  { name: 'Skeleton', hitXP: 2, killXP: 1, gold: 0, movement: 6, attack: 2, defend: 2, body: 1, mind: 0 },
  { name: 'Zombie', hitXP: 2, killXP: 1, gold: 0, movement: 5, attack: 2, defend: 3, body: 1, mind: 0 },
  { name: 'Abomination', hitXP: 2, killXP: 1, gold: 0, movement: 6, attack: 3, defend: 3, body: 2, mind: 3 },
  { name: 'Mummy', hitXP: 2, killXP: 1, gold: 0, movement: 4, attack: 3, defend: 4, body: 2, mind: 0 },
  { name: 'Dread Warrior', hitXP: 2, killXP: 1, gold: 0, movement: 7, attack: 4, defend: 4, body: 3, mind: 3 },
  { name: 'Gargoyle', hitXP: 2, killXP: 1, gold: 0, movement: 6, attack: 4, defend: 5, body: 3, mind: 4 }
];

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
    startingWeapon: 'Short Sword', canUseMagic: true,
    allowedWeapons: ['Dagger', 'Short Sword', 'Longsword', 'Staff', 'Crossbow'],
    allowedArmor: ['Chain Mail', 'Shield (Small)', 'Shield (Large)', 'Bracers', 'Helmet']
  },
  {
    className: 'Wizard', attack: 1, defend: 2, body: 4, mind: 6, movement: 2,
    startingWeapon: 'Dagger', canUseMagic: true,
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
  GLOBAL_HEROES: 'global-heroes'
};

// ========== UI CONSTANTS ==========
const COMBAT_LOG_MAX_ENTRIES = 10;
const COMBAT_ACTION_HISTORY_MAX = 4;
const MESSAGE_TIMEOUT_MS = 5000;
const SAVE_MESSAGE_TIMEOUT_MS = 7000;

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

// ========== XML GENERATION - MONSTERS ==========
const monstersToXML = (monsters) => {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<Monsters>\n';
  monsters.forEach(monster => {
    xml += '  <Monster>\n';
    xml += `    <n>${monster.name}</n>\n`;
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

// ========== FILE DOWNLOAD HELPER ==========
const downloadFile = (content, filename) => {
  const blob = new Blob([content], { type: 'application/xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

// ========== STAT ADJUSTMENT HELPER ==========
const adjustValue = (val, delta, min = 0, max = null) => {
  const newVal = Math.max(min, (val || 0) + delta);
  if (max !== null && newVal > max) return val;
  return newVal;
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
  const [editingHeroIndex, setEditingHeroIndex] = useState(null);
  const [newHeroForm, setNewHeroForm] = useState({
    className: '', attack: 1, defend: 1, body: 1, mind: 1, movement: 2,
    canUseMagic: false, allowedWeapons: [], allowedArmor: []
  });

  // ========== FILE INPUT REF ==========
  const fileInputRef = React.useRef(null);

  // ========== DERIVED VALUES ==========
  const canUseMana = characterType === 'Wizard' || characterType === 'Elf';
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
      setShowUpdateSuccess(true);
      setTimeout(() => setShowUpdateSuccess(false), 3000);
    } catch (e) { alert('Failed to save level ranges!'); }
  };

  // ========== LOAD GLOBAL MONSTERS ==========
  const loadGlobalMonsters = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEYS.GLOBAL_MONSTERS, false);
      if (result?.value) {
        const savedMonsters = JSON.parse(result.value);
        const savedMap = new Map();
        savedMonsters.forEach(m => savedMap.set(m.name.toLowerCase(), m));
        const merged = DEFAULT_MONSTERS.map(dm => {
          const saved = savedMap.get(dm.name.toLowerCase());
          if (saved) { savedMap.delete(dm.name.toLowerCase()); return saved; }
          return dm;
        });
        setMonsters([...merged, ...Array.from(savedMap.values())]);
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
      setShowMonstersUpdateSuccess(true);
      setTimeout(() => setShowMonstersUpdateSuccess(false), 3000);
    } catch (e) { console.error('Failed to save monsters:', e); }
  };

  // ========== LOAD GLOBAL HEROES ==========
  const loadGlobalHeroes = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEYS.GLOBAL_HEROES, false);
      if (result?.value) setHeroes(JSON.parse(result.value));
      else {
        setHeroes(DEFAULT_HEROES);
        try { await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(DEFAULT_HEROES), false); } catch (e) {}
      }
    } catch (e) { setHeroes(DEFAULT_HEROES); }
  };

  // ========== SAVE GLOBAL HEROES ==========
  const saveGlobalHeroes = async () => {
    try {
      await window.storage.set(STORAGE_KEYS.GLOBAL_HEROES, JSON.stringify(heroes), false);
      alert('Heroes configuration saved!');
    } catch (e) { alert('Failed to save heroes!'); }
  };

  // ============================================================================
  // SECTION 7: CHARACTER FUNCTIONS
  // ============================================================================

  // ========== APPLY CHARACTER STATS ==========
  const applyCharacterStats = (classType) => {
    if (classType && DEFAULT_CHARACTER_STATS[classType]) {
      const stats = DEFAULT_CHARACTER_STATS[classType];
      setMaxBodyPoints(stats.body);
      setMaxMindPoints(stats.mind);
      setAttackDice(stats.attack);
      setDefenseDice(stats.defense);
      setCurrentBodyPoints(stats.body);
      setCurrentMindPoints(stats.mind);
      setMovementDice('2');
      setIsLoaded(false);
      setIsSaved(false);
      
      if (classType === 'Wizard') { setMaxMana(wizardBaseMana); setCurrentMana(wizardBaseMana); }
      else if (classType === 'Elf') { setMaxMana(elfBaseMana); setCurrentMana(elfBaseMana); }
      else { setMaxMana(''); setCurrentMana(''); }
      
      setWeaponsList([]);
      setArmorsList([]);
      setEquipment([]);
      setGold(0);
      
      if (DEFAULT_STARTING_WEAPONS[classType]) setWeaponsList([DEFAULT_STARTING_WEAPONS[classType]]);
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
  // SECTION 8: EQUIPMENT FUNCTIONS
  // ============================================================================

  // ========== EQUIPMENT MANAGEMENT ==========
  const addEquipment = () => {
    if (newEquipment.trim()) { setEquipment(prev => [...prev, newEquipment.trim()]); setNewEquipment(''); }
  };
  const removeEquipment = (i) => setEquipment(prev => prev.filter((_, idx) => idx !== i));

  // ========== WEAPON MANAGEMENT ==========
  const addWeapon = () => {
    if (selectedWeapon) {
      if (characterType === 'Wizard' && WIZARD_RESTRICTED_WEAPONS.includes(selectedWeapon)) {
        setWeaponWarning('Wizards cannot equip Shortswords, Broadswords, or Longswords!');
        setTimeout(() => setWeaponWarning(''), 3000);
        return;
      }
      setWeaponsList(prev => [...prev, selectedWeapon]);
      setSelectedWeapon('');
    }
  };
  const removeWeapon = (i) => setWeaponsList(prev => prev.filter((_, idx) => idx !== i));

  // ========== ARMOR MANAGEMENT ==========
  const addArmor = () => {
    if (selectedArmor) {
      if (characterType === 'Wizard' && WIZARD_RESTRICTED_ARMOR.includes(selectedArmor)) {
        setArmorWarning('Wizards cannot equip Helmets, Shields, or Plate Armor!');
        setTimeout(() => setArmorWarning(''), 3000);
        return;
      }
      if (selectedArmor === "Wizard's Cloak" && characterType !== 'Wizard') {
        setArmorWarning("Only Wizards can equip the Wizard's Cloak!");
        setTimeout(() => setArmorWarning(''), 3000);
        return;
      }
      setArmorsList(prev => [...prev, selectedArmor]);
      setSelectedArmor('');
    }
  };
  const removeArmor = (i) => setArmorsList(prev => prev.filter((_, idx) => idx !== i));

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
  const downloadLevelRanges = () => downloadFile(levelRangesToXML(levelRanges), 'heroquest-level-ranges.xml');

  const uploadLevelRanges = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const result = parseLevelRangesXML(e.target.result);
      if (result.success) {
        setLevelRanges(result.data);
        try {
          await window.storage.set(STORAGE_KEYS.GLOBAL_LEVEL_RANGES, JSON.stringify(result.data), false);
          setImportMessage({ text: 'Level ranges imported and saved!', type: 'success' });
        } catch (err) { setImportMessage({ text: 'Imported but failed to save!', type: 'error' }); }
      } else { setImportMessage({ text: result.error, type: 'error' }); }
      setTimeout(() => setImportMessage({ text: '', type: '' }), 3000);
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
    setTimeout(() => setShowManaUpdateSuccess(false), 3000);
  };

  // ============================================================================
  // SECTION 11: MONSTER FUNCTIONS
  // ============================================================================

  // ========== ADD MONSTER ==========
  const addMonster = () => {
    if (newMonsterName.trim()) {
      setMonsters(prev => [...prev, { name: newMonsterName.trim(), hitXP: 0, killXP: 0, gold: 0, movement: 1, attack: 1, defend: 1, body: 1, mind: 1 }]);
      setNewMonsterName('');
      setShowAddMonsterForm(false);
    }
  };

  // ========== DELETE MONSTER ==========
  const deleteMonster = (index) => setMonsterToDelete(index);
  const confirmDeleteMonster = () => { setMonsters(prev => prev.filter((_, i) => i !== monsterToDelete)); setMonsterToDelete(null); };
  const cancelDeleteMonster = () => setMonsterToDelete(null);

  // ========== UPDATE MONSTER ==========
  const updateMonsterField = (index, field, value) => {
    setMonsters(prev => prev.map((m, i) => i === index ? { ...m, [field]: field === 'name' ? value : (parseInt(value) || 0) } : m));
  };

  // ========== TOGGLE MONSTER STATS ==========
  const toggleMonsterStats = (index) => setExpandedMonsterStats(prev => ({ ...prev, [index]: !prev[index] }));

  // ========== DOWNLOAD/UPLOAD MONSTERS ==========
  const downloadMonsters = () => downloadFile(monstersToXML(monsters), 'heroquest-monsters.xml');

  const uploadMonsters = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const result = parseMonstersXML(e.target.result);
      if (result.success) {
        setMonsters(result.data);
        try {
          await window.storage.set(STORAGE_KEYS.GLOBAL_MONSTERS, JSON.stringify(result.data), false);
          setMonstersImportMessage({ text: 'Monsters imported and saved!', type: 'success' });
        } catch (err) { setMonstersImportMessage({ text: 'Imported but failed to save!', type: 'error' }); }
      } else { setMonstersImportMessage({ text: result.error, type: 'error' }); }
      setTimeout(() => setMonstersImportMessage({ text: '', type: '' }), 3000);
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
    setNewHeroForm({ className: '', attack: 1, defend: 1, body: 1, mind: 1, movement: 2, canUseMagic: false, allowedWeapons: [], allowedArmor: [] });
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
      if (['attack', 'defend', 'body', 'mind', 'movement'].includes(field)) return { ...h, [field]: parseInt(value) || 0 };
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

  // ========== WEAPON/ARMOR TOGGLES ==========
  const toggleHeroWeapon = (index, weapon) => {
    setHeroes(prev => prev.map((h, i) => {
      if (i !== index) return h;
      const allowed = h.allowedWeapons || [];
      return { ...h, allowedWeapons: allowed.includes(weapon) ? allowed.filter(w => w !== weapon) : [...allowed, weapon] };
    }));
  };

  const toggleHeroArmor = (index, armor) => {
    setHeroes(prev => prev.map((h, i) => {
      if (i !== index) return h;
      const allowed = h.allowedArmor || [];
      return { ...h, allowedArmor: allowed.includes(armor) ? allowed.filter(a => a !== armor) : [...allowed, armor] };
    }));
  };

  // ========== UPDATE NEW HERO FORM ==========
  const updateNewHeroForm = (field, value) => setNewHeroForm(prev => ({ ...prev, [field]: value }));
  const toggleNewHeroWeapon = (weapon) => setNewHeroForm(prev => ({ ...prev, allowedWeapons: prev.allowedWeapons.includes(weapon) ? prev.allowedWeapons.filter(w => w !== weapon) : [...prev.allowedWeapons, weapon] }));
  const toggleNewHeroArmor = (armor) => setNewHeroForm(prev => ({ ...prev, allowedArmor: prev.allowedArmor.includes(armor) ? prev.allowedArmor.filter(a => a !== armor) : [...prev.allowedArmor, armor] }));


  // ============================================================================
  // SECTION 13: RENDER - MAIN LAYOUT & TAB NAVIGATION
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
          {['Character', ...(showLevelXP ? ['Combat'] : []), 'Config', 'About'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-amber-700 text-white border-t-2 border-l-2 border-r-2 border-amber-700 rounded-t-md'
                  : 'bg-amber-100 text-stone-700 hover:bg-amber-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ============================================================================ */}
        {/* SECTION 14: RENDER - CHARACTER TAB */}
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
                  {CHARACTER_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <button onClick={handleSelectClass} className="bg-amber-700 text-white px-6 py-2 rounded-md hover:bg-amber-800 font-medium">Select</button>
              </div>
              {showClassConfirm && (
                <div className="mt-2">
                  <div className="flex gap-2">
                    <button onClick={confirmClassChange} className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">Confirm</button>
                    <button onClick={cancelClassChange} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
                  </div>
                  <p className="text-xs text-center text-red-600 mt-1 font-semibold">(This action will clear all Weapons/Armor/Inventory to default!)</p>
                </div>
              )}
            </div>

            {/* ========== LEVEL & XP ========== */}
            {showLevelXP && (
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                  <h3 className="font-bold text-stone-800 mb-2 text-sm">Level</h3>
                  <input type="number" value={level} readOnly className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-gray-100 text-center font-bold cursor-not-allowed" />
                </div>
                <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-stone-800 text-sm">XP</h3>
                    <div className="flex items-center gap-2">
                      {showQuestXPInput && <input type="number" value={questXPAmount} onChange={(e) => setQuestXPAmount(parseInt(e.target.value) || 0)} min="0" className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" placeholder="XP" />}
                      <button onClick={() => showQuestXPInput ? addQuestXP() : setShowQuestXPInput(true)} className="bg-amber-600 text-white px-2 py-1 rounded-md hover:bg-amber-700 text-xs font-medium">{showQuestXPInput ? 'OK' : 'Quest Completed'}</button>
                    </div>
                  </div>
                  <input type="number" value={xp} onChange={(e) => setXp(parseInt(e.target.value) || 0)} min="0" className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center font-bold" />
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
                      <div className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-lg font-bold">
                        {parseInt(maxBodyPoints) || 0}{currentBonuses.body > 0 && <span className="text-green-600"> (+{currentBonuses.body})</span>}
                      </div>
                      <button onClick={() => setMaxBodyPoints((parseInt(maxBodyPoints) || 0) + 1)} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1"><Brain className="inline w-3 h-3 mr-1 text-blue-600" />Mind Points</label>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setMaxMindPoints(Math.max(0, (parseInt(maxMindPoints) || 0) - 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                      <div className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-lg font-bold">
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
                      <div className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-lg font-bold">
                        {attackDice}{currentBonuses.attack > 0 && <span className="text-green-600"> (+{currentBonuses.attack})</span>}
                      </div>
                      <button onClick={() => setAttackDice(attackDice + 1)} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Plus className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1"><Shield className="inline w-3 h-3 mr-1 text-blue-700" />Defense Dice</label>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setDefenseDice(Math.max(0, defenseDice - 1))} className="bg-stone-600 text-white p-1 rounded-md hover:bg-stone-700"><Minus className="w-3 h-3" /></button>
                      <div className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-lg font-bold">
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
                    <input type="number" value={addGoldAmount} onChange={(e) => setAddGoldAmount(parseInt(e.target.value) || 0)} className="w-16 px-1 py-0.5 border-2 border-amber-600 rounded-md bg-white text-center text-xs" placeholder="0" />
                    <button onClick={addGold} className="bg-amber-600 text-white px-2 py-0.5 rounded-md hover:bg-amber-700 text-xs font-medium">Add</button>
                  </div>
                </div>
                <input type="number" value={gold} onChange={(e) => setGold(parseInt(e.target.value) || 0)} min="0" className="w-full px-3 py-2 border-2 border-amber-600 rounded-md bg-white text-center text-xl font-bold text-amber-900 mb-2" />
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
                    <div className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-lg font-bold">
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
                <button onClick={() => setCurrentBodyPoints(Math.max(0, (currentBodyPoints || 0) - 1))} className="bg-red-600 text-white p-2 rounded-md hover:bg-red-700"><Minus className="w-4 h-4" /></button>
                <div className="flex-1 h-10 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                  <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${maxBodyPoints ? ((currentBodyPoints || 0) / ((parseInt(maxBodyPoints) || 0) + currentBonuses.body)) * 100 : 0}%` }}></div>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">{currentBodyPoints || 0} / {(parseInt(maxBodyPoints) || 0) + currentBonuses.body}</div>
                </div>
                <button onClick={() => setCurrentBodyPoints(Math.min((parseInt(maxBodyPoints) || 0) + currentBonuses.body, (currentBodyPoints || 0) + 1))} className="bg-green-600 text-white p-2 rounded-md hover:bg-green-700"><Plus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* ========== MIND POINTS BAR ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-stone-800 text-sm"><Brain className="inline w-4 h-4 mr-1 text-blue-600" />Mind Points</h3>
                <button onClick={resetMindPoints} className="bg-amber-700 text-white px-2 py-0.5 rounded-md hover:bg-amber-800 text-xs font-medium">Reset to Max</button>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setCurrentMindPoints(Math.max(0, (currentMindPoints || 0) - 1))} className="bg-red-600 text-white p-2 rounded-md hover:bg-red-700"><Minus className="w-4 h-4" /></button>
                <div className="flex-1 h-10 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                  <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${maxMindPoints ? ((currentMindPoints || 0) / ((parseInt(maxMindPoints) || 0) + currentBonuses.mind)) * 100 : 0}%` }}></div>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">{currentMindPoints || 0} / {(parseInt(maxMindPoints) || 0) + currentBonuses.mind}</div>
                </div>
                <button onClick={() => setCurrentMindPoints(Math.min((parseInt(maxMindPoints) || 0) + currentBonuses.mind, (currentMindPoints || 0) + 1))} className="bg-green-600 text-white p-2 rounded-md hover:bg-green-700"><Plus className="w-4 h-4" /></button>
              </div>
            </div>

            {/* ========== MANA BAR ========== */}
            {canUseMana && showMana && (
              <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-stone-800 text-sm"><Brain className="inline w-4 h-4 mr-1 text-blue-600" />Mana</h3>
                  <button onClick={handleResetMana} className="bg-amber-700 text-white px-2 py-0.5 rounded-md hover:bg-amber-800 text-xs font-medium">Reset to Max</button>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <button onClick={() => setCurrentMana(Math.max(0, (currentMana || 0) - 1))} className="bg-red-600 text-white p-2 rounded-md hover:bg-red-700"><Minus className="w-4 h-4" /></button>
                  <div className="flex-1 h-10 bg-gray-500 border-2 border-amber-600 rounded-md overflow-hidden relative">
                    <div className="h-full bg-blue-900 transition-all duration-300" style={{ width: `${maxMana ? ((currentMana || 0) / ((parseInt(maxMana) || 0) + currentBonuses.mana)) * 100 : 0}%` }}></div>
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-lg">{currentMana || 0} / {(parseInt(maxMana) || 0) + currentBonuses.mana}</div>
                  </div>
                  <button onClick={() => setCurrentMana(Math.min((parseInt(maxMana) || 0) + currentBonuses.mana, (currentMana || 0) + 1))} className="bg-green-600 text-white p-2 rounded-md hover:bg-green-700"><Plus className="w-4 h-4" /></button>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" value={useManaAmount} onChange={(e) => setUseManaAmount(parseInt(e.target.value) || 0)} min="0" className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" />
                  <button onClick={handleUseMana} className="bg-purple-600 text-white px-4 py-1 rounded-md hover:bg-purple-700 font-medium">Use Mana</button>
                </div>
              </div>
            )}

            {/* ========== WEAPONS ========== */}
            <div className="mb-4 p-3 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-2 text-sm"><Sword className="inline w-4 h-4 mr-1 text-red-700" />Weapons</h3>
              <div className="flex gap-2 mb-3">
                <select value={selectedWeapon} onChange={(e) => setSelectedWeapon(e.target.value)} className="flex-1 px-3 py-2 border-2 border-amber-600 rounded-md bg-white">
                  <option value="">Select weapon...</option>
                  {WEAPONS.map(w => <option key={w} value={w}>{w}</option>)}
                </select>
                <button onClick={addWeapon} className="bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium">Add</button>
              </div>
              {weaponWarning && <p className="text-red-600 text-sm font-semibold mb-2 text-center">{weaponWarning}</p>}
              <div className="space-y-2">
                {weaponsList.length === 0 ? <p className="text-sm text-stone-500 italic text-center py-2">No weapons yet</p> : weaponsList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                    <span className="text-stone-800">{item}</span>
                    <button onClick={() => removeWeapon(i)} className="text-red-600 hover:text-red-800"><X className="w-4 h-4" /></button>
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
                  {ARMORS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
                <button onClick={addArmor} className="bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium">Add</button>
              </div>
              {armorWarning && <p className="text-red-600 text-sm font-semibold mb-2 text-center">{armorWarning}</p>}
              <div className="space-y-2">
                {armorsList.length === 0 ? <p className="text-sm text-stone-500 italic text-center py-2">No armor yet</p> : armorsList.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                    <span className="text-stone-800">{item}</span>
                    <button onClick={() => removeArmor(i)} className="text-red-600 hover:text-red-800"><X className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>

            {/* ========== EQUIPMENT ========== */}
            <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-2 text-sm">Equipment</h3>
              <div className="flex gap-2 mb-3">
                <input type="text" value={newEquipment} onChange={(e) => setNewEquipment(e.target.value)} placeholder="Add equipment..." className="flex-1 px-3 py-2 border-2 border-amber-600 rounded-md bg-white" />
                <button onClick={addEquipment} className="bg-amber-700 text-white px-4 py-2 rounded-md hover:bg-amber-800 font-medium">Add</button>
              </div>
              <div className="space-y-2">
                {equipment.length === 0 ? <p className="text-sm text-stone-500 italic text-center py-2">No equipment yet</p> : equipment.map((item, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                    <span className="text-stone-800">{item}</span>
                    <button onClick={() => removeEquipment(i)} className="text-red-600 hover:text-red-800"><X className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* ============================================================================ */}
        {/* SECTION 15: RENDER - COMBAT TAB */}
        {/* ============================================================================ */}
        {activeTab === 'Combat' && showLevelXP && (
          <div>
            {/* ========== LEVEL & XP ========== */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                <h3 className="font-bold text-stone-800 mb-2 text-sm">Level</h3>
                <input type="number" value={level} readOnly className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-gray-100 text-center font-bold cursor-not-allowed" />
              </div>
              <div className="p-3 bg-white border-2 border-amber-600 rounded-md">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-stone-800 text-sm">XP</h3>
                  <div className="flex items-center gap-2">
                    {showQuestXPInput && <input type="number" value={questXPAmount} onChange={(e) => setQuestXPAmount(parseInt(e.target.value) || 0)} min="0" className="w-20 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" />}
                    <button onClick={() => showQuestXPInput ? addQuestXP() : setShowQuestXPInput(true)} className="bg-amber-600 text-white px-2 py-1 rounded-md hover:bg-amber-700 text-xs font-medium">{showQuestXPInput ? 'OK' : 'Quest Completed'}</button>
                  </div>
                </div>
                <input type="number" value={xp} onChange={(e) => setXp(parseInt(e.target.value) || 0)} min="0" className="w-full px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center font-bold" />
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
                <h3 className="font-bold text-stone-800 text-sm">Combat</h3>
                <div className="flex items-center gap-2">
                  {combatMessage && <span className="font-bold text-green-600 text-sm">{combatMessage}</span>}
                  <button onClick={undoLastCombat} disabled={combatActionHistory.length === 0} className="bg-red-600 text-white px-2 py-1 rounded-md hover:bg-red-700 text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed">Undo</button>
                </div>
              </div>
              <div className="space-y-2">
                {monsters.length === 0 ? (
                  <p className="text-sm text-stone-500 italic text-center py-2">No monsters configured. Add monsters in Config tab.</p>
                ) : (
                  monsters.map((monster, index) => (
                    <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                      <div className="flex items-center gap-2">
                        <button onClick={() => toggleMonsterStats(index)} className="text-amber-700 hover:text-amber-900 font-bold text-lg">{expandedMonsterStats[index] ? '−' : '+'}</button>
                        <span className="font-medium text-stone-700 flex-1">{monster.name} = {monster.hitXP} / {monster.killXP} / {monster.gold || 0}g</span>
                        <span className="text-stone-600 text-sm font-medium">Slain: {monsterKillCounts[monster.name] || 0}</span>
                        <button onClick={() => handleMonsterHit(monster)} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-sm font-medium">Hit</button>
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
              <h3 className="font-bold text-stone-800 mb-3 text-sm">Combat Log</h3>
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
        {/* SECTION 16: RENDER - CONFIG TAB */}
        {/* ============================================================================ */}
        {activeTab === 'Config' && (
          <div>
            {/* ========== LEVEL RANGES SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-stone-800 text-sm">Level Ranges</h3>
                <button onClick={() => setShowLevelRanges(!showLevelRanges)} className="bg-amber-600 text-white px-3 py-1 rounded-md hover:bg-amber-700 text-xs font-medium">{showLevelRanges ? 'Hide' : 'Show'}</button>
              </div>
              {showLevelRanges && (
                <>
                  <div className="flex justify-end gap-1 mb-3">
                    <button onClick={addLevel} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-xs font-medium">Add Level</button>
                    <button onClick={removeLevel} className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 text-xs font-medium">Remove Level</button>
                  </div>
                  {showRemoveLevelConfirm && (
                    <div className="mb-3 p-3 bg-red-50 border-2 border-red-600 rounded-md">
                      <p className="text-sm text-stone-800 mb-2 text-center">Remove Level {levelRanges.length}?</p>
                      <div className="flex gap-2">
                        <button onClick={confirmRemoveLevel} className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 font-medium">Confirm</button>
                        <button onClick={() => setShowRemoveLevelConfirm(false)} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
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
                            <button onClick={() => toggleBonusForm(range.level)} className="ml-2 bg-blue-600 text-white px-2 py-1 rounded-md hover:bg-blue-700 text-xs font-medium">{editingBonus !== null && expandedBonusLevel === range.level ? 'Edit Bonus' : 'Add Level Bonus'}</button>
                          )}
                        </div>
                        {/* Bonus Form */}
                        {expandedBonusLevel === range.level && (
                          <div className="mt-2 p-3 bg-purple-50 border-2 border-purple-600 rounded-md">
                            <div className="space-y-2">
                              <div>
                                <label className="block text-xs font-bold text-stone-700 mb-1">Character Class</label>
                                <select value={bonusForm.characterClass} onChange={(e) => updateBonusForm('characterClass', e.target.value)} className="w-full px-2 py-1 border-2 border-purple-600 rounded-md bg-white text-sm">
                                  <option>All Classes</option>
                                  {CHARACTER_TYPES.map(t => <option key={t}>{t}</option>)}
                                </select>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {['body', 'mind', 'attack', 'defense', 'movement'].map(stat => (
                                  <div key={stat}>
                                    <label className="block text-xs font-bold text-stone-700 mb-1">{stat.charAt(0).toUpperCase() + stat.slice(1)}</label>
                                    <input type="number" value={bonusForm[stat]} onChange={(e) => updateBonusForm(stat, e.target.value)} className="w-full px-2 py-1 border-2 border-purple-600 rounded-md bg-white text-center" />
                                  </div>
                                ))}
                                {(bonusForm.characterClass === 'Elf' || bonusForm.characterClass === 'Wizard' || bonusForm.characterClass === 'All Classes') && (
                                  <div>
                                    <label className="block text-xs font-bold text-stone-700 mb-1">Mana</label>
                                    <input type="number" value={bonusForm.mana} onChange={(e) => updateBonusForm('mana', e.target.value)} className="w-full px-2 py-1 border-2 border-purple-600 rounded-md bg-white text-center" />
                                  </div>
                                )}
                              </div>
                              <div className="flex gap-2">
                                <button onClick={() => saveLevelBonus(range.level)} className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-medium">{editingBonus !== null ? 'Update' : 'Save'}</button>
                                <button onClick={() => { setExpandedBonusLevel(null); setEditingBonus(null); }} className="flex-1 bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
                              </div>
                            </div>
                          </div>
                        )}
                        {/* Display saved bonuses */}
                        {range.bonuses && range.bonuses.length > 0 && (
                          <div className="mt-2 ml-10 space-y-1">
                            {range.bonuses.map((bonus, bonusIdx) => (
                              <div key={bonusIdx} className="flex items-center justify-between bg-purple-100 border border-purple-600 rounded-md px-2 py-1 text-xs">
                                <span className="font-semibold text-purple-900">
                                  {bonus.characterClass}: 
                                  {bonus.body != 0 && ` Body+${bonus.body}`}
                                  {bonus.mind != 0 && ` Mind+${bonus.mind}`}
                                  {bonus.attack != 0 && ` Atk+${bonus.attack}`}
                                  {bonus.defense != 0 && ` Def+${bonus.defense}`}
                                  {bonus.movement != 0 && ` Move+${bonus.movement}`}
                                  {bonus.mana != 0 && ` Mana+${bonus.mana}`}
                                </span>
                                <div className="flex gap-1">
                                  <button onClick={() => editLevelBonus(range.level, bonusIdx, bonus)} className="text-blue-600 hover:text-blue-800"><Edit className="w-3 h-3" /></button>
                                  {bonusToDelete?.level === range.level && bonusToDelete?.idx === bonusIdx ? (
                                    <>
                                      <button onClick={() => deleteLevelBonus(range.level, bonusIdx)} className="text-red-600 font-bold text-xs">Yes</button>
                                      <button onClick={() => setBonusToDelete(null)} className="text-gray-600 font-bold text-xs">No</button>
                                    </>
                                  ) : (
                                    <button onClick={() => setBonusToDelete({ level: range.level, idx: bonusIdx })} className="text-red-600 hover:text-red-800"><X className="w-3 h-3" /></button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <button onClick={saveGlobalLevelRanges} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                      <button onClick={downloadLevelRanges} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium flex items-center gap-2"><Download className="w-4 h-4" />Download</button>
                      <button onClick={triggerFileInput} className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 font-medium flex items-center gap-2"><Upload className="w-4 h-4" />Import</button>
                      <input ref={fileInputRef} type="file" accept=".xml" onChange={uploadLevelRanges} className="hidden" />
                    </div>
                    {showUpdateSuccess && <span className="text-green-600 font-semibold">Update Successful</span>}
                    {importMessage.text && <span className={`font-semibold ${importMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{importMessage.text}</span>}
                  </div>
                </>
              )}
            </div>


            {/* ========== MONSTERS SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-stone-800 text-sm">XP (Monsters)</h3>
                <button onClick={() => setShowMonsters(!showMonsters)} className="bg-amber-600 text-white px-3 py-1 rounded-md hover:bg-amber-700 text-xs font-medium">{showMonsters ? 'Hide' : 'Show'}</button>
              </div>
              {showMonsters && (
                <>
                  <div className="flex justify-end mb-3">
                    <button onClick={() => setShowAddMonsterForm(!showAddMonsterForm)} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-xs font-medium">Add Monster</button>
                  </div>
                  {showAddMonsterForm && (
                    <div className="mb-3 p-3 bg-blue-50 border-2 border-blue-600 rounded-md">
                      <div className="flex gap-2">
                        <input type="text" value={newMonsterName} onChange={(e) => setNewMonsterName(e.target.value)} placeholder="Monster name..." className="flex-1 px-3 py-1 border-2 border-blue-600 rounded-md bg-white" />
                        <button onClick={addMonster} className="bg-green-600 text-white px-4 py-1 rounded-md hover:bg-green-700 font-medium">Add</button>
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
                            <button onClick={() => toggleMonsterStats(index)} className="text-amber-700 hover:text-amber-900 font-bold text-lg flex-shrink-0">{expandedMonsterStats[index] ? '−' : '+'}</button>
                            <input type="text" value={monster.name} onChange={(e) => updateMonsterField(index, 'name', e.target.value)} className="flex-1 min-w-24 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-sm font-medium" />
                            <div className="flex items-center gap-1">
                              <input type="number" value={monster.hitXP} onChange={(e) => updateMonsterField(index, 'hitXP', e.target.value)} className="w-12 px-1 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" min="0" title="Hit XP" />
                              <span className="text-stone-600">/</span>
                              <input type="number" value={monster.killXP} onChange={(e) => updateMonsterField(index, 'killXP', e.target.value)} className="w-12 px-1 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" min="0" title="Kill XP" />
                              <span className="text-stone-600">/</span>
                              <input type="number" value={monster.gold || 0} onChange={(e) => updateMonsterField(index, 'gold', e.target.value)} className="w-12 px-1 py-1 border-2 border-amber-600 rounded-md bg-white text-center text-xs" min="0" title="Gold" />
                              <span className="text-stone-600 text-xs">g</span>
                            </div>
                            {monsterToDelete === index ? (
                              <div className="flex gap-1">
                                <button onClick={confirmDeleteMonster} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
                                <button onClick={cancelDeleteMonster} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
                              </div>
                            ) : (
                              <button onClick={() => deleteMonster(index)} className="text-red-600 hover:text-red-800 flex-shrink-0"><X className="w-4 h-4" /></button>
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
                    <div className="flex items-center gap-3 mb-2">
                      <button onClick={saveGlobalMonsters} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                      <button onClick={downloadMonsters} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium flex items-center gap-2"><Download className="w-4 h-4" />Download</button>
                      <button onClick={triggerMonsterFileInput} className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 font-medium flex items-center gap-2"><Upload className="w-4 h-4" />Import</button>
                      <input id="monster-file-input" type="file" accept=".xml" onChange={uploadMonsters} className="hidden" />
                    </div>
                    {showMonstersUpdateSuccess && <span className="text-green-600 font-semibold">Monsters updated successfully!</span>}
                    {monstersImportMessage.text && <span className={`font-semibold ${monstersImportMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{monstersImportMessage.text}</span>}
                  </div>
                </>
              )}
            </div>

            {/* ========== HEROES SECTION ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-stone-800 text-sm">Heroes</h3>
                <button onClick={() => setShowHeroes(!showHeroes)} className="bg-amber-600 text-white px-3 py-1 rounded-md hover:bg-amber-700 text-xs font-medium">{showHeroes ? 'Hide' : 'Show'}</button>
              </div>
              {showHeroes && (
                <>
                  <div className="flex justify-end mb-3">
                    <button onClick={() => setShowAddHeroForm(!showAddHeroForm)} className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 text-xs font-medium">Add Hero Class</button>
                  </div>
                  {showAddHeroForm && (
                    <div className="mb-3 p-3 bg-blue-50 border-2 border-blue-600 rounded-md">
                      <div className="space-y-2">
                        <input type="text" value={newHeroForm.className} onChange={(e) => updateNewHeroForm('className', e.target.value)} placeholder="Class name..." className="w-full px-3 py-1 border-2 border-blue-600 rounded-md bg-white" />
                        <div className="grid grid-cols-5 gap-2">
                          {['attack', 'defend', 'body', 'mind', 'movement'].map(stat => (
                            <div key={stat}>
                              <label className="block text-xs font-bold text-stone-700">{stat.charAt(0).toUpperCase() + stat.slice(1)}</label>
                              <input type="number" value={newHeroForm[stat]} onChange={(e) => updateNewHeroForm(stat, parseInt(e.target.value) || 0)} className="w-full px-1 py-0.5 border border-blue-600 rounded bg-white text-center text-xs" min="0" />
                            </div>
                          ))}
                        </div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={newHeroForm.canUseMagic} onChange={(e) => updateNewHeroForm('canUseMagic', e.target.checked)} className="w-4 h-4" />
                          <span className="text-stone-700 text-sm font-medium">Can Use Magic</span>
                        </label>
                        <div className="flex gap-2">
                          <button onClick={addHero} className="flex-1 bg-green-600 text-white px-4 py-1 rounded-md hover:bg-green-700 font-medium">Add</button>
                          <button onClick={() => setShowAddHeroForm(false)} className="flex-1 bg-gray-600 text-white px-4 py-1 rounded-md hover:bg-gray-700 font-medium">Cancel</button>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 mb-3">
                    {heroes.map((hero, index) => (
                      <div key={index} className="bg-amber-50 border border-amber-600 rounded-md px-3 py-2">
                        <div className="flex items-center gap-2">
                          <button onClick={() => toggleHeroRules(index)} className="text-amber-700 hover:text-amber-900 font-bold text-lg">{expandedHeroRules[index] ? '−' : '+'}</button>
                          <span className="font-bold text-stone-800 flex-1">{hero.className}</span>
                          <span className="text-xs text-stone-600">A:{hero.attack} D:{hero.defend} B:{hero.body} M:{hero.mind} Mv:{hero.movement}</span>
                          {hero.canUseMagic && <span className="text-blue-600 text-xs font-bold">✨</span>}
                          {heroToDelete === index ? (
                            <div className="flex gap-1">
                              <button onClick={confirmDeleteHero} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Yes</button>
                              <button onClick={cancelDeleteHero} className="bg-gray-600 text-white px-2 py-1 rounded-md text-xs">No</button>
                            </div>
                          ) : (
                            !DEFAULT_HERO_CLASSES.includes(hero.className) && (
                              <button onClick={() => deleteHero(index)} className="text-red-600 hover:text-red-800"><X className="w-4 h-4" /></button>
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
                            <div className="flex items-center gap-2">
                              <label className="text-stone-700 font-semibold text-sm">Starting Weapon:</label>
                              <select
                                value={hero.startingWeapon || ''}
                                onChange={(e) => updateHeroStartingWeapon(index, e.target.value)}
                                className="flex-1 px-2 py-1 border-2 border-amber-600 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white text-sm"
                              >
                                <option value="">Select weapon...</option>
                                {WEAPONS.map(w => <option key={w} value={w}>{w}</option>)}
                              </select>
                            </div>
                            <div>
                              <span className="text-xs font-bold text-stone-700">Allowed Weapons:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {WEAPONS.map(w => (
                                  <button key={w} onClick={() => toggleHeroWeapon(index, w)} className={`px-2 py-0.5 rounded text-xs ${(hero.allowedWeapons || []).includes(w) ? 'bg-green-600 text-white' : 'bg-gray-200 text-stone-700'}`}>{w}</button>
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="text-xs font-bold text-stone-700">Allowed Armor:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {ARMORS.filter(a => a !== 'None').map(a => (
                                  <button key={a} onClick={() => toggleHeroArmor(index, a)} className={`px-2 py-0.5 rounded text-xs ${(hero.allowedArmor || []).includes(a) ? 'bg-green-600 text-white' : 'bg-gray-200 text-stone-700'}`}>{a}</button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <button onClick={saveGlobalHeroes} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
                </>
              )}
            </div>

            {/* ========== MANA BASE STATS ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-3 text-sm">Mana Base Stats</h3>
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2">
                  <input type="number" value={wizardBaseMana} onChange={(e) => setWizardBaseMana(parseInt(e.target.value) || 0)} className="w-16 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" min="0" />
                  <span className="text-stone-700 font-medium">for Wizard</span>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" value={elfBaseMana} onChange={(e) => setElfBaseMana(parseInt(e.target.value) || 0)} className="w-16 px-2 py-1 border-2 border-amber-600 rounded-md bg-white text-center" min="0" />
                  <span className="text-stone-700 font-medium">for Elf</span>
                </div>
              </div>
              <button onClick={updateManaBaseStats} className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium">Update</button>
              {showManaUpdateSuccess && <p className="text-green-600 font-semibold mt-2">Mana base stats updated successfully!</p>}
            </div>
            {/* ========== DISPLAY OPTIONS ========== */}
            <div className="mb-6 p-4 bg-white border-2 border-amber-600 rounded-md">
              <h3 className="font-bold text-stone-800 mb-3 text-sm">Display Options</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showLevelXP} onChange={(e) => setShowLevelXP(e.target.checked)} className="w-4 h-4 cursor-pointer" />
                  <span className="text-stone-700 font-medium">Show/Hide (Level & XP)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={showMana} onChange={(e) => setShowMana(e.target.checked)} className="w-4 h-4 cursor-pointer" />
                  <span className="text-stone-700 font-medium">Show/Hide (Mana for Elf/Wizard)</span>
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

            {/* ========== SAVE/LOAD/NEW BUTTONS ========== */}
            <div className="flex gap-2 mb-4">
              <button onClick={saveCharacter} className="flex-1 bg-green-700 text-white px-4 py-2 rounded-md hover:bg-green-800 font-medium flex items-center justify-center gap-2"><Save className="w-4 h-4" />Save Character</button>
              <button onClick={() => setShowLoadMenu(!showLoadMenu)} className="flex-1 bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800 font-medium flex items-center justify-center gap-2"><Upload className="w-4 h-4" />Load Character</button>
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
                            <button onClick={() => deleteCharacter(name)} className="text-red-600 hover:text-red-800"><X className="w-4 h-4" /></button>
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

          </div>
        )}

        {/* ============================================================================ */}
        {/* SECTION 17: RENDER - ABOUT TAB */}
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
              <p className="text-xs text-center text-stone-500">Rev 2 - Modular Architecture</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
