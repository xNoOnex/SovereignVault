export const COSMIC_LAWS = [
  {
    id: "equivalent-bleed",
    name: "Law of Equivalent Bleed",
    scope: "Global",
    description:
      "Heavy magic tears local reality. Casting high-tier spells inside dense cities attracts Mana-Leeches or triggers localized Rift-Fog."
  },
  {
    id: "binding-oaths",
    name: "Law of Binding Oaths",
    scope: "Global",
    description:
      "Spoken contracts backed by Demons, Devilgods, or High Aethel runes are physically enforced by Dimensional Energy—breaking one carries real physical backlash."
  },
  {
    id: "descent-tax",
    name: "Law of Descent Tax",
    scope: "Cosmic",
    description:
      "The stronger a god is, the harder it is to step onto Earth without a vessel or anchor. Primordials cannot physically descend without flattening an entire state."
  }
];

export const KINGDOM_LAWS = [
  {
    id: "law-frcc",
    region: "The Concrete Rift (NYC)",
    faction: "FRCC (The Grid)",
    rule: "Unregistered magic is a shoot-on-sight felony. All Mana Cores are federal property."
  },
  {
    id: "law-brass-rail",
    region: "The Concrete Rift (NYC)",
    faction: "The Brass Rail",
    rule: "No blood on the platforms. Fighting inside Grand Central Black Market means permanent exile into the lower Stalker tunnels."
  },
  {
    id: "law-solari",
    region: "The Solari Dominion (Southwest)",
    faction: "Solari Dominion",
    rule: "Mandatory Sun-Tithe (10% of water or Mana Cores, plus Tribute-Students). Speaking against Helios Spire is heresy, punishable by exposure in the Sun-Glass Wastes."
  },
  {
    id: "law-sylvan",
    region: "The Sylvan Courts (Midwest)",
    faction: "Dawn & Umbral Courts",
    rule: "Cold iron weapons are banned beneath the Elderwood canopy. Trespassers without a paid sap Toll-Mark are hunted on sight."
  },
  {
    id: "law-texas",
    region: "Texas & Gulf Coast",
    faction: "The Iron Confederacy",
    rule: "What you kill, you keep. Salvage rights belong strictly to whoever lands the killing blow."
  },
  {
    id: "law-flotilla",
    region: "Texas & Gulf Coast",
    faction: "The Free Flotilla",
    rule: "Salvage Code: 15% Admiralty fuel tax on deep-water hauls. No firing deck guns within 500 yards of a Buoy-Depot—violators are towed into Leviathan grounds."
  },
  {
    id: "law-rockies",
    region: "Rockies & PNW",
    faction: "Deep-Hold Clans",
    rule: "Surface politics stop at the mountain gates. Drawing a weapon inside a Hold forfeits your gear; stealing mana-steel costs a hand."
  },
  {
    id: "law-seattle",
    region: "Rockies & PNW",
    faction: "Iron-Lung Enclaves (Seattle)",
    rule: "The Boiler Law: Hoarding fuel or sabotaging a thermal generator is an immediate exile sentence into the White Silence without winter gear."
  },
  {
    id: "law-silicon",
    region: "California (The Scar)",
    faction: "Aegis-Silicon Consortium",
    rule: "The Shard Law: Any Reality Shard found within five miles of a corporate bunker is Consortium property; unregistered possession means forced labor in the Ash-Mines."
  },
  {
    id: "law-glass-walkers",
    region: "California (The Scar)",
    faction: "The Glass-Walkers",
    rule: "The Tether Rule: Never cut another driver's winch-line during a gravity quake. Violators are left unanchored in the open Scar."
  },
  {
    id: "law-station-zero",
    region: "Station Zero (Dead-Center Crossing)",
    faction: "The Neutral Council",
    rule: "The Brass-Stake Rule: No faction banners, noble rank, or divine recruitment inside the five-mile ring. Starting a lethal fight results in permanent exile from all Neutral Waystations."
  }
];

export const MAGIC_SCHOOLS = [
  {
    id: "spatial",
    name: "Spatial Magic",
    cost: "Severe spatial disorientation, vertigo, or nosebleeds if overused.",
    spells: [
      { name: "Fold-Step", tier: "Low", effect: "Short-range blink across a room or street." },
      { name: "Horizon Anchor", tier: "High", effect: "Long-range jump to a memorized physical coordinate." },
      { name: "Severance Cut", tier: "Apex", effect: "Slices space itself to bypass armor and wards." }
    ]
  },
  {
    id: "blood-abyssal",
    name: "Blood & Abyssal Magic",
    cost: "Consumes the caster's own blood, vitality, or binds them to a Devilgod ledger.",
    spells: [
      { name: "Crimson Lash", tier: "Mid", effect: "Pressurized whip of hardened blood that shears Kevlar." },
      { name: "Soul-Lien", tier: "High", effect: "Stamps a binding debt mark that enforces spoken contracts." },
      { name: "Scry-Blood", tier: "Mid", effect: "Tracks a target's direction using a drop of their blood." }
    ]
  },
  {
    id: "solar-divine",
    name: "Solar & Divine Magic",
    cost: "Extreme dehydration, heat exhaustion, or minor burns on the caster's forearms.",
    spells: [
      { name: "Helios Lance", tier: "High", effect: "Blinding spear of concentrated solar mana." },
      { name: "Aegis Ward", tier: "Mid", effect: "Translucent shield that blocks gunfire and dark magic." },
      { name: "Purge Corruption", tier: "Mid", effect: "Burns away blood-curses, venom, and Rift-taint." }
    ]
  },
  {
    id: "runic-tech",
    name: "Runic & Tech-Weave",
    cost: "Burns through physical Mana Cores and rapidly overheats pre-Crack wiring.",
    spells: [
      { name: "Mana-Overclock", tier: "Low", effect: "Supercharges firearms, vehicles, or radios." },
      { name: "EMP Ward", tier: "Mid", effect: "Shields electronics from Rift static and Chaos interference." },
      { name: "Trap-Sigil", tier: "Mid", effect: "Etches a pressure-triggered shock or blast rune onto steel." }
    ]
  },
  {
    id: "primal-nature",
    name: "Primal & Nature Magic",
    cost: "Heavy physical fatigue and temporary feral instincts.",
    spells: [
      { name: "Thorn-Snare", tier: "Low", effect: "Erupts barbed vines or roots to lock down charging targets." },
      { name: "Beast-Shift", tier: "High", effect: "Partial or full transformation into an apex predator form." },
      { name: "Canopy Veil", tier: "Mid", effect: "Masks scent, body heat, and movement beneath foliage." }
    ]
  }
];

export const BESTIARY = [
  {
    id: "ash-hound",
    name: "Ash-Hound",
    region: "Wastelands / Southwest / Plains",
    threat: "Low-Mid",
    notes: "Pack-hunting mutated canines with heat-resistant hides that stalk Rift-Fog edges."
  },
  {
    id: "subway-stalker",
    name: "Subway Stalker",
    region: "The Concrete Rift (NYC)",
    threat: "Mid-High",
    notes: "Blind, pale tunnel predators that hunt by echo and drop silently from subway ceilings."
  },
  {
    id: "glass-viper",
    name: "Glass-Viper",
    region: "The Solari Dominion (Southwest)",
    threat: "Mid",
    notes: "Translucent desert serpents that burrow into obsidian dunes; venom crystallizes blood."
  },
  {
    id: "timber-golem",
    name: "Timber-Golem",
    region: "The Sylvan Courts (Midwest)",
    threat: "High",
    notes: "Massive living siege-beasts awakened from fallen Elderwood trunks by Druids."
  },
  {
    id: "abyssal-leviathan",
    name: "Abyssal Leviathan",
    region: "Texas & Gulf Coast",
    threat: "Apex",
    notes: "Submerged skyscraper-sized sea monsters that capsize unescorted salvage barges."
  },
  {
    id: "rift-drake",
    name: "Rift-Drake",
    region: "Rockies & PNW",
    threat: "High",
    notes: "Frost-adapted winged predators nesting in high mountain passes; hunt supply caravans."
  },
  {
    id: "mana-leech",
    name: "Mana-Leech",
    region: "Global (High-Magic Zones)",
    threat: "Mid",
    notes: "Floating, translucent parasites drawn to heavy spellcasting; drain Mana Cores dry."
  }
];

export const DISASTER_PRESETS = [
  {
    id: "mana-storm",
    name: "Category 4 Mana Storm",
    type: "Weather",
    effect: "Violet lightning scrambles radios, overcharges exposed Mana Cores, and forces airships down."
  },
  {
    id: "rift-fog",
    name: "Dense Rift-Fog Surge",
    type: "Hazard",
    effect: "Visibility drops to five feet; spatial sense warps and Subway Stalkers or Ash-Hounds move freely."
  },
  {
    id: "gravity-quake",
    name: "Gravity Inversion Quake",
    type: "Anomaly",
    effect: "Unanchored vehicles and debris lift 30 feet into the air for several minutes before slamming down."
  },
  {
    id: "beast-stampede",
    name: "Mutant Pack Stampede",
    type: "Beasts",
    effect: "A frenzied wave of local predators floods the highways, forcing rival factions into temporary ceasefires."
  },
  {
    id: "solar-flare",
    name: "Sol-Invictus Flare Pulse",
    type: "Divine",
    effect: "The sky burns white-gold for ten minutes; water evaporates rapidly and Solari mages surge in strength."
  }
];

export const CONTINENTAL_CALENDAR = [
  {
    id: "ash-market",
    name: "The Ash-Market & Caravan Jamboree",
    location: "Station Zero (Dead-Center Crossing)",
    startDay: 20,
    intervalDays: 30,
    durationDays: 3,
    description:
      "Continental trade festival inside the Brass Ring. Texas rigs, Arizona water-trucks, and Rockies mana-steel haulers gather for auctions, non-lethal brawling pits, and rumor exchanges."
  },
  {
    id: "crucible-gauntlet",
    name: "The Crucible Gauntlet (Inter-Academy Test)",
    location: "Station Zero / Zero-Mile Academy",
    startDay: 25,
    intervalDays: 45,
    durationDays: 2,
    description:
      "Joint field-exam for delegations from all 7 continental academies. Mixed-region squads are dropped outside the Brass Stakes for 24 hours; Gideon Hale occasionally acts as an unannounced hunter."
  },
  {
    id: "iron-mile-trials",
    name: "The Iron-Mile Trials",
    location: "Station Zero Outer Flats",
    startDay: 30,
    intervalDays: 60,
    durationDays: 3,
    description:
      "The biggest combat and engineering tournament on the continent. 1v1 Unrestricted Duels (divine buffs dampened), Heavy Rig/Skimmer showdowns, and the Blind-Fold Run."
  },
  {
    id: "flotilla-regatta",
    name: "The Flotilla Regatta & Salvage Cup",
    location: "Gulf Coast (Ring of Cans Buoy-Depot)",
    startDay: 35,
    intervalDays: 40,
    durationDays: 2,
    description:
      "High-speed Skimmer race and deep-dive salvage competition hosted by Big Mamma Celine. Crews race to pull pre-Crack tech out of flooded Houston without waking a Leviathan."
  },
  {
    id: "great-forge-lighting",
    name: "The Great Forge-Lighting",
    location: "Rockies (Deep-Hold Outer Caverns)",
    startDay: 40,
    intervalDays: 50,
    durationDays: 2,
    description:
      "High Thane Brokk opens the outer caverns to surface guests. Master smiths compete to forge the sharpest mana-steel blade in 12 hours."
  },
  {
    id: "silence-vigil",
    name: "The Silence Vigil",
    location: "Station Zero (The Quiet Square)",
    startDay: 45,
    intervalDays: 90,
    durationDays: 1,
    description:
      "Marks the anniversary of the Ten-Second Silence. At sundown, every generator, radio, and forge inside the Brass Ring shuts down for ten minutes of total stillness."
  }
];
