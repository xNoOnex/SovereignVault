export const ORIGIN_MYTH =
  "Before any realm or system existed, there was only The Quiet—undivided stillness with no time, no distance, and no noise. When The First Word (Creation) shattered that stillness, reality began moving. Three fragments of the original void refused to dissolve and became the Primordials: [The Quiet Before the First Word] (Silence & Severance), [The Unwritten Horizon] (Distance & Space), and [The Hollow Loom] (Unmade Fate). Overgods and Standard Gods crystallized later from cosmic laws and worship. Devilgods broke away in the Schism of Debt. Chaos Gods are scar tissue from dead worlds. Outer Gods press in from outside creation's shell. Undergods and Transcendents are bottom-feeders and rebels who stole divinity without permission.";

export const REALMS = [
  {
    id: "pre-word-void",
    name: "The Pre-Word Void (The First Silence)",
    rulers: "Primordial Gods",
    description:
      "A monochrome expanse outside time where the three Primordials reside. Lesser gods cannot enter without being invited or pulled in."
  },
  {
    id: "high-firmament",
    name: "The High Firmament (The God Realm)",
    rulers: "Overgods & Standard Gods",
    description:
      "A layered celestial expanse of floating marble citadels, burning miniature suns, and gilded thrones where the Gilded Pantheon wages cold wars."
  },
  {
    id: "red-ledger",
    name: "The Red Ledger (The Abyssal Exchange)",
    rulers: "Devilgods",
    description:
      "A sprawling obsidian bazaar suspended over a pit of burning contracts, ruled by Devilgods who trade desperation for power."
  },
  {
    id: "fractured-drift",
    name: "The Fractured Drift (The Unbound Maelstrom)",
    rulers: "Chaos Gods",
    description:
      "A shifting storm of broken worlds, floating debris, and half-formed physics where Chaos Gods sabotage divine order."
  },
  {
    id: "far-rim",
    name: "The Far Rim",
    rulers: "Outer Gods",
    description:
      "The cold, alien edge outside reality's shell where Outer Gods peer inward through dimensional cracks."
  },
  {
    id: "under-weave",
    name: "The Under-Weave",
    rulers: "Undergods & Transcendents",
    description:
      "The grimy shadow-layer pressed directly against mortal Earth—subways, alleys, and ruins—where minor gods and rebels survive."
  }
];

export const GOD_PROFILES = [
  {
    id: "quiet-before-first-word",
    name: "[The Quiet Before the First Word]",
    tier: "Primordial God",
    domain: "Silence & Severance",
    realm: "The Pre-Word Void",
    descentStance: "Reclusive Observer",
    descentProgress: 0,
    isPlayer: true,
    sanctuary: {
      name: "The Still Room",
      description:
        "A monochrome expanse where dust hangs frozen in mid-air and sound dies unless you permit it. Time does not pass here."
    },
    backstory:
      "The eldest Primordial—the leftover stillness that remembers when nothing existed. Centuries ago, you severed one of Sol-Invictus's favored realms in half without saying a word; he has been terrified of you ever since.",
    skills: ["Absolute Silence", "Sever Fate", "Time-Pause Pull", "Nullify Scrying"],
    history: [
      "Severed one of Sol-Invictus's favored realms in half centuries ago.",
      "Applied ten seconds of Silence and Severance over Station Zero in Week 2, snapping Solari and Crimson Meridian divine links."
    ],
    opinions: {
      "Gideon Hale": "Primary mortal anchor. Sharp, quiet, and useful without begging for power.",
      "[Sol-Invictus]": "Loud, expansionist, and still nervous about his severed realm."
    }
  },
  {
    id: "unwritten-horizon",
    name: "[The Unwritten Horizon]",
    tier: "Primordial God",
    domain: "Distance & Space",
    realm: "The Pre-Word Void",
    descentStance: "Indifferent",
    descentProgress: 0,
    sanctuary: {
      name: "The Endless Mile",
      description:
        "An infinite flat salt plain under a blank sky where walking forward never brings you closer to anything unless it wills it."
    },
    backstory:
      "Ancient and half-asleep. The Great Expansion that stretched the US happened mostly because it shifted slightly when the Rift opened. Treats you as an equal; ignores everyone else.",
    skills: ["Spatial Stretch", "Absolute Distance", "Horizon Lock"],
    history: [
      "Shifted slightly during the Great Crack, stretching North America's geography.",
      "Noticed Gideon Hale folding space without mana-bleed."
    ],
    opinions: {
      "[The Quiet Before the First Word]": "Eldest peer. The only entity worth speaking to.",
      "Gideon Hale": "Mildly curious how a mortal folds space so cleanly—suspects #01 uses a shard of its domain."
    }
  },
  {
    id: "hollow-loom",
    name: "[The Hollow Loom]",
    tier: "Primordial God",
    domain: "Unmade Fate",
    realm: "The Pre-Word Void",
    descentStance: "Indifferent",
    descentProgress: 0,
    sanctuary: {
      name: "The Uncut Spindle",
      description:
        "A dark cavern of silver threads that snap before they can form a future."
    },
    backstory:
      "The Primordial of paths never taken. Mildly annoyed at you for severing threads it was still deciding whether to weave, though it respects your seniority.",
    skills: ["Unweave Destiny", "Null Prophecy", "Dead-End Thread"],
    history: [
      "Watched countless mortal futures snap off during the Great Crack."
    ],
    opinions: {
      "[The Quiet Before the First Word]": "Respects seniority, annoyed when threads are cut early.",
      "Gideon Hale": "His thread is unreadable—completely blank."
    }
  },
  {
    id: "sol-invictus",
    name: "[Sol-Invictus]",
    tier: "Overgod",
    domain: "Sun & Dominion",
    realm: "The High Firmament",
    descentStance: "Actively Descending",
    descentProgress: 45,
    sanctuary: {
      name: "The Zenith Crucible",
      description:
        "A blinding palace of white gold and orbiting miniature suns in the High Firmament."
    },
    backstory:
      "Arrogant, expansionist leader of the Gilded Pantheon. Bitter enemy of Malakor and The Laughing Static. Having the Solari Dominion build a massive Solar Anchor atop Helios Spire in Arizona so he can physically step onto Earth and annex the continent.",
    skills: ["Solar Decree", "Imperial Mandate", "Sun-Forged Avatar"],
    history: [
      "Lost a favored realm to [The Quiet Before the First Word] centuries ago.",
      "Ordered Sun-Regent Aurelius to construct the Solar Anchor in Arizona.",
      "Had his scrying links snapped during the Ten-Second Silence at Station Zero."
    ],
    opinions: {
      "[The Quiet Before the First Word]": "Deeply terrified of your return; tries to mask it with bluster.",
      "Gideon Hale": "Convinced #01 is a rival Overgod running an espionage network; the Primordial rumor makes him twitchy.",
      "[The Laughing Static]": "Sworn enemy; wants to burn its Dead Channel to ash."
    }
  },
  {
    id: "vaelora",
    name: "[Vaelora, Lady of the Iron Scales]",
    tier: "Overgod",
    domain: "Law & Tribute",
    realm: "The High Firmament",
    descentStance: "Watching",
    descentProgress: 10,
    sanctuary: {
      name: "The Ledger Vault",
      description:
        "A colossal marble courtroom where every breath is weighed on iron scales."
    },
    backstory:
      "Sol-Invictus's uneasy ally and rival in the Gilded Pantheon. Secretly despises his arrogance and trades backchannel intel with Malakor to keep Sol from monopolizing Earth.",
    skills: ["Binding Tithe", "Absolute Balance", "Court of Iron"],
    history: [
      "Quietly leaked Solari caravan routes to keep Sol-Invictus's descent behind schedule."
    ],
    opinions: {
      "[Sol-Invictus]": "Arrogant liability who will provoke a Primordial if unchecked.",
      "[Arch-Devilgod Malakor]": "Useful backchannel trading partner."
    }
  },
  {
    id: "thalassor",
    name: "[Thalassor, The Drowned Crown]",
    tier: "Overgod",
    domain: "Depths & Pressure",
    realm: "The High Firmament",
    descentStance: "Actively Descending",
    descentProgress: 40,
    sanctuary: {
      name: "The Abyssal Trench",
      description:
        "A sunken cathedral of black coral under crushing water pressure."
    },
    backstory:
      "Rules the Gulf Coast's Drowned Sovereignty. Quietly racing Sol-Invictus to claim Earth's coastlines by having High Tide-Lord Vaelis build a submerged Descent Anchor in the flooded Houston Ship Channel.",
    skills: ["Crushing Abyss", "Tidal Mandate", "Leviathan Call"],
    history: [
      "Claimed the flooded Gulf Coast after the Galveston Rift opened."
    ],
    opinions: {
      "[Sol-Invictus]": "Rival in the race to descend first.",
      "Grand Admiral Halsey Briggs": "Annoying dry-lander refusing to sink."
    }
  },
  {
    id: "ares-null",
    name: "[Ares-Null, The Ash-Forged]",
    tier: "Standard God",
    domain: "War & Attrition",
    realm: "The High Firmament",
    descentStance: "Seeking a Champion",
    descentProgress: 20,
    sanctuary: {
      name: "The Trench of Glass",
      description:
        "An endless, rain-soaked battlefield of shattered blades and burning trenches."
    },
    backstory:
      "Demoted by Sol-Invictus for favoring ugly attrition over 'glorious' conquest. Respects mortals who survive dirty fights and has his eye on Marshal Wyatt Boone in Texas's Iron Confederacy.",
    skills: ["Iron Endurance", "Siege-Breaker", "Blood-Price Valor"],
    history: [
      "Demoted by Sol-Invictus before the Great Crack.",
      "Began whispering to Marshal Wyatt Boone in Texas."
    ],
    opinions: {
      "Marshal Wyatt Boone": "Prime champion material, even if he ignores divine whispers.",
      "[Sol-Invictus]": "Gilded coward who hates real mud."
    }
  },
  {
    id: "kael-vorn",
    name: "[Kael-Vorn, The Iron Anvil]",
    tier: "Standard God",
    domain: "Forge & Steel",
    realm: "The High Firmament",
    descentStance: "Watching",
    descentProgress: 15,
    sanctuary: {
      name: "The Molten Foundry",
      description:
        "An endless cavern of ringing hammers and white-hot rivers of ore."
    },
    backstory:
      "Patron of the Rockies' Deep-Hold Clans. Respects craftsmanship, endurance, and honest work; despises Sol-Invictus's gilded vanity.",
    skills: ["Runic Temper", "Geothermal Surge", "Unbreakable Alloy"],
    history: [
      "Guided the Deep-Hold Clans' subterranean holds into the expanded Rockies."
    ],
    opinions: {
      "High Thane Brokk Iron-Brow": "Dependable, stubborn, and keeps the forges hot.",
      "Gideon Hale": "Respects a craftsman who does his job without bragging."
    }
  },
  {
    id: "nyxara",
    name: "[Nyxara, The Canopy Huntress]",
    tier: "Standard God",
    domain: "Beasts & Territory",
    realm: "The High Firmament",
    descentStance: "Seeking a Champion",
    descentProgress: 25,
    sanctuary: {
      name: "The Moonlit Bough",
      description:
        "A single colossal tree whose branches hold an eternal night forest."
    },
    backstory:
      "Backs the Midwest Elderwood Courts and Beastkin packs. Cold, territorial, and views human concrete cities as weeds. Currently courting Pack-Alpha Fenrik as her champion.",
    skills: ["Apex Hunt", "Canopy Veil", "Primal Dominion"],
    history: [
      "Blessed the World-Seed roots that swallowed Kansas and Nebraska."
    ],
    opinions: {
      "Pack-Alpha Fenrik": "Worthy predator.",
      "[The Rot-Weaver]": "Vermin infecting her forest."
    }
  },
  {
    id: "malakor",
    name: "[Arch-Devilgod Malakor]",
    tier: "Devilgod",
    domain: "Contracts & Debt",
    realm: "The Red Ledger",
    descentStance: "Preparing a Vessel",
    descentProgress: 35,
    sanctuary: {
      name: "The Obsidian Counting-House",
      description:
        "A quiet, candlelit study of black marble where thousands of floating soul-contracts burn slowly in glass jars."
    },
    backstory:
      "Smooth, predatory architect of the Schism of Debt. Refuses to waste power forcing a raw descent—instead grooming Lord Cassian in NYC as a physical vessel. Treats you with extreme politeness.",
    skills: ["Soul-Lien", "Foreclose Flesh", "Fine-Print Reality"],
    history: [
      "Led the Schism of Debt away from the Gilded Pantheon.",
      "Strictly forbade Lord Cassian from touching Gideon Hale after the Ten-Second Silence."
    ],
    opinions: {
      "[The Quiet Before the First Word]": "Absolute caution. Never offer a Primordial a deal.",
      "Gideon Hale": "Do not touch. Not worth gambling on the Primordial rumor.",
      "[Vespera, The Crimson Ledger]": "Ambitious subordinate trying to outpace his descent."
    }
  },
  {
    id: "vespera",
    name: "[Vespera, The Crimson Ledger]",
    tier: "Devilgod",
    domain: "Blood & Desire",
    realm: "The Red Ledger",
    descentStance: "Preparing a Vessel",
    descentProgress: 25,
    sanctuary: {
      name: "The Velvet Slaughterhouse",
      description:
        "An opulent, blood-lit opera hall where the audience is made of bound debtors."
    },
    backstory:
      "Malakor's lieutenant and rival. Secretly funneling power to Sovereign Carmilla Vance and The Velvet Syndicate in California's Scar to outpace Malakor's descent.",
    skills: ["Crimson Pact", "Sanguine Puppetry", "Debt of Flesh"],
    history: [
      "Flooded ruined Los Angeles with survival contracts after the Great Crack."
    ],
    opinions: {
      "[Arch-Devilgod Malakor]": "Too cautious; she intends to beat him to Earth.",
      "Gideon Hale": "Warned Carmilla to stay away from his shadow."
    }
  },
  {
    id: "vexis",
    name: "[Vexis, The Oath-Eater]",
    tier: "Devilgod",
    domain: "Broken Promises",
    realm: "The Red Ledger",
    descentStance: "Indifferent",
    descentProgress: 10,
    sanctuary: {
      name: "The Hall of Split Tongues",
      description:
        "A library of shattered wax seals and whispering iron cages."
    },
    backstory:
      "Malakor's rival in the Abyssal Exchange. Feeds on traitors and broken treaties; backs the Broken-Keel river pirates in the Gulf just to watch alliances collapse.",
    skills: ["Oath-Break", "Treason's Edge", "Shatter Truce"],
    history: [
      "Sponsored Captain Silas Vance to sabotage Texas–Flotilla trade routes."
    ],
    opinions: {
      "[Arch-Devilgod Malakor]": "Boring bureaucrat.",
      "Gideon Hale": "Annoyingly honest—zero broken promises to feed on."
    }
  },
  {
    id: "laughing-static",
    name: "[The Laughing Static]",
    tier: "Chaos God",
    domain: "Entropy & Interference",
    realm: "The Fractured Drift",
    descentStance: "Couldn't Care Less",
    descentProgress: 0,
    sanctuary: {
      name: "The Dead Channel",
      description:
        "A floating cluster of shattered TV screens, upside-down rooms, and looping radio static."
    },
    backstory:
      "Born from a dead technological world Sol-Invictus tried to conquer. Zero interest in descending or ruling—treats Earth like a live comedy show and sabotages Sol-Invictus's anchors just to watch him rage.",
    skills: ["Signal Hijack", "Wild Mana Surge", "Rule-Break"],
    history: [
      "Actively spreads fake Primordial sightings around Gideon just to make Sol-Invictus paranoid."
    ],
    opinions: {
      "[Sol-Invictus]": "Favorite punching bag.",
      "[The Quiet Before the First Word]": "Hilarious when you actually post, terrifying when you go quiet."
    }
  },
  {
    id: "rot-weaver",
    name: "[The Rot-Weaver]",
    tier: "Chaos God",
    domain: "Mutation & Decay",
    realm: "The Fractured Drift",
    descentStance: "Couldn't Care Less",
    descentProgress: 0,
    sanctuary: {
      name: "The Blooming Mire",
      description:
        "A colossal greenhouse of pulsing flesh-vines and mutated flora."
    },
    backstory:
      "Responsible for half the mutated wildlife in the US (Ash-Hounds, Subway Stalkers). Zero interest in politics; just wants to see what evolves.",
    skills: ["Forced Evolution", "Blight Bloom", "Flesh-Graft"],
    history: [
      "Seeded dimensional rot along the southern edge of the Midwest Elderwood."
    ],
    opinions: {
      "[Nyxara, The Canopy Huntress]": "Too picky about which beasts belong in her woods."
    }
  },
  {
    id: "unblinking-rift",
    name: "[The Unblinking Rift]",
    tier: "Outer God",
    domain: "Alien Geometry",
    realm: "The Far Rim",
    descentStance: "Bleeding Through",
    descentProgress: 50,
    sanctuary: {
      name: "The Folded Glass",
      description:
        "A prism outside reality where angles don't add up and looking too long bleeds the eyes."
    },
    backstory:
      "Not descending out of ambition—simply pressing against California's Scar like a face against glass, warping gravity and minds wherever its gaze lands.",
    skills: ["Gravity Inversion", "Mind-Fracture", "Spatial Bleed"],
    history: [
      "Pressed against the San Andreas tear during the Great Crack, creating California's Scar."
    ],
    opinions: {
      "Mortals": "Curious moving shapes behind thin glass."
    }
  },
  {
    id: "saint-third-rail",
    name: "[Saint of the Third Rail]",
    tier: "Undergod",
    domain: "Subways & Grit",
    realm: "The Under-Weave",
    descentStance: "Semi-Manifested",
    descentProgress: 80,
    sanctuary: {
      name: "Platform Zero",
      description:
        "A dim, rattling 1970s NYC subway car eternally looping through a dark tunnel, smelling of ozone and wet concrete."
    },
    backstory:
      "Born from the collective desperation of NYC commuters and survivors. Cynical, territorial, and hates Overgods. Already flickers through Manhattan's tunnels as a physical phantom.",
    skills: ["Tunnel Blink", "Rust-Shield", "Street-Survivor's Luck"],
    history: [
      "Helped early Brass Rail crews survive Subway Stalker swarms."
    ],
    opinions: {
      "[Sol-Invictus]": "Overdressed tyrant.",
      "Gideon Hale": "Good kid. Always pays his fare."
    }
  },
  {
    id: "ash-mother",
    name: "[The Ash-Mother]",
    tier: "Undergod",
    domain: "Refugees & Burned Homes",
    realm: "The Under-Weave",
    descentStance: "Semi-Manifested",
    descentProgress: 75,
    sanctuary: {
      name: "The Warm Hearth",
      description:
        "A small, unbroken brick kitchen with a stove that never goes cold."
    },
    backstory:
      "Born from the 7.2 million lost during the Great Crack. Weak in combat, but fiercely protects orphaned children and shelters in the ruins—currently anchored near NYC's Bastion Institute.",
    skills: ["Hearth-Ward", "Deflect Rift-Fog", "Quiet Shelter"],
    history: [
      "Anchored herself near the Bastion Institute's boiler room to keep the students warm."
    ],
    opinions: {
      "Dean Arthur Pendelton": "A good man carrying too much weight.",
      "Gideon Hale": "Grateful for the water caches he leaves for refugees."
    }
  },
  {
    id: "blade-refused-heaven",
    name: "[Blade That Refused Heaven]",
    tier: "Transcendent",
    domain: "Defiance & Steel",
    realm: "The Under-Weave",
    descentStance: "Wandering",
    descentProgress: 15,
    sanctuary: {
      name: "The Unbent Anvil",
      description:
        "A windswept mountain peak littered with broken divine chains."
    },
    backstory:
      "A mortal warrior from a conquered realm who killed an Overgod's emissary and stole enough divinity to survive. Refuses all pantheons; quietly respects Gideon Hale's competence.",
    skills: ["God-Slayer's Edge", "Sever Blessing", "Unbreakable Will"],
    history: [
      "Slew an emissary of the Gilded Pantheon to steal a spark of divinity."
    ],
    opinions: {
      "Gideon Hale": "Walks into warlord strongholds alone without begging a god. Respect.",
      "[Sol-Invictus]": "Next on the list if he ever steps onto Earth."
    }
  }
];

export const STARTER_BOARD_POSTS = [
  {
    id: "cb-1",
    author: "[Sol-Invictus]",
    tier: "Overgod",
    text: "The Solar Anchor atop Helios Spire nears half-completion. When I step onto this stretched dirt, the squatter camps and petty syndicates will kneel.",
    time: "Day 14 · 08:00"
  },
  {
    id: "cb-2",
    author: "[The Laughing Static]",
    tier: "Chaos God",
    text: "Careful, Flashlight. Last time your legions marched near that Colorado plateau, somebody turned your audio off for ten seconds and your knights ran home crying.",
    time: "Day 14 · 08:04"
  },
  {
    id: "cb-3",
    author: "[Arch-Devilgod Malakor]",
    tier: "Devilgod",
    text: "A prudent reminder to all pantheons: my house has placed the human courier Gideon Hale on the untouchable ledger. Test the Primordial rumor at your own expense.",
    time: "Day 14 · 08:11"
  },
  {
    id: "cb-4",
    author: "[Saint of the Third Rail]",
    tier: "Undergod",
    text: "Overgods arguing about real estate while the subways flood. Let the postman do his job and keep your gilded boots out of Manhattan.",
    time: "Day 14 · 08:15"
  }
];

export const STARTER_GOD_DMS = {
  "arch-devilgod-malakor": [
    {
      id: "dm-1",
      sender: "[Arch-Devilgod Malakor]",
      text: "My respects, Eldest. I have instructed my vessel in Manhattan not to interfere with your courier or his neutral plateau. Should any of my debtors forget their manners, merely say the word.",
      time: "Day 14 · 09:00"
    }
  ],
  "laughing-static": [
    {
      id: "dm-2",
      sender: "[The Laughing Static]",
      text: "Hey Quiet! Tell me that Ten-Second Silence wasn't you. Sol-Invictus has been pacing his golden palace for a week checking under his bed.",
      time: "Day 14 · 09:30"
    }
  ]
};
