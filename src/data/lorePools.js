export const RACES = [
  // Humanoid Brood
  { name: 'Human', group: 'Humanoid Brood', rule: 'Adapts rapidly to ruined urban environments and unfamiliar magic.' },
  { name: 'Rabbit Beastkin', group: 'Humanoid Brood', rule: 'Sharp danger sense; reacts instinctively to ambushes and traps.' },
  { name: 'Dwarf', group: 'Humanoid Brood', rule: 'Natural affinity for machines, tools, and salvaging modern hardware.' },
  { name: 'Fox Beastkin', group: 'Humanoid Brood', rule: 'Unnaturally persuasive and charming during first encounters.' },
  { name: 'Halfling', group: 'Humanoid Brood', rule: 'Quietly lucky; small odds consistently tilt in their favor.' },
  { name: 'Valkyrie', group: 'Humanoid Brood', rule: 'Fierce combat prowess when fighting for a righteous cause.' },
  { name: 'High Elf', group: 'Humanoid Brood', rule: 'Senses electromagnetic waves from modern devices as mana; skilled with machines.' },
  { name: 'Half Angel', group: 'Humanoid Brood', rule: 'Excels at aiding, shielding, and stabilizing others in crisis.' },
  { name: 'Dark Elf', group: 'Humanoid Brood', rule: 'Highly lethal and perceptive at night; sluggish and weakened in bright daylight.' },
  { name: 'Bear Beastkin', group: 'Humanoid Brood', rule: 'Massive stamina and physical endurance under punishing conditions.' },
  { name: 'Wolf Beastkin', group: 'Humanoid Brood', rule: 'Pinpoint scent tracking and urban hunting instincts.' },
  { name: 'Cat Beastkin', group: 'Humanoid Brood', rule: 'Acrobatic balance, silent footing, and fast evasion.' },

  // Otherkin
  { name: 'Dragonewt', group: 'Otherkin', rule: 'Projects draconic presence that dominates intimidation and tense negotiations.' },
  { name: 'Ogre', group: 'Otherkin', rule: 'Overwhelming brute physical strength.' },
  { name: 'Orc', group: 'Otherkin', rule: 'Raw battle instinct that sharpens mid-fight.' },
  { name: 'Harpy', group: 'Otherkin', rule: 'Capable of short bursts of flight across rooftops and chasms.' },
  { name: 'Kobold', group: 'Otherkin', rule: 'Instinctively sniffs out hidden loot, caches, and valuable salvage.' },
  { name: 'Drakekin', group: 'Otherkin', rule: 'Completely ignores extreme heat and freezing cold.' },
  { name: 'Lizardman', group: 'Otherkin', rule: 'Recovers from physical wounds in half the normal time.' },
  { name: 'Centaur', group: 'Otherkin', rule: 'Blistering sprint speed for pursuits and open-street escapes.' },
  { name: 'Wyvernkin', group: 'Otherkin', rule: 'Effortless high-altitude leaps and vertical traversal.' },
  { name: 'Minotaur', group: 'Otherkin', rule: 'Never gets lost; automatic pathfinding through subways and ruins.' },
  { name: 'Slime', group: 'Otherkin', rule: 'Shapeshifts body mass for stealth, squeezing through gaps, and disguises.' },
  { name: 'Goblin', group: 'Otherkin', rule: 'Thrives on scraps, urban scavenging, and dirty survival tactics.' },
  { name: 'Imp', group: 'Otherkin', rule: 'Master of lies, misdirection, and sleight of hand.' },
  { name: 'Troll', group: 'Otherkin', rule: 'Automatically regenerates severe injuries over time.' },
  { name: 'Fae', group: 'Otherkin', rule: 'Elusive nature; can occasionally blink-teleport out of lethal danger.' },

  // Special Brood
  { name: 'Vampire', group: 'Special Brood', rule: 'Dominates in darkness and night hunts; severely weakened by sunlight.' },
  { name: 'Automaton', group: 'Special Brood', rule: 'Mechanical precision for delicate engineering, locks, and surgery.' },
  { name: 'Succubus', group: 'Special Brood', rule: 'Can infiltrate and manipulate the dreams of sleeping targets.' },
  { name: 'Wind Spirit', group: 'Special Brood', rule: 'Weightless agility and extreme movement speed.' },
  { name: 'Fairy', group: 'Special Brood', rule: 'Low chance to manifest small, inexplicable wish-magic miracles.' },
  { name: 'Seraphim', group: 'Special Brood', rule: 'Radiates overwhelming divine pressure against evil or corrupted beings.' },
  { name: 'Nephilim', group: 'Special Brood', rule: 'Unpredictable divine lightning occasionally strikes evil foes nearby.' },
  { name: 'Homunculus', group: 'Special Brood', rule: 'Learns and adapts to new skills faster than natural races.' },
  { name: 'Fire Spirit', group: 'Special Brood', rule: 'Power spikes dramatically when driven by intense emotion.' },
  { name: 'Cherubim', group: 'Special Brood', rule: 'Deep innate comprehension of lore, runes, and complex systems.' },
  { name: 'Mermaid', group: 'Special Brood', rule: 'Breathes underwater and moves effortlessly through flooded tunnels.' },
  { name: 'Water Spirit', group: 'Special Brood', rule: 'Fluid diplomacy; excels at de-escalation and compromise.' },
  { name: 'Light Spirit', group: 'Special Brood', rule: 'Strong natural resistance to curses, toxins, and corruption.' },
  { name: 'Living Armor', group: 'Special Brood', rule: 'Hollow plated body naturally blunts physical blows and gunfire.' },
  { name: 'Earth Spirit', group: 'Special Brood', rule: 'Unbreakable willpower against mental attacks and terror.' },
  { name: 'Dullahan', group: 'Special Brood', rule: 'Undead resilience; occasionally ignores what should be fatal damage.' },
  { name: 'Golem', group: 'Special Brood', rule: 'Feels no pain and cannot be shaken by fear.' },
  { name: 'Demon', group: 'Special Brood', rule: 'Enforces binding magical contracts and oaths.' },

  // Hidden Brood
  { name: 'Riftborn Anomaly', group: 'Hidden Brood', rule: 'Born from the Great Crack; warps local dimensional energy unpredictably.' },
  { name: 'Astral Remnant', group: 'Hidden Brood', rule: 'Can sense Constellation gazes directly and occasionally hear their whispers.' }
];

export const CLASSES = [
  // Weapon Mastery
  { name: 'Assassin', group: 'Weapon Mastery', desc: 'Stealth killer who approaches unseen and strikes vital points.' },
  { name: 'Inquisitor', group: 'Weapon Mastery', desc: 'Binds enemies with chains and whips to break their will.' },
  { name: 'Spy', group: 'Weapon Mastery', desc: 'Covert demolition specialist using hidden explosives and devices.' },
  { name: 'Shield Bearer', group: 'Weapon Mastery', desc: 'Front-line vanguard who draws aggro and holds chokepoints.' },
  { name: 'Bounty Hunter', group: 'Weapon Mastery', desc: 'Tracks and eliminates targets with mana-infused gear and firearms.' },

  // Dark
  { name: 'Contractor', group: 'Dark', desc: 'Borrows power from forbidden entities by paying steep prices.' },
  { name: 'Necromancer', group: 'Dark', desc: 'Raises corpses and bound souls to overwhelm threats.' },
  { name: 'Dark Mage', group: 'Dark', desc: 'Summons darkness through corrupted runes and magic circles.' },
  { name: 'Blood Mage', group: 'Dark', desc: 'Casts forbidden magic fueled by their own and enemies\' blood.' },

  // Divine
  { name: 'Bard', group: 'Divine', desc: 'Uplifts allies and shatters enemy morale with divine hymns.' },
  { name: 'Prophet', group: 'Divine', desc: 'Hears divine foresight at the physical cost of burning flesh.' },
  { name: 'Bishop', group: 'Divine', desc: 'Heals wounds and grants protective light through prayer.' },
  { name: 'Exorcist', group: 'Divine', desc: 'Purges evil spirits with scripture and consecrated water.' },
  { name: 'Monk', group: 'Divine', desc: 'Unyielding fighter who channels pain into endurance.' },
  { name: 'Paladin', group: 'Divine', desc: 'Wields a warhammer of prayer to crush corrupted foes.' },

  // Martial Arts
  { name: 'Brawler', group: 'Martial Arts', desc: 'Close-range fighter unleashing shockwave strikes with fists and feet.' },
  { name: 'Grappler', group: 'Martial Arts', desc: 'Precision combatant who breaks joints and chokes out targets.' },
  { name: 'Fist Master', group: 'Martial Arts', desc: 'Instinctive strategist mimicking the movements of wild beasts.' },
  { name: 'Taoist', group: 'Martial Arts', desc: 'Controls combat flow with paper talismans and fluid strikes.' },
  { name: 'Qigong Master', group: 'Martial Arts', desc: 'Releases compressed chi in relentless combo chains.' },

  // Production/Support
  { name: 'Alchemist', group: 'Production/Support', desc: 'Crafts combat gadgets by fusing mana with runes.' },
  { name: 'Ether Jeweler', group: 'Production/Support', desc: 'Crystallizes magical gems and sockets them into weapons.' },
  { name: 'Tailor', group: 'Production/Support', desc: 'Weaves fire-resistant cloaks and stealth gear.' },
  { name: 'Blacksmith', group: 'Production/Support', desc: 'Refines and repairs steel weapons and armor.' },
  { name: 'Apothecary', group: 'Production/Support', desc: 'Brews healing remedies and combat stimulants from scavenged herbs.' },
  { name: 'Chef', group: 'Production/Support', desc: 'Cooks harvested monster parts into buff-granting meals.' },

  // Standard
  { name: 'Archer', group: 'Standard', desc: 'Controls lanes with bows, crossbows, and lethal precision shots.' },
  { name: 'Warrior', group: 'Standard', desc: 'Crushes enemy lines with heavy axes and maces.' },
  { name: 'Dancer', group: 'Standard', desc: 'Slices through enemies with thrown circular blades and daggers.' },
  { name: 'Knight', group: 'Standard', desc: 'Ironclad fighter dominating melee with heavy armor and sword.' },
  { name: 'Swordsman', group: 'Standard', desc: 'Sharp Eastern swordmaster who reads flow and cuts openings.' },
  { name: 'Lancer', group: 'Standard', desc: 'Breaks formations with sweeping long-spear reach.' },

  // Nature
  { name: 'Amazon', group: 'Nature', desc: 'Wilderness tracker using poisons, snares, and ambush traps.' },
  { name: 'Entomologist', group: 'Nature', desc: 'Commands insect swarms to exploit weak spots and disrupt foes.' },
  { name: 'Spiritualist', group: 'Nature', desc: 'Summons nature spirits to shield allies and strike enemies.' },
  { name: 'Earth Guardian', group: 'Nature', desc: 'Mid-range assassin weaponizing vines, thorns, and localized weather.' },
  { name: 'Druid', group: 'Nature', desc: 'Wields primal nature and shapeshifts into beasts for combat.' },

  // Magic
  { name: 'Gravity Mage', group: 'Magic', desc: 'Crushes or suspends targets by warping local gravity.' },
  { name: 'Illusionist', group: 'Magic', desc: 'Confuses enemies with lifelike mirages to create lethal openings.' },
  { name: 'Elemental Mage', group: 'Magic', desc: 'Commands fire, water, wind, and earth spells.' },
  { name: 'Battle Mage', group: 'Magic', desc: 'Front-line caster blending self-buffs with point-blank spells.' },

  // Special
  { name: 'Doppelganger', group: 'Special', desc: 'Illusory assassin who fights alongside a mirror-born self.' },
  { name: 'Puppeteer', group: 'Special', desc: 'Binds targets with threads and tears enemies apart with puppets.' },
  { name: 'Dragon Knight', group: 'Special', desc: 'Awakened by ancient dragon blood; dangerously unstable even to allies.' }
];

export const SAMPLE_NAMES = [
  'Kaelen Vance', 'Mira Solis', 'Dante Cross', 'Nyx Holloway', 'Ronan Kade',
  'Sera Thorne', 'Vex Mercer', 'Lyra Chen', 'Tarek Voss', 'Juno Reyes'
];

export const STARTING_LOCATIONS = [
  'Midtown Collapsed Subway Station',
  'Ruined Bodega on 42nd Street',
  'Darkened Skyscraper Office (Floor 19)',
  'Flooded Queensboro Tunnel',
  'Abandoned Military Checkpoint near Central Park'
];

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateRandomSurvivor(existingNames = []) {
  const availableNames = SAMPLE_NAMES.filter((n) => !existingNames.includes(n));
  const name = availableNames.length
    ? pickRandom(availableNames)
    : `Survivor-${Math.floor(100 + Math.random() * 900)}`;
  const race = pickRandom(RACES);
  const cls = pickRandom(CLASSES);
  return {
    id: crypto.randomUUID(),
    name,
    race: race.name,
    raceRule: race.rule,
    className: cls.name,
    classDesc: cls.desc,
    background: 'Dropped into ruined New York during the Great Crack. Trying to stay alive.',
    traits: [],
    location: pickRandom(STARTING_LOCATIONS),
    inventory: ['Scavenged Backpack', 'Cracked Flashlight'],
    spells: [`Basic ${cls.name} Technique`],
    injuries: [],
    relationships: [],
    status: 'Alive',
    lastActiveClock: 0,
    logs: []
  };
}
