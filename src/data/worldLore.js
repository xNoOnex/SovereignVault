export const PLAYER_IDENTITY = {
  nickname: '[The Quiet Before the First Word]',
  anonHandle: '[Masked Star]',
  tier: 'Primordial God',
  domain: 'Silence and Severance',
  desc: 'One of the oldest and strongest entities in existence, reclusive enough that younger gods treat you as a myth. You can pause time, sever fate, and pull mortals out of reality untouched.'
};

export const DIVINE_TIERS = [
  { tier: 'Primordial Gods', desc: 'Older than systems and realms; living concepts (your tier).' },
  { tier: 'Outer Gods', desc: 'Alien entities beyond the dimensional membrane whose gaze warps physics and minds.' },
  { tier: 'Overgods', desc: 'Rulers of entire pantheons and multi-world hierarchies.' },
  { tier: 'Chaos Gods', desc: 'Agents of entropy, mutation, and broken rules feasting on the Great Crack.' },
  { tier: 'Devilgods', desc: 'Sovereign contract-brokers of ambition, blood pacts, and torment.' },
  { tier: 'Gods', desc: 'Standard deities ruling defined domains (war, sun, forge, death).' },
  { tier: 'Undergods', desc: 'Lesser or fallen deities clinging to subways, ruins, shadows, and scavengers.' },
  { tier: 'Transcendents', desc: 'Mortals who shattered their limits and reached near-godhood without a divine throne.' },
  { tier: 'Demigods', desc: 'Half-divine champions walking the physical US as warlords or generals.' }
];

export const DIVINE_FACTIONS = [
  {
    id: 'first_silence',
    name: 'The First Silence',
    tiers: 'Primordial Gods',
    members: '[The Quiet Before the First Word], [The Unwritten Horizon], [The Hollow Loom]',
    agenda: 'Reclusive ancients who rarely interfere. Younger pantheons freeze when any of them speak.'
  },
  {
    id: 'gilded_pantheon',
    name: 'The Gilded Pantheon',
    tiers: 'Overgods & Gods',
    members: '[Sol-Invictus], [Lady of the Iron Scales], [Sovereign of the Dawn]',
    agenda: 'Turn the stretched US into an orderly mana-farm via spawned empires like the Solari Dominion.'
  },
  {
    id: 'abyssal_exchange',
    name: 'The Abyssal Exchange',
    tiers: 'Devilgods',
    members: '[Arch-Devilgod Malakor], [The Crimson Ledger], [Broker of Ash]',
    agenda: 'Treat the Great Crack as a gold rush of desperate human blood and soul contracts.'
  },
  {
    id: 'unbound_maelstrom',
    name: 'The Unbound Maelstrom',
    tiers: 'Chaos Gods',
    members: '[The Laughing Static], [The Rot-Weaver], [Dice-Breaker]',
    agenda: 'Sabotage Overgod empires and drop random anomalies just to watch order burn.'
  },
  {
    id: 'far_rim',
    name: 'The Far Rim',
    tiers: 'Outer Gods',
    members: '[The Unblinking Rift], [Static Beyond the Glass]',
    agenda: 'Peer through California\'s Scar; their presence warps gravity and drives lesser gods mad.'
  },
  {
    id: 'gutter_court',
    name: 'The Gutter Court',
    tiers: 'Undergods & Transcendents',
    members: '[Saint of the Third Rail], [Rust-King], [Blade That Refused Heaven]',
    agenda: 'Scrappy street-level deities and ascended mortals who hate Overgods and back underdogs.'
  }
];

export const WORLD_HISTORY = [
  'The Great Crack: Ten days ago, a dimensional overload split the sky over Midtown Manhattan. 8 million dropped to 800,000 in 48 hours as Dimensional Energy mutated concrete, flooded subways with mana-fog, and dropped fantasy races into the boroughs.',
  'The Great Expansion: Dimensional Energy physically stretched the continent to fit colliding realms. Ancient forests, jagged peaks, and glass wastelands inserted themselves between US cities. GPS is dead and interstate distances multiplied.',
  'Currency & Trade: Pre-Crack cash is worthless. Trade runs on Mana Cores (mutant drops powering tech and big deals), Brass Rail Chits (water/ammo-backed tokens in the Northeast), and Barter (medicine, clean water, pre-Crack firearms).',
  'Mana-Weather & Waystations: Unstable mana triggers Mana Storms (fried electronics, wild magic), Ash-Fall from California, and distance-warping Rift-Fog. Neutral Waystations enforce weapon-holster truces for caravans.'
];

export const LANGUAGES = [
  { name: 'English', note: 'Old-World tongue spoken by US survivors, FRCC, and The Wardens.' },
  { name: 'Spanish', note: 'Old-World tongue widespread across the Southwest and boroughs.' },
  { name: 'High Aethel', note: 'Formal imperial arcane tongue of summoned nobles, High Elves, Seraphim, and scrolls.' },
  { name: 'Korrish', note: 'Blunt Dwarven/Goblin trade cant used by The Brass Rail and Iron Boroughs.' },
  { name: 'Sylvan / Beast-Cant', note: 'Spoken words, clicks, and scent/body cues used by Beastkin, Druids, and Fae.' },
  { name: 'Rift-Pidgin', note: 'Broken mashup of English, Spanish, and Korrish used in waystations.' }
];

export const REGIONS = [
  {
    id: 'nyc',
    name: 'New York & Northeast (The Concrete Rift)',
    summary: 'Ground Zero. Mutated skyscrapers, mana-fogged subways, and turf wars between FRCC, Wardens, Brass Rail, Aegis Compact, Choir, and Crimson Meridian.',
    hazards: 'Subway Stalkers, Rift-Fog, FRCC patrols, Crimson Meridian hunters.'
  },
  {
    id: 'southwest',
    name: 'Arizona & New Mexico (Solari Dominion & Glass Wastes)',
    summary: 'The Solari Dominion—a sun-worshiping empire ruled from floating Helios Spire—spawned in the expanded Sonoran Desert, ringed by obsidian Sun-Glass Wastes and armed water-baronies.',
    hazards: 'Dimensional heat, Glass-Vipers, Drakekin patrols, Solari annexation squads.'
  },
  {
    id: 'midwest',
    name: 'Kansas & Nebraska (The Sylvan Courts / Elderwood)',
    summary: 'A mile-high ancient forest swallowed the Great Plains. High Elf Dawn Court and Dark Elf Umbral Court skirmish under the canopy while human rail-towns pay border tolls.',
    hazards: 'Timber-Golems, Elven patrols, shifting trails.'
  },
  {
    id: 'texas_gulf',
    name: 'Texas & Gulf Coast (Iron Confederacy & Drowned Sovereignty)',
    summary: 'Inland Texas runs oil-rig fortresses and Monster-Hunter Guilds. Coastal Houston and New Orleans flooded into the toxic Abyssal Bayou ruled by Merfolk and Lizardmen.',
    hazards: 'Abyssal Leviathans, toxic floodwaters, guild turf wars.'
  },
  {
    id: 'rockies_pnw',
    name: 'Rockies & PNW (Deep-Hold Clans & The White Silence)',
    summary: 'The Rockies doubled in scale; Dwarves and Living Armor forged subterranean mana-steel holds. Seattle and Portland are buried under a permanent magical blizzard.',
    hazards: 'Lethal blizzards, frost-mutants, Rift-Drakes.'
  },
  {
    id: 'california',
    name: 'California (The Scar / Ash Wastes)',
    summary: 'The San Andreas fault tore into a glowing dimensional chasm leaking raw mana and warped gravity. Demons, Blood Mages, and scavengers fight over reality shards.',
    hazards: 'Outer God static, gravity anomalies, Ash-Fall.'
  }
];

export const FACTIONS = [
  { id: 'frcc', name: 'FRCC ("The Grid")', type: 'Government Remnant', region: 'New York & Northeast (The Concrete Rift)', leader: 'Colonel Marcus Vance', ideology: 'Anti-magic martial law at Fort Battery; secretly captures casters to weaponize Dimensional Energy.', pacts: ['Secret Black-Market Accord with The Brass Rail.'] },
  { id: 'wardens', name: 'DUR ("The Wardens")', type: 'Government Remnant', region: 'New York & Northeast (The Concrete Rift)', leader: 'Captain Elena Reyes', ideology: 'Ex-NYPD/FDNY engineers keeping Brooklyn water and power alive. Despise FRCC.', pacts: ['East River Truce with The Iron Boroughs.'] },
  { id: 'iron_boroughs', name: 'The Iron Boroughs', type: 'Militia', region: 'New York & Northeast (The Concrete Rift)', leader: 'Council of Foremen', ideology: 'Armed locals and Dwarven mechanics holding Queens and the Bronx.', pacts: ['East River Truce with The Wardens.'] },
  { id: 'brass_rail', name: 'The Brass Rail', type: 'Syndicate', region: 'New York & Northeast (The Concrete Rift)', leader: 'Rail-Boss Korr', ideology: 'Subway smugglers running Grand Central Black Market. Profit over politics.', pacts: ['Secret Black-Market Accord with FRCC.'] },
  { id: 'aegis', name: 'The Aegis Compact', type: 'Organization', region: 'New York & Northeast (The Concrete Rift)', leader: 'High Paladin Seris', ideology: 'Isekai Knights and Bishops holding northern Central Park as a sanctuary.', pacts: ['Blood Feud with The Crimson Meridian.'] },
  { id: 'choir', name: 'The Choir of the Open Sky', type: 'Cult', region: 'New York & Northeast (The Concrete Rift)', leader: 'Sister Maren', ideology: 'Zealots staging rooftop spectacles and sacrifices to attract Constellation blessings.', pacts: ['None.'] },
  { id: 'crimson_meridian', name: 'The Crimson Meridian', type: 'Cult', region: 'New York & Northeast (The Concrete Rift)', leader: 'Lord Cassian', ideology: 'Vampires and Blood Mages in Harlem tunnels treating the Crack as an evolutionary purge.', pacts: ['Blood Feud with The Aegis Compact.'] },
  { id: 'solari', name: 'The Solari Dominion', type: 'Spawned Kingdom', region: 'Arizona & New Mexico (Solari Dominion & Glass Wastes)', leader: 'Sun-Regent Aurelius', ideology: 'Expansionist sun-magic empire backed by Overgod Sol-Invictus.', pacts: ['Pressuring desert water-baronies to submit.'] },
  { id: 'dead_letter', name: 'The Dead-Letter Office', type: 'Mysterious Agency', region: 'Continental (All Regions)', leader: 'Employee #01 (Unseen)', ideology: 'Two-person continental courier service keeping lines open between major powers.', pacts: ['Strict Neutrality.'] }
];

export const BESTIARY = [
  { name: 'Ash-Hounds', type: 'Mutated Earth Wildlife', habitat: 'Ruined Interstates', note: 'Pack-hunting mutated strays with bone-plated skulls.' },
  { name: 'Subway Stalkers', type: 'Mutated Earth Wildlife', habitat: 'NYC Tunnels', note: 'Blind, oversized subterranean predators that hunt purely by vibration.' },
  { name: 'Glass-Vipers', type: 'Mutated Earth Wildlife', habitat: 'Sun-Glass Wastes', note: 'Obsidian-scaled desert serpents that ambush heat signatures.' },
  { name: 'Iron-Crows', type: 'Mutated Earth Wildlife', habitat: 'Urban Ruins', note: 'Metallic-feathered scavengers that strip copper wiring and swarm lone travelers.' },
  { name: 'Rift-Drakes', type: 'Rift Creature', habitat: 'Skyscrapers & Peaks', note: 'Territorial wyverns nesting on high-altitude ruins.' },
  { name: 'Mana-Leeches', type: 'Rift Creature', habitat: 'Rift-Fog Zones', note: 'Floating parasites that drain batteries, vehicles, and casters dry.' },
  { name: 'Timber-Golems', type: 'Rift Creature', habitat: 'Midwest Elderwood', note: 'Living siege-beasts guarding Elven court borders.' },
  { name: 'Abyssal Leviathans', type: 'Rift Creature', habitat: 'Abyssal Bayou', note: 'Apex deep-water monsters ruling flooded Gulf Coast skyscrapers.' }
];

export const INITIAL_LOCATIONS = [
  { name: 'Fort Battery (Lower Manhattan)', region: 'New York & Northeast (The Concrete Rift)', history: ['FRCC headquarters fortified with pre-Crack armor and anti-mana cages.'] },
  { name: 'Grand Central Black Market', region: 'New York & Northeast (The Concrete Rift)', history: ['Subterranean neutral bazaar run by Rail-Boss Korr under Brass Rail rules.'] },
  { name: 'Central Park North Sanctuary', region: 'New York & Northeast (The Concrete Rift)', history: ['Walled camp defended by The Aegis Compact against Crimson Meridian raids.'] },
  { name: 'Helios Spire (Sonoran Desert)', region: 'Arizona & New Mexico (Solari Dominion & Glass Wastes)', history: ['Floating sandstone citadel of the Solari Dominion.'] }
];

export const INITIAL_BOARD_POSTS = [
  { author: '[Sol-Invictus]', tier: 'Overgod', text: 'My Dominion already controls three hundred leagues of the western desert. Meanwhile the Gutter Court is still squabbling over wet New York subways. Pathetic.' },
  { author: '[Saint of the Third Rail]', tier: 'Undergod', text: 'Easy to talk big from a floating sandstone porch, Sol. Send your gilded boys into Manhattan Rift-Fog and see how long they keep their boots.' },
  { author: '[The Laughing Static]', tier: 'Chaos God', text: 'Relax, both of you. I just nudged a Mana Storm toward the Midwest border. Place your bets on whether the Elves blame the humans first.' }
];

export const INITIAL_NEWS = [
  { day: 1, headline: 'FRCC Declares Midtown Quarantine', body: 'Colonel Marcus Vance ordered shoot-on-sight patrols along Canal Street after three Riftborn escaped Fort Battery.' },
  { day: 1, headline: 'Solari Dominion Demands Water-Barony Tribute', body: 'Sun-Regent Aurelius dispatched Dragonewt envoys across the Sun-Glass Wastes demanding local desert towns swear fealty.' },
  { day: 1, headline: 'Gravity Surge Reported Along California Scar', body: 'Caravans fleeing east report entire highway overpasses floating fifty feet off the ground amid heavy Ash-Fall.' }
];

export const INITIAL_BOUNTIES = [
  { id: 'b-1', issuer: 'The Brass Rail', title: 'Clear Subway Stalker Nest (Line 4)', reward: '40 Brass Rail Chits + 2 Mana Cores', status: 'Open' },
  { id: 'b-2', issuer: 'FRCC ("The Grid")', title: 'Capture Live Riftborn Anomaly', reward: 'Pre-Crack Rifle Crate + Safe Passage', status: 'Open' },
  { id: 'b-3', issuer: 'The Dead-Letter Office', title: 'Sealed Parcel for Sun-Regent Aurelius (Helios Spire)', reward: 'Assigned to Employee #02', status: 'Active' }
];

export const NOTABLE_NPCS = [
  {
    id: 'npc-gideon-hale',
    name: 'Gideon Hale',
    race: 'Human (Rift-Touched)',
    raceRule: 'Spatial Fold: Bends space to step cleanly across rooms, rooftops, or stretched continental distances.',
    className: 'Spatial Courier (Unclassified)',
    classDesc: 'Master of all combat theories from martial arts to tactical warfare. Zero wasted motion.',
    background: 'Employee #02 of The Dead-Letter Office. Cold, clinical, and calculating, yet quietly compassionate—protects bystanders and delivers personal last-words letters off the clock. On good, respectful terms with you (his Constellation); neither of you worries about his unseen boss.',
    traits: ['Cold & Calculating', 'Quietly Compassionate', 'Trusted by Constellation'],
    region: 'New York & Northeast (The Concrete Rift)',
    location: 'Grand Central Black Market',
    languages: ['Auto-Translate (Universal Tongue - All Languages)'],
    inventory: ['Indestructible Canvas Satchel', 'Brass Person-Compass', 'Dead-Letter Delivery Ledger', 'Tactical Combat Knife', 'Clean Water Flasks'],
    spells: ['Auto-Translate (Universal Tongue)', 'Lie-Detection', 'Spatial Fold (Point-to-Point Teleport)', 'Tactical & Martial Mastery'],
    injuries: [],
    relationships: ['Constellation (Good Terms / Mutual Respect)', 'Employee #01 (Unseen Boss)', 'Rail-Boss Korr (Frequent Recipient)'],
    faction: 'The Dead-Letter Office',
    mentorId: null,
    apprenticeIds: [],
    legacySummary: '',
    status: 'Alive',
    lastActiveClock: 8,
    logs: [{ role: 'system', text: 'Channel synced with Gideon Hale. Mutual respect established. A fresh delivery order just appeared in ink inside his ledger.' }]
  },
  {
    id: 'npc-marcus-vance',
    name: 'Colonel Marcus Vance',
    race: 'Human',
    raceRule: 'Adapts rapidly to ruined urban environments and unfamiliar magic.',
    className: 'Bounty Hunter',
    classDesc: 'Tracks and eliminates targets with mana-infused gear and firearms.',
    background: 'Cold commander of FRCC at Fort Battery. Treats magic as a pathogen to be contained or weaponized.',
    traits: ['Authoritarian', 'Anti-Magic'],
    region: 'New York & Northeast (The Concrete Rift)',
    location: 'Fort Battery (Lower Manhattan)',
    languages: ['English'],
    inventory: ['FRCC Command Sidearm', 'Encrypted Radio', 'Mana-Dampening Cuffs'],
    spells: ['Tactical Command'],
    injuries: [],
    relationships: ['Rail-Boss Korr (Secret Black-Market Accord)'],
    faction: 'FRCC ("The Grid")',
    mentorId: null,
    apprenticeIds: [],
    legacySummary: '',
    status: 'Alive',
    lastActiveClock: 8,
    logs: [{ role: 'system', text: 'FRCC Commander stationed at Fort Battery.' }]
  },
  {
    id: 'npc-railboss-korr',
    name: 'Rail-Boss Korr',
    race: 'Dwarf',
    raceRule: 'Natural affinity for machines, tools, and salvaging modern hardware.',
    className: 'Blacksmith',
    classDesc: 'Refines and repairs steel weapons and armor.',
    background: 'One-eyed broker running Grand Central Black Market. Knows every subway tunnel and who is paying what.',
    traits: ['Greedy', 'Information Broker'],
    region: 'New York & Northeast (The Concrete Rift)',
    location: 'Grand Central Black Market',
    languages: ['Korrish', 'Rift-Pidgin', 'English'],
    inventory: ['Heavy Wrench-Hammer', 'Pouch of Brass Rail Chits', 'Subway Master Keys'],
    spells: ['Appraise Salvage'],
    injuries: ['Missing Left Eye'],
    relationships: ['Colonel Marcus Vance (Secret Accord)', 'Gideon Hale (Respects the Postman)'],
    faction: 'The Brass Rail',
    mentorId: null,
    apprenticeIds: [],
    legacySummary: '',
    status: 'Alive',
    lastActiveClock: 8,
    logs: [{ role: 'system', text: 'Broker overseeing Grand Central Black Market.' }]
  },
  {
    id: 'npc-lord-cassian',
    name: 'Lord Cassian',
    race: 'Vampire',
    raceRule: 'Dominates in darkness and night hunts; severely weakened by sunlight.',
    className: 'Blood Mage',
    classDesc: 'Casts forbidden magic fueled by their own and enemies\' blood.',
    background: 'Aristocratic predator treating ruined Manhattan like a private hunting preserve. Backed by a rival Devilgod.',
    traits: ['Aristocratic', 'Rival Constellation Sponsored'],
    region: 'New York & Northeast (The Concrete Rift)',
    location: 'Harlem Subway Vaults',
    languages: ['High Aethel', 'English'],
    inventory: ['Crimson Rapier', 'Signet Ring'],
    spells: ['Blood Lash', 'Shadow Step'],
    injuries: [],
    relationships: ['The Aegis Compact (Blood Feud)'],
    faction: 'The Crimson Meridian',
    mentorId: null,
    apprenticeIds: [],
    legacySummary: '',
    status: 'Alive',
    lastActiveClock: 8,
    logs: [{ role: 'system', text: 'Vampire Lord commanding The Crimson Meridian.' }]
  }
];

export function upgradeWorldWithLore(world) {
  if (!world) return null;
  const existingNames = new Set((world.characters || []).map((c) => c.name.toLowerCase()));
  const mergedChars = (world.characters || []).map((c) => ({
    region: c.region || REGIONS[0].name,
    languages: c.languages || ['English', 'Rift-Pidgin'],
    faction: c.faction || 'Independent',
    mentorId: c.mentorId || null,
    apprenticeIds: c.apprenticeIds || [],
    legacySummary: c.legacySummary || '',
    sanctuaryLogs: c.sanctuaryLogs || [],
    ...c
  }));

  NOTABLE_NPCS.forEach((npc) => {
    if (!existingNames.has(npc.name.toLowerCase())) {
      mergedChars.push({ ...npc, sanctuaryLogs: [], lastActiveClock: world.clock || 8 });
    }
  });

  return {
    ...world,
    factions: world.factions?.length ? world.factions : FACTIONS,
    regions: world.regions?.length ? world.regions : REGIONS,
    locations: world.locations?.length ? world.locations : INITIAL_LOCATIONS,
    chronicle: world.chronicle?.length ? world.chronicle : [...WORLD_HISTORY],
    boardPosts: world.boardPosts?.length ? world.boardPosts : INITIAL_BOARD_POSTS,
    newsFeed: world.newsFeed?.length ? world.newsFeed : INITIAL_NEWS,
    bounties: world.bounties?.length ? world.bounties : INITIAL_BOUNTIES,
    characters: mergedChars
  };
}
