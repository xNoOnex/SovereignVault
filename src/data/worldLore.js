import {
  GOD_PROFILES,
  REALMS,
  ORIGIN_MYTH,
  STARTER_BOARD_POSTS,
  STARTER_GOD_DMS
} from "./godsLore";
import {
  COSMIC_LAWS,
  KINGDOM_LAWS,
  MAGIC_SCHOOLS,
  BESTIARY,
  DISASTER_PRESETS,
  CONTINENTAL_CALENDAR
} from "./lawsAndMagic";

export const LANGUAGES = [
  "English",
  "Spanish",
  "High Aethel (Elven/Imperial)",
  "Korrish (Dwarven/Forge-Cant)",
  "Sylvan / Beast-Cant",
  "Rift-Pidgin (Trade Slang)"
];

export const REGIONS = [
  {
    id: "solari-dominion",
    name: "The Solari Dominion (Southwest)",
    geography: "Arizona, New Mexico, and the obsidian Sun-Glass Wastes.",
    capital: "Helios Spire (Floating Citadel)",
    academy: "The Crucible of Dawn",
    summary:
      "Ruled by three Great Houses beneath Overgod [Sol-Invictus]. Surrounded by three desert water-baronies (Aquifer Compact, Iron-Pipe Syndicate, Red-Rock Cisterns) and the neutral waystation Crossroads 40."
  },
  {
    id: "concrete-rift",
    name: "The Concrete Rift (NYC & Northeast)",
    geography: "Vertical skyscraper ruins, flooded subways, and expanding border cliffs.",
    capital: "Fort Battery / Grand Central Black Market",
    academy: "The Bastion Institute",
    summary:
      "Ground Zero of the Great Crack. Six factions—FRCC, DUR Wardens, The Brass Rail, The Aegis Compact, The Iron Boroughs, and The Crimson Meridian—fight for control of vertical real estate."
  },
  {
    id: "sylvan-courts",
    name: "The Sylvan Courts (Midwest Elderwood)",
    geography: "Mile-high jungle canopy swallowing Kansas and Nebraska in permanent twilight.",
    capital: "Dawn Canopy & Umbral Root-Caverns",
    academy: "The Root-Warden Conservatory",
    summary:
      "Split between High Lord Thaelen's Dawn Court, Matron Syllana's Umbral Court, Pack-Alpha Fenrik's Beastkin, and the human Iron-Spur Rail Towns along the timberline."
  },
  {
    id: "texas-gulf",
    name: "Texas & The Gulf Coast",
    geography: "Dry oil-soaked highways inland; 200-foot flooded skyscraper swamp along the Gulf.",
    capital: "San Antonio Iron-Yard / USS Resolute (Free Flotilla)",
    academy: "The Iron-Yard Proving Grounds & The Drydock War-College",
    summary:
      "Divided between the Iron Confederacy's armored war-rigs, the Free Flotilla's welded naval armada and Buoy-Depots, and High Tide-Lord Vaelis's submerged Drowned Sovereignty."
  },
  {
    id: "rockies-pnw",
    name: "The Rockies & Pacific Northwest",
    geography: "Doubled mountain peaks and The White Silence—a permanent -60°F blizzard over Seattle and Portland.",
    capital: "Deep-Hold Stone Gates / Seattle Steam-Core",
    academy: "The Hearth-Forge Conservatory",
    summary:
      "Home to High Thane Brokk's Dwarven Deep-Hold Clans, the Hollow Legion of Living Armor, and the surviving Iron-Lung Enclaves fighting to keep their thermal boilers lit."
  },
  {
    id: "california-scar",
    name: "California (The Scar & Ash Wastes)",
    geography: "The glowing San Andreas dimensional chasm, floating overpasses, and choking Ash-Fall.",
    capital: "Aegis-Silicon Bunkers / Beverly Hills Velvet Estates",
    academy: "The Horizon-Edge Institute",
    summary:
      "Warped by [The Unblinking Rift]. Contested by Director Julian Cross's corporate salvage-lords, Sovereign Carmilla's Velvet Syndicate, and the nomad Glass-Walkers."
  },
  {
    id: "station-zero",
    name: "Station Zero (Dead-Center Crossing)",
    geography: "Flat limestone plateau on the old Colorado–Kansas border inside twelve brass survey stakes.",
    capital: "The Switchboard & Dead-Letter Depot",
    academy: "The Zero-Mile Academy",
    summary:
      "The continent's neutral switchboard built by #01 and Gideon Hale. Protected by the memory of the Ten-Second Silence; Mana Storms and Rift-Fog break apart at the five-mile perimeter."
  }
];

export const FACTIONS = [
  {
    id: "solari-dominion",
    name: "The Solari Dominion (Houses Aurelia, Cinder-Vane, Dawn-Weaver)",
    region: "The Solari Dominion (Southwest)",
    leader: "Sun-Regent Aurelius",
    patron: "[Sol-Invictus]",
    history: [
      "Dropped into the Sonoran Desert during the Great Crack; House Aurelia burned a century of Mana Cores to keep Helios Spire airborne.",
      "House Cinder-Vane's scout legion retreated in panic from Station Zero during the Ten-Second Silence."
    ],
    opinions: {
      "Gideon Hale": "Paranoid. Aurelius thinks #01 is a rival Overgod; House Dawn-Weaver pays his fees immediately and never crosses him.",
      "Station Zero": "Publicly mocked as a squatter camp, secretly used by House Dawn-Weaver for black-market salvage."
    }
  },
  {
    id: "water-baronies",
    name: "Southwest Water-Baronies (Aquifer Compact, Iron-Pipe, Red-Rock)",
    region: "The Solari Dominion (Southwest)",
    leader: "Director Marta Morales / Baron Jesse Mercer / Warden Mateo Begay",
    patron: "None",
    history: [
      "Fortified deep aquifers, canals, and canyon springs within 72 hours of the Crack."
    ],
    opinions: {
      "Gideon Hale": "Deeply trusted—delivers off-the-clock letters from Tribute-Students back to their families."
    }
  },
  {
    id: "dead-air-choir",
    name: "The Dead-Air Choir",
    region: "The Solari Dominion (Southwest)",
    leader: "The Tuner",
    patron: "[The Laughing Static]",
    history: [
      "Jams Solari communication crystals with pre-Crack radio static and ambushes Mana Core caravans."
    ],
    opinions: {
      "Gideon Hale": "Strict rule never to ambush his routes; The Tuner once heard pure silence on his headset when Gideon walked past."
    }
  },
  {
    id: "frcc",
    name: "FRCC (The Grid)",
    region: "The Concrete Rift (NYC & Northeast)",
    leader: "Colonel Marcus Vance",
    patron: "None",
    history: [
      "Seized Fort Battery and DARPA black-site vaults within six hours of the Crack."
    ],
    opinions: {
      "Gideon Hale": "Listed as an Unclassified Spatial Asset. Standing orders: observe, do not engage."
    }
  },
  {
    id: "dur-wardens",
    name: "DUR (The Wardens) & The Iron Boroughs",
    region: "The Concrete Rift (NYC & Northeast)",
    leader: "Captain Elena Reyes / Liam Vance",
    patron: "None",
    history: [
      "Held Brooklyn's water plants and forged the East River Truce to protect outer-borough civilians."
    ],
    opinions: {
      "Gideon Hale": "Trusted courier for off-grid messages bypassing FRCC radio taps."
    }
  },
  {
    id: "brass-rail",
    name: "The Brass Rail",
    region: "The Concrete Rift (NYC & Northeast)",
    leader: "Rail-Boss Korr",
    patron: "[Saint of the Third Rail]",
    history: [
      "Welded steel gates across Grand Central's lower platforms to build NYC's neutral black-market hub."
    ],
    opinions: {
      "Gideon Hale": "Walking safe-conduct pass; Korr pays him in clean water and tunnel maps."
    }
  },
  {
    id: "crimson-meridian",
    name: "The Crimson Meridian",
    region: "The Concrete Rift (NYC & Northeast)",
    leader: "Lord Cassian",
    patron: "[Arch-Devilgod Malakor]",
    history: [
      "Claimed the Harlem subway vaults; driven back from Station Zero during the Ten-Second Silence."
    ],
    opinions: {
      "Gideon Hale": "Cassian wants to test the Primordial rumor; Malakor strictly forbade him from touching Gideon."
    }
  },
  {
    id: "sylvan-courts",
    name: "The Sylvan Courts (Dawn & Umbral)",
    region: "The Sylvan Courts (Midwest Elderwood)",
    leader: "High Lord Thaelen / Matron Syllana",
    patron: "[Nyxara, The Canopy Huntress]",
    history: [
      "Drove World-Seed roots into the Ogallala Aquifer, swallowing Kansas and Nebraska under the Elderwood."
    ],
    opinions: {
      "Gideon Hale": "Thaelen backed down after his Druids felt the forest go dead silent around Gideon; Syllana pays him for untraceable mail."
    }
  },
  {
    id: "iron-confederacy",
    name: "The Iron Confederacy",
    region: "Texas & The Gulf Coast",
    leader: "Marshal Wyatt Boone",
    patron: "None (courted by [Ares-Null])",
    history: [
      "Converted Texas refineries and semi-trucks into Mana-Core-fueled armored war-rigs."
    ],
    opinions: {
      "Gideon Hale": "Free fuel and a hot meal at every rig after he warned Wyatt of a Leviathan ambush."
    }
  },
  {
    id: "free-flotilla",
    name: "The Free Flotilla (Rust-Armada & Buoy-Depots)",
    region: "Texas & The Gulf Coast",
    leader: "Grand Admiral Halsey Briggs / Big Mamma Celine",
    patron: "None",
    history: [
      "Lashed Navy destroyers and civilian freighters together during the 200-foot Galveston surge."
    ],
    opinions: {
      "Gideon Hale": "Permanent docking rights at every Buoy-Depot after he delivered Merfolk mine maps during a Category 4 storm."
    }
  },
  {
    id: "drowned-sovereignty",
    name: "The Drowned Sovereignty",
    region: "Texas & The Gulf Coast",
    leader: "High Tide-Lord Vaelis",
    patron: "[Thalassor, The Drowned Crown]",
    history: [
      "Submerged Houston and New Orleans; building an underwater Descent Anchor in the Ship Channel."
    ],
    opinions: {
      "Gideon Hale": "Furious that Gideon folded straight into Vaelis's submerged throne room."
    }
  },
  {
    id: "deep-hold-clans",
    name: "The Deep-Hold Clans & Hollow Legion",
    region: "The Rockies & Pacific Northwest",
    leader: "High Thane Brokk Iron-Brow / Commander Vaelen-09",
    patron: "[Kael-Vorn, The Iron Anvil]",
    history: [
      "Materialized inside the expanded Rockies and sealed the mountain gates."
    ],
    opinions: {
      "Gideon Hale": "Deeply respected; Brokk's runes went dead cold when Gideon stepped past his blast doors."
    }
  },
  {
    id: "silicon-consortium",
    name: "Aegis-Silicon Consortium",
    region: "California (The Scar & Ash Wastes)",
    leader: "Director Julian Cross",
    patron: "None",
    history: [
      "Strip-mines Reality Shards from the San Andreas Scar using gravity-harness exosuits."
    ],
    opinions: {
      "Gideon Hale": "Tried to trap Gideon in a gravity vault once; Gideon walked out and killed Cross's drone grid with one tap."
    }
  },
  {
    id: "velvet-syndicate",
    name: "The Velvet Syndicate",
    region: "California (The Scar & Ash Wastes)",
    leader: "Sovereign Carmilla Vance",
    patron: "[Vespera, The Crimson Ledger]",
    history: [
      "Flooded ruined Los Angeles with blood-contracts to beat Malakor's descent."
    ],
    opinions: {
      "Gideon Hale": "Terrified of the Primordial rumor; treats Gideon like royalty and keeps Blood Mages away from him."
    }
  },
  {
    id: "neutral-council",
    name: "Station Zero & The Neutral Council",
    region: "Station Zero (Dead-Center Crossing)",
    leader: "General Evelyn Vance-Cole / Chancellor Marek",
    patron: "Employee #01 (Unaligned)",
    history: [
      "Founded when Gideon drove twelve brass survey stakes into the Colorado–Kansas limestone plateau.",
      "Survived a joint Solari and Crimson Meridian raid via the Ten-Second Silence."
    ],
    opinions: {
      "Gideon Hale": "Zero tab everywhere in town, total respect, and zero tolerance for anyone harassing him."
    }
  }
];

export const NOTABLE_NPCS = [
  {
    id: "gideon-hale",
    name: "Gideon Hale",
    title: "Employee #02 — The Postman",
    species: "Human (Anomaly)",
    age: 34,
    faction: "Station Zero / Employee #01",
    region: "Station Zero (Dead-Center Crossing)",
    location: "The Dead-Letter Depot (Roaming)",
    abilities: [
      "Zero-Bleed Spatial Fold (ignores anti-magic wards, redirects momentum)",
      "Tactical & Martial Omniscience",
      "Universal Tongue (all 6 languages)",
      "Absolute Lie-Detection (Signal Read)",
      "The Dead-Letter Satchel"
    ],
    personality:
      "Cold, clinical, and quietly compassionate. No ego, no trash talk. Always knocks twice before entering, keeps an unofficial notebook for civilian letters, never takes free tabs, and nods toward an empty corner when he senses you watching.",
    history: [
      "Former deep-cover military tactician and black-ops logistics specialist.",
      "Woke up on Day 0 with the canvas satchel, brass compass, and #01's note: 'Keep the lines open.'",
      "Drove the twelve brass stakes that created Station Zero and survived the Week 2 raid via your Ten-Second Silence."
    ],
    opinions: {
      "[The Quiet Before the First Word]": "Knows the Primordial gap is absolute; respects you for not abusing it.",
      "Employee #01": "Follows the typed notes without question."
    }
  },
  {
    id: "sun-regent-aurelius",
    name: "Sun-Regent Aurelius",
    title: "Ruler of House Aurelia & Solari Dominion",
    species: "High Elf",
    age: 140,
    faction: "The Solari Dominion",
    region: "The Solari Dominion (Southwest)",
    location: "Helios Spire",
    childIds: ["princess-solenne"],
    abilities: ["Solar Decree", "Imperial Ward-Craft", "Helios Lance"],
    personality: "Cold, regal, fanatically loyal to Sol-Invictus.",
    history: [
      "Sacrificed half his personal guard as living conduits during the Great Crack to keep Helios Spire airborne."
    ],
    opinions: {
      "Gideon Hale": "Convinced #01 is a rival Overgod spying on the Solar Anchor."
    }
  },
  {
    id: "princess-solenne",
    name: "Princess Solenne",
    title: "Demigod Heir / Crucible of Dawn Student",
    species: "Demigod",
    age: 19,
    faction: "The Solari Dominion",
    region: "The Solari Dominion (Southwest)",
    location: "The Crucible of Dawn (Helios Spire)",
    parentId: "sun-regent-aurelius",
    abilities: ["Helios Lance", "Sun-Forged Aegis", "Aerial Dash"],
    personality: "Lethal in combat, privately disgusted by the empire's slavery of desert towns; quietly protects Tribute-Students.",
    history: [
      "Top of her class at the Crucible of Dawn; secretly spars with Captain Freya."
    ],
    opinions: {
      "Captain Freya": "Only person in the Spire she actually trusts."
    }
  },
  {
    id: "headmaster-theron",
    name: "Headmaster Theron",
    title: "Principal of The Crucible of Dawn",
    species: "Human (Isekai)",
    age: 68,
    faction: "The Solari Dominion",
    region: "The Solari Dominion (Southwest)",
    location: "The Crucible of Dawn",
    abilities: ["Arch-Magus Wardcraft", "Runic Iron Prosthetic", "Spatial Containment"],
    personality: "Ruthless pragmatist who cares about talent, not bloodline.",
    history: [
      "Lost his left hand holding a containment barrier around 300 students during the Great Crack.",
      "Secretly smuggled Tomas Cruz to Zero-Mile Academy."
    ],
    opinions: {
      "Gideon Hale": "Uses Gideon to trade uncensored letters with Old Man Harlan."
    }
  },
  {
    id: "colonel-marcus-vance",
    name: "Colonel Marcus Vance",
    title: "Commander of FRCC (The Grid)",
    species: "Human",
    age: 51,
    faction: "FRCC (The Grid)",
    region: "The Concrete Rift (NYC & Northeast)",
    location: "Fort Battery",
    childIds: ["liam-vance"],
    abilities: ["Null-Field Breacher Exo-Rig", "Tactical Command", "Heavy Sidearm Mastery"],
    personality: "Cold, clinical, believes humanity is one bad week from extinction.",
    history: [
      "Locked down Fort Battery and DARPA vaults within six hours of the Crack."
    ],
    opinions: {
      "Liam Vance": "Estranged son; maintains a capture-alive order to keep him out of the meat-grinder.",
      "Gideon Hale": "Observe, do not engage."
    }
  },
  {
    id: "liam-vance",
    name: "Liam Vance",
    title: "Raid Leader — The Iron Boroughs",
    species: "Human",
    age: 22,
    faction: "DUR (The Wardens) & The Iron Boroughs",
    region: "The Concrete Rift (NYC & Northeast)",
    location: "The Bronx",
    parentId: "colonel-marcus-vance",
    abilities: ["Ghost-Step", "Saboteur's Eye", "Carbine & Explosive Rigging"],
    personality: "Angry, reckless, fiercely loyal to the mechanics who took him in.",
    history: [
      "Defected from FRCC after refusing to execute civilian casters."
    ],
    opinions: {
      "Colonel Marcus Vance": "Refuses to let his father's name define him."
    }
  },
  {
    id: "captain-elena-reyes",
    name: "Captain Elena Reyes",
    title: "Leader of DUR (The Wardens)",
    species: "Human",
    age: 43,
    faction: "DUR (The Wardens) & The Iron Boroughs",
    region: "The Concrete Rift (NYC & Northeast)",
    location: "Brooklyn Filtration Sector",
    childIds: ["maya-reyes"],
    abilities: ["Ironclad Bulwark", "Crisis Triage", "Riot-Shotgun Proficiency"],
    personality: "Exhausted, blunt, fiercely protective of Brooklyn civilians.",
    history: [
      "Held Brooklyn's water plants and sent her daughter Maya to Zero-Mile Academy when FRCC got too close."
    ],
    opinions: {
      "Colonel Marcus Vance": "Despises his willingness to abandon outer boroughs."
    }
  },
  {
    id: "maya-reyes",
    name: "Maya Reyes",
    title: "Exchange Student — Zero-Mile Academy",
    species: "Human",
    age: 14,
    faction: "Station Zero & The Neutral Council",
    region: "Station Zero (Dead-Center Crossing)",
    location: "Zero-Mile Academy",
    parentId: "captain-elena-reyes",
    abilities: ["Storm-Sense (feels Mana Storms hours ahead)", "Static Spark"],
    personality: "Quiet, hyper-observant, hates being hidden away while her mom fights in Brooklyn.",
    history: [
      "Attended NYC's Bastion Institute under a fake name before transferring to Zero-Mile."
    ],
    opinions: {
      "Gideon Hale": "Respects him for bringing letters straight from her mom."
    }
  },
  {
    id: "rail-boss-korr",
    name: "Rail-Boss Korr",
    title: "Boss of The Brass Rail",
    species: "Dwarf",
    age: 78,
    faction: "The Brass Rail",
    region: "The Concrete Rift (NYC & Northeast)",
    location: "Grand Central Black Market",
    childIds: ["bram-tilda"],
    abilities: ["Appraise Salvage", "Tunnel-Sense", "Heavy Wrench-Hammer Combat"],
    personality: "Loud, cynical, transactional, missing his left eye.",
    history: [
      "Adopted the twins Bram & Tilda after finding them scavenging dead FRCC patrols."
    ],
    opinions: {
      "Gideon Hale": "Never haggles, never lies—permanent safe conduct."
    }
  },
  {
    id: "lord-cassian",
    name: "Lord Cassian",
    title: "Leader of The Crimson Meridian",
    species: "Vampire",
    age: 240,
    faction: "The Crimson Meridian",
    region: "The Concrete Rift (NYC & Northeast)",
    location: "Harlem Subway Vaults",
    abilities: ["Crimson Lash", "Shadow-Step", "Blood-Scry", "Night-Lord"],
    personality: "Vain, cruel, theatrical predator backed by Malakor.",
    history: [
      "Bound to Arch-Devilgod Malakor as his primary vessel-candidate."
    ],
    opinions: {
      "Gideon Hale": "Furious that Gideon slipped his traps; forbidden by Malakor from testing the Primordial rumor."
    }
  },
  {
    id: "high-lord-thaelen",
    name: "High Lord Thaelen",
    title: "Ruler of the Dawn Court",
    species: "High Elf",
    age: 310,
    faction: "The Sylvan Courts (Dawn & Umbral)",
    region: "The Sylvan Courts (Midwest Elderwood)",
    location: "Dawn Canopy",
    abilities: ["Solar-Bough Lance", "Canopy Command", "High Aethel Wards"],
    personality: "Cold, arrogant, obsessed with purity.",
    history: [
      "Drove World-Seed roots into the Ogallala Aquifer to save his trees."
    ],
    opinions: {
      "Gideon Hale": "Backed down after his Druids felt the forest go dead silent around him."
    }
  },
  {
    id: "marshal-wyatt-boone",
    name: "Marshal Wyatt Boone",
    title: "Head of the Red-Derrick Guild",
    species: "Human",
    age: 54,
    faction: "The Iron Confederacy",
    region: "Texas & The Gulf Coast",
    location: "San Antonio / Highway 90",
    abilities: ["Ignition-Shot", "Rig-Master", "Iron Grit"],
    personality: "Loud, blunt, allergic to bureaucracy and divine whispers.",
    history: [
      "Refined mutant Mana Cores into high-octane war-rig fuel."
    ],
    opinions: {
      "[Ares-Null, The Ash-Forged]": "Treats his divine whispers like a bad migraine.",
      "Gideon Hale": "Free fuel and a hot meal anytime."
    }
  },
  {
    id: "admiral-halsey-briggs",
    name: "Grand Admiral Halsey Briggs",
    title: "Commander of the Free Flotilla",
    species: "Human",
    age: 59,
    faction: "The Free Flotilla (Rust-Armada & Buoy-Depots)",
    region: "Texas & The Gulf Coast",
    location: "Flagship USS Resolute",
    childIds: ["kora-briggs"],
    abilities: ["Broadside Command", "Iron Hull", "Naval Officer's Sidearm"],
    personality: "Stern, methodical wartime naval commander.",
    history: [
      "Lashed Navy destroyers and civilian boats together during the Galveston tidal surge."
    ],
    opinions: {
      "Gideon Hale": "Permanent docking rights at every Buoy-Depot."
    }
  },
  {
    id: "high-tide-lord-vaelis",
    name: "High Tide-Lord Vaelis",
    title: "Sovereign of the Drowned Court",
    species: "Merfolk",
    age: 180,
    faction: "The Drowned Sovereignty",
    region: "Texas & The Gulf Coast",
    location: "Flooded Houston Ship Channel",
    abilities: ["Crushing Current", "Abyssal Pressure", "Tide-Call"],
    personality: "Cold, imperial, building Thalassor's Descent Anchor.",
    history: [
      "Claimed the flooded Gulf skyscrapers after the coastal Rift opened."
    ],
    opinions: {
      "Gideon Hale": "Furious that Gideon stepped into his submerged throne room unannounced."
    }
  },
  {
    id: "high-thane-brokk",
    name: "High Thane Brokk Iron-Brow",
    title: "Sovereign of the Deep-Hold Clans",
    species: "Dwarf",
    age: 165,
    faction: "The Deep-Hold Clans & Hollow Legion",
    region: "The Rockies & Pacific Northwest",
    location: "Deep-Hold Main Gate",
    abilities: ["Anvil-Breaker", "Earth-Sense", "Master-Smith"],
    personality: "Stubborn, proud, brutally practical.",
    history: [
      "Sealed the mountain gates and forged the continent's finest mana-steel."
    ],
    opinions: {
      "Gideon Hale": "Believes the Primordial rumor because his runes went dead cold when Gideon walked in."
    }
  },
  {
    id: "director-julian-cross",
    name: "Director Julian Cross",
    title: "Head of Aegis-Silicon Consortium",
    species: "Human",
    age: 46,
    faction: "Aegis-Silicon Consortium",
    region: "California (The Scar & Ash Wastes)",
    location: "Bay Area Vaults",
    childIds: ["leo-cross"],
    abilities: ["Gravity-Harness Rig", "Drone-Swarm Link", "Cold Calculus"],
    personality: "Smooth, corporate, utterly amoral.",
    history: [
      "Strip-mines Reality Shards from the San Andreas Scar."
    ],
    opinions: {
      "Gideon Hale": "Pays delivery fees on time after Gideon effortlessly disabled his drone grid."
    }
  },
  {
    id: "chancellor-marek",
    name: "Chancellor Marek",
    title: "Principal of Zero-Mile Academy",
    species: "Transcendent-Touched Human",
    age: 55,
    faction: "Station Zero & The Neutral Council",
    region: "Station Zero (Dead-Center Crossing)",
    location: "Zero-Mile Academy",
    abilities: ["Equalizer Field (dampens noble/divine buffs)", "Tactical Read", "Staff-Mastery"],
    personality: "Quiet, scarred, impossible to bribe.",
    history: [
      "Saved from a Devilgod's soul-lien by an unmarked brass coin from Employee #01."
    ],
    opinions: {
      "Gideon Hale": "Always clears the sparring yard when Gideon drops in to guest lecture."
    }
  },
  {
    id: "general-evelyn-vance-cole",
    name: "General Evelyn Vance-Cole",
    title: "Security & Logistics Chief — Station Zero",
    species: "Human",
    age: 61,
    faction: "Station Zero & The Neutral Council",
    region: "Station Zero (Dead-Center Crossing)",
    location: "The Switchboard",
    abilities: ["Supply-Line Sight", "Command Aura"],
    personality: "Blunt retired logistics general with zero tolerance for faction ego.",
    history: [
      "Gideon pulled her stranded convoy of 200 civilians out of a Rift-Fog dead zone in Week 1."
    ],
    opinions: {
      "Employee #01": "Executes every typed note signed —01 without debate."
    }
  }
];

export const STARTER_GLOBAL_NEWS = [
  {
    id: "news-1",
    headline: "SOLARI ANCHOR NEARS 50% — DESERT WATER-BARONIES BRACE",
    region: "The Solari Dominion (Southwest)",
    body: "Helios Spire's upper ring has been glowing white-gold since dawn. Aquifer Compact scouts report House Cinder-Vane patrols doubling along the Sun-Glass border.",
    time: "Day 14 · 08:00"
  },
  {
    id: "news-2",
    headline: "FLOTILLA SKIMMERS CLASH WITH MERFOLK NEAR HOUSTON CHANNEL",
    region: "Texas & The Gulf Coast",
    body: "Captain Mara Lin's fast-attack hydrofoils dropped rune-wired depth charges on a Drowned Sovereignty salvage barge. Big Mamma Celine has raised Leviathan alerts at the Ring of Cans.",
    time: "Day 14 · 10:00"
  },
  {
    id: "news-3",
    headline: "STATION ZERO PREPARES FOR DAY 20 ASH-MARKET JAMBOREE",
    region: "Station Zero (Dead-Center Crossing)",
    body: "General Vance-Cole confirms Texas fuel rigs and Rockies mana-steel haulers are already queuing outside the Brass Ring. Zero-Mile Academy's Crucible Gauntlet follows on Day 25.",
    time: "Day 14 · 12:00"
  }
];

export const STARTER_BOUNTIES = [
  {
    id: "b-1",
    target: "Captain Silas Vance (Broken-Keel Brotherhood)",
    issuer: "Iron Confederacy & Free Flotilla",
    reward: "400 Refined Mana Cores / 200 Gallons High-Octane Fuel",
    status: "Active"
  },
  {
    id: "b-2",
    target: "The Spore-Mother (Blight-Root Circle)",
    issuer: "Root-Warden Conservatory",
    reward: "Permanent Canopy Toll-Exemption + 250 Mana-Amber",
    status: "Active"
  },
  {
    id: "b-3",
    target: "The Angle-Prophet (Prism-Witnesses)",
    issuer: "Horizon-Edge Institute",
    reward: "3 Stabilized Reality Shards",
    status: "Active"
  }
];

export const STARTER_RANKINGS = [
  {
    rank: 0,
    name: "Gideon Hale (#02)",
    tier: "UNRANKED / ANOMALY",
    region: "Station Zero (Roaming)",
    powerNote: "Ceiling unmeasurable. Bypassed Fort Battery, Helios Spire, and Deep-Hold wards without mana-bleed.",
    trend: "—"
  },
  {
    rank: 1,
    name: "Sun-Regent Aurelius",
    tier: "S+ (Imperial Arch-Mage)",
    region: "The Solari Dominion",
    powerNote: "Sustained Helios Spire's levitation crystal single-handedly during the Crack.",
    trend: "—"
  },
  {
    rank: 2,
    name: "High Tide-Lord Vaelis",
    tier: "S+ (Abyssal Sovereign)",
    region: "Gulf Coast",
    powerNote: "Commands crushing pressure domes and Merfolk trench legions.",
    trend: "↑1"
  },
  {
    rank: 3,
    name: "High Lord Thaelen",
    tier: "S (Canopy Arch-Lord)",
    region: "Midwest Elderwood",
    powerNote: "Controls World-Seed canopy architecture across two states.",
    trend: "↓1"
  },
  {
    rank: 4,
    name: "High Thane Brokk Iron-Brow",
    tier: "S (Runic Sovereign)",
    region: "Rockies Deep-Hold",
    powerNote: "Geothermal warhammer master backed by Kael-Vorn.",
    trend: "—"
  },
  {
    rank: 5,
    name: "Lord Cassian",
    tier: "S- (Crimson Vessel)",
    region: "NYC (Concrete Rift)",
    powerNote: "Apex Vampire backed by Arch-Devilgod Malakor.",
    trend: "—"
  },
  {
    rank: 6,
    name: "High Paladin Seris",
    tier: "A+ (Valkyrie Commander)",
    region: "NYC (Central Park North)",
    powerNote: "Radiant Cleave specialist holding the line against Crimson Meridian.",
    trend: "—"
  },
  {
    rank: 7,
    name: "Marshal Wyatt Boone",
    tier: "A+ (Apex Hunter)",
    region: "Texas (Iron Confederacy)",
    powerNote: "Solo-killed an armored Bayou drake; courted by Ares-Null.",
    trend: "↑1"
  },
  {
    rank: 8,
    name: "Director Julian Cross",
    tier: "A+ (Tech-Lord)",
    region: "California (The Scar)",
    powerNote: "Reality-Shard gravity exosuit and neural drone swarm.",
    trend: "↓1"
  },
  {
    rank: 9,
    name: "Princess Solenne",
    tier: "A (Demigod Prodigy)",
    region: "The Solari Dominion",
    powerNote: "Fastest-rising combatant at the Crucible of Dawn.",
    trend: "↑2"
  }
];

export const STARTER_MORTAL_BOARD = [
  {
    id: "mb-1",
    author: "RigRat_90 (Texas)",
    tag: "Rankings",
    text: "Why is the Postman still listed as #0 UNRANKED? Saw him step onto Wyatt's war-rig at 60 mph and step right back off. Put him at #1 already.",
    time: "Day 14 · 09:15"
  },
  {
    id: "mb-2",
    author: "TunnelRunner_BK (NYC)",
    tag: "Rumor",
    text: "Don't ask questions about #02. Word from Grand Central is Malakor's own vampires cross the street when he walks by. Something old is watching that guy.",
    time: "Day 14 · 09:42"
  },
  {
    id: "mb-3",
    author: "Crucible_Tribute (Southwest)",
    tag: "Academy",
    text: "Anyone heading to Station Zero for the Day 25 Crucible Gauntlet? Word is Chancellor Marek's Equalizer Field strips noble buffs—can't wait to watch House Cinder-Vane kids eat dirt.",
    time: "Day 14 · 10:20"
  },
  {
    id: "mb-4",
    author: "Skimmer_Kora (Flotilla)",
    tag: "Trade",
    text: "Ring of Cans is paying double for waterproof mana-sealant before the Day 35 Regatta. Watch the south channel, Merfolk divers are thick today.",
    time: "Day 14 · 11:05"
  }
];

export function upgradeWorldWithLore(world) {
  const safe = world || {};
  return {
    ...safe,
    day: safe.day || 14,
    hour: typeof safe.hour === "number" ? safe.hour : 13,
    lastNewsHour: typeof safe.lastNewsHour === "number" ? safe.lastNewsHour : 12,
    lastRankingHour: typeof safe.lastRankingHour === "number" ? safe.lastRankingHour : 12,
    originMyth: safe.originMyth || ORIGIN_MYTH,
    realms: safe.realms?.length ? safe.realms : REALMS,
    gods: safe.gods?.length >= GOD_PROFILES.length ? safe.gods : GOD_PROFILES,
    cosmicLaws: safe.cosmicLaws?.length ? safe.cosmicLaws : COSMIC_LAWS,
    kingdomLaws: safe.kingdomLaws?.length ? safe.kingdomLaws : KINGDOM_LAWS,
    magicSchools: safe.magicSchools?.length ? safe.magicSchools : MAGIC_SCHOOLS,
    bestiary: safe.bestiary?.length ? safe.bestiary : BESTIARY,
    disasterPresets: safe.disasterPresets?.length ? safe.disasterPresets : DISASTER_PRESETS,
    calendar: safe.calendar?.length ? safe.calendar : CONTINENTAL_CALENDAR,
    languages: safe.languages?.length ? safe.languages : LANGUAGES,
    regions: safe.regions?.length ? safe.regions : REGIONS,
    factions: safe.factions?.length >= FACTIONS.length ? safe.factions : FACTIONS,
    npcs: safe.npcs?.length >= NOTABLE_NPCS.length ? safe.npcs : NOTABLE_NPCS,
    activeHazards: safe.activeHazards || [],
    boardPosts: safe.boardPosts?.length ? safe.boardPosts : STARTER_BOARD_POSTS,
    godDms: safe.godDms && Object.keys(safe.godDms).length ? safe.godDms : STARTER_GOD_DMS,
    globalNews: safe.globalNews?.length ? safe.globalNews : STARTER_GLOBAL_NEWS,
    bounties: safe.bounties?.length ? safe.bounties : STARTER_BOUNTIES,
    rankings: safe.rankings?.length ? safe.rankings : STARTER_RANKINGS,
    mortalBoard: safe.mortalBoard?.length ? safe.mortalBoard : STARTER_MORTAL_BOARD,
    chronicle: safe.chronicle || [
      "Day 14: Station Zero prepares for the Day 20 Ash-Market Jamboree while Sol-Invictus's Solar Anchor nears 50%."
    ]
  };
}
