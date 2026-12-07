// Auto-generado por scripts/sync-dota-data.mjs desde la API pública de OpenDota.
// NO editar a mano. Re-sincroniza con: node scripts/sync-dota-data.mjs
// Última sync: 2026-12-07
// Fuente: https://api.opendota.com (heroStats, matchups, itemPopularity).

export type Bracket =
  | "herald" | "guardian" | "crusader" | "archon" | "legend" | "ancient" | "divine";

export type HeroData = {
  id: string;
  numericId: number;
  name: string;
  shortName: string;
  primaryAttr: "str" | "agi" | "int" | "all";
  attackType: "Melee" | "Ranged";
  roles: string[];
  /** Winrate global 0-1 (todos los brackets pub). */
  overallWin: number;
  /** Winrate 0-1 por bracket. */
  winByBracket: Record<Bracket, number>;
  /** Partidas (picks) por bracket: señal de popularidad/meta. */
  pickByBracket: Record<Bracket, number>;
  /** Héroes a los que este héroe le gana (winrate real >= 0.52). */
  counters: string[];
  /** Héroes que le ganan a este héroe (winrate real <= 0.48). */
  weakAgainst: string[];
  /** Objetos de inicio reales más comprados. */
  startItems: string[];
  /** Objetos de mid game reales más comprados (primer core). */
  coreItems: string[];
};

export const HERO_DATA: readonly HeroData[] = [
  {
    "id": "abaddon",
    "numericId": 102,
    "name": "Abaddon",
    "shortName": "abaddon",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Carry",
      "Durable"
    ],
    "overallWin": 0.553,
    "winByBracket": {
      "herald": 0.535,
      "guardian": 0.555,
      "crusader": 0.56,
      "archon": 0.558,
      "legend": 0.553,
      "ancient": 0.55,
      "divine": 0.545
    },
    "pickByBracket": {
      "herald": 4430,
      "guardian": 17029,
      "crusader": 42644,
      "archon": 91837,
      "legend": 117661,
      "ancient": 78649,
      "divine": 58742
    },
    "counters": [
      "dark-willow",
      "void-spirit",
      "dragon-knight",
      "disruptor",
      "axe",
      "windranger"
    ],
    "weakAgainst": [
      "gyrocopter",
      "snapfire",
      "ember-spirit",
      "tiny",
      "ogre-magi",
      "tidehunter"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Magic Stick",
      "Faerie Fire",
      "Quelling Blade"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Staff of Wizardry",
      "Ogre Axe",
      "Point Booster",
      "Sacred Relic"
    ]
  },
  {
    "id": "alchemist",
    "numericId": 73,
    "name": "Alchemist",
    "shortName": "alchemist",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Support",
      "Durable",
      "Disabler",
      "Initiator",
      "Nuker"
    ],
    "overallWin": 0.476,
    "winByBracket": {
      "herald": 0.509,
      "guardian": 0.486,
      "crusader": 0.481,
      "archon": 0.471,
      "legend": 0.478,
      "ancient": 0.473,
      "divine": 0.469
    },
    "pickByBracket": {
      "herald": 2066,
      "guardian": 7207,
      "crusader": 15686,
      "archon": 26109,
      "legend": 26208,
      "ancient": 14841,
      "divine": 9112
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "ancient-apparition",
    "numericId": 68,
    "name": "Ancient Apparition",
    "shortName": "ancient_apparition",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.529,
    "winByBracket": {
      "herald": 0.529,
      "guardian": 0.536,
      "crusader": 0.535,
      "archon": 0.537,
      "legend": 0.53,
      "ancient": 0.52,
      "divine": 0.512
    },
    "pickByBracket": {
      "herald": 4678,
      "guardian": 18933,
      "crusader": 43178,
      "archon": 85123,
      "legend": 99688,
      "ancient": 60273,
      "divine": 42430
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "anti-mage",
    "numericId": 1,
    "name": "Anti-Mage",
    "shortName": "antimage",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.479,
    "winByBracket": {
      "herald": 0.488,
      "guardian": 0.487,
      "crusader": 0.486,
      "archon": 0.48,
      "legend": 0.478,
      "ancient": 0.475,
      "divine": 0.47
    },
    "pickByBracket": {
      "herald": 7381,
      "guardian": 26531,
      "crusader": 58113,
      "archon": 100482,
      "legend": 102123,
      "ancient": 55094,
      "divine": 36396
    },
    "counters": [
      "dark-willow",
      "rubick",
      "disruptor"
    ],
    "weakAgainst": [
      "skywrath-mage",
      "windranger",
      "storm-spirit",
      "ogre-magi"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Quelling Blade",
      "Magic Stick"
    ],
    "coreItems": [
      "Broadsword",
      "Blade of Alacrity",
      "Battle Fury",
      "Yasha",
      "Diadem"
    ]
  },
  {
    "id": "arc-warden",
    "numericId": 113,
    "name": "Arc Warden",
    "shortName": "arc_warden",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.515,
    "winByBracket": {
      "herald": 0.491,
      "guardian": 0.502,
      "crusader": 0.51,
      "archon": 0.516,
      "legend": 0.517,
      "ancient": 0.523,
      "divine": 0.515
    },
    "pickByBracket": {
      "herald": 3254,
      "guardian": 11646,
      "crusader": 25683,
      "archon": 40934,
      "legend": 38276,
      "ancient": 21077,
      "divine": 14428
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "axe",
    "numericId": 2,
    "name": "Axe",
    "shortName": "axe",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Durable",
      "Disabler",
      "Carry"
    ],
    "overallWin": 0.496,
    "winByBracket": {
      "herald": 0.516,
      "guardian": 0.512,
      "crusader": 0.51,
      "archon": 0.502,
      "legend": 0.49,
      "ancient": 0.482,
      "divine": 0.474
    },
    "pickByBracket": {
      "herald": 8319,
      "guardian": 29451,
      "crusader": 64907,
      "archon": 115706,
      "legend": 119421,
      "ancient": 64397,
      "divine": 38268
    },
    "counters": [
      "void-spirit",
      "venomancer",
      "techies",
      "bristleback",
      "viper",
      "silencer"
    ],
    "weakAgainst": [
      "bane",
      "monkey-king",
      "treant-protector",
      "abaddon",
      "keeper-of-the-light",
      "centaur-warrunner"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Ring of Protection",
      "Circlet",
      "Quelling Blade"
    ],
    "coreItems": [
      "Blink Dagger",
      "Ogre Axe",
      "Blade Mail",
      "Broadsword",
      "Mithril Hammer"
    ]
  },
  {
    "id": "bane",
    "numericId": 3,
    "name": "Bane",
    "shortName": "bane",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker",
      "Durable"
    ],
    "overallWin": 0.492,
    "winByBracket": {
      "herald": 0.473,
      "guardian": 0.472,
      "crusader": 0.48,
      "archon": 0.487,
      "legend": 0.495,
      "ancient": 0.51,
      "divine": 0.511
    },
    "pickByBracket": {
      "herald": 1840,
      "guardian": 6111,
      "crusader": 12845,
      "archon": 20363,
      "legend": 20173,
      "ancient": 11335,
      "divine": 7590
    },
    "counters": [
      "axe",
      "puck",
      "dawnbreaker",
      "phoenix",
      "tiny",
      "techies"
    ],
    "weakAgainst": [
      "centaur-warrunner",
      "beastmaster",
      "dark-willow",
      "lich",
      "largo",
      "treant-protector"
    ],
    "startItems": [
      "Iron Branch",
      "Observer and Sentry Wards",
      "Tango",
      "Blood Grenade",
      "Faerie Fire",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Point Booster",
      "Ogre Axe",
      "Arcane Boots",
      "Staff of Wizardry",
      "Aether Lens"
    ]
  },
  {
    "id": "batrider",
    "numericId": 65,
    "name": "Batrider",
    "shortName": "batrider",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Initiator",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.446,
    "winByBracket": {
      "herald": 0.494,
      "guardian": 0.465,
      "crusader": 0.456,
      "archon": 0.442,
      "legend": 0.434,
      "ancient": 0.441,
      "divine": 0.459
    },
    "pickByBracket": {
      "herald": 1494,
      "guardian": 6223,
      "crusader": 16001,
      "archon": 33945,
      "legend": 43953,
      "ancient": 31424,
      "divine": 29283
    },
    "counters": [
      "bristleback",
      "weaver",
      "timbersaw",
      "shadow-shaman",
      "warlock",
      "beastmaster"
    ],
    "weakAgainst": [
      "dark-willow",
      "treant-protector",
      "underlord",
      "faceless-void",
      "phoenix",
      "ember-spirit"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Observer and Sentry Wards",
      "Blood Grenade"
    ],
    "coreItems": [
      "Blink Dagger",
      "Ogre Axe",
      "Staff of Wizardry",
      "Mithril Hammer",
      "Force Staff"
    ]
  },
  {
    "id": "beastmaster",
    "numericId": 38,
    "name": "Beastmaster",
    "shortName": "beastmaster",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Disabler",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.508,
    "winByBracket": {
      "herald": 0.476,
      "guardian": 0.494,
      "crusader": 0.481,
      "archon": 0.495,
      "legend": 0.509,
      "ancient": 0.517,
      "divine": 0.537
    },
    "pickByBracket": {
      "herald": 1750,
      "guardian": 6003,
      "crusader": 13968,
      "archon": 25814,
      "legend": 30836,
      "ancient": 21945,
      "divine": 24607
    },
    "counters": [
      "lifestealer",
      "undying",
      "shadow-shaman",
      "ursa",
      "clockwerk",
      "silencer"
    ],
    "weakAgainst": [
      "slark",
      "batrider",
      "terrorblade",
      "earth-spirit",
      "doom",
      "grimstroke"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Sage's Mask",
      "Magic Stick",
      "Observer Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Mithril Hammer",
      "Black King Bar",
      "Blink Dagger",
      "Aghanim's Scepter"
    ]
  },
  {
    "id": "bloodseeker",
    "numericId": 4,
    "name": "Bloodseeker",
    "shortName": "bloodseeker",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Disabler",
      "Nuker",
      "Initiator"
    ],
    "overallWin": 0.524,
    "winByBracket": {
      "herald": 0.516,
      "guardian": 0.511,
      "crusader": 0.518,
      "archon": 0.528,
      "legend": 0.532,
      "ancient": 0.526,
      "divine": 0.521
    },
    "pickByBracket": {
      "herald": 5577,
      "guardian": 14579,
      "crusader": 23656,
      "archon": 32028,
      "legend": 27024,
      "ancient": 12457,
      "divine": 6928
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Quelling Blade",
      "Circlet",
      "Tango",
      "Magic Stick",
      "Faerie Fire"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Ogre Axe",
      "Maelstrom",
      "Hyperstone",
      "Mjollnir"
    ]
  },
  {
    "id": "bounty-hunter",
    "numericId": 62,
    "name": "Bounty Hunter",
    "shortName": "bounty_hunter",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.495,
    "winByBracket": {
      "herald": 0.478,
      "guardian": 0.47,
      "crusader": 0.482,
      "archon": 0.485,
      "legend": 0.494,
      "ancient": 0.508,
      "divine": 0.524
    },
    "pickByBracket": {
      "herald": 3561,
      "guardian": 12212,
      "crusader": 23953,
      "archon": 38657,
      "legend": 40111,
      "ancient": 25018,
      "divine": 23801
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Observer and Sentry Wards",
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Boots of Speed",
      "Faerie Fire"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Essence Distiller",
      "Eul's Scepter of Divinity",
      "Drum of Endurance",
      "Vitality Booster"
    ]
  },
  {
    "id": "brewmaster",
    "numericId": 78,
    "name": "Brewmaster",
    "shortName": "brewmaster",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Initiator",
      "Durable",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.505,
    "winByBracket": {
      "herald": 0.479,
      "guardian": 0.488,
      "crusader": 0.492,
      "archon": 0.492,
      "legend": 0.507,
      "ancient": 0.509,
      "divine": 0.526
    },
    "pickByBracket": {
      "herald": 922,
      "guardian": 2911,
      "crusader": 6680,
      "archon": 11781,
      "legend": 13522,
      "ancient": 9726,
      "divine": 10597
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "bristleback",
    "numericId": 99,
    "name": "Bristleback",
    "shortName": "bristleback",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Durable",
      "Initiator",
      "Nuker"
    ],
    "overallWin": 0.493,
    "winByBracket": {
      "herald": 0.533,
      "guardian": 0.526,
      "crusader": 0.506,
      "archon": 0.491,
      "legend": 0.481,
      "ancient": 0.469,
      "divine": 0.455
    },
    "pickByBracket": {
      "herald": 7376,
      "guardian": 24014,
      "crusader": 41989,
      "archon": 56578,
      "legend": 44478,
      "ancient": 20052,
      "divine": 11362
    },
    "counters": [
      "brewmaster",
      "templar-assassin",
      "skywrath-mage",
      "sand-king",
      "razor",
      "techies"
    ],
    "weakAgainst": [
      "batrider",
      "keeper-of-the-light",
      "clockwerk",
      "phoenix",
      "alchemist",
      "muerta"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Circlet",
      "Magic Stick",
      "Enchanted Mango"
    ],
    "coreItems": [
      "Aghanim's Shard",
      "Ogre Axe",
      "Blade of Alacrity",
      "Sange",
      "Platemail"
    ]
  },
  {
    "id": "broodmother",
    "numericId": 61,
    "name": "Broodmother",
    "shortName": "broodmother",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Pusher",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.515,
    "winByBracket": {
      "herald": 0.513,
      "guardian": 0.51,
      "crusader": 0.514,
      "archon": 0.508,
      "legend": 0.52,
      "ancient": 0.52,
      "divine": 0.52
    },
    "pickByBracket": {
      "herald": 3610,
      "guardian": 11282,
      "crusader": 20476,
      "archon": 28864,
      "legend": 25521,
      "ancient": 13758,
      "divine": 10438
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Quelling Blade",
      "Faerie Fire",
      "Slippers of Agility"
    ],
    "coreItems": [
      "Claymore",
      "Diadem",
      "Manta Style",
      "Yasha",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "centaur-warrunner",
    "numericId": 96,
    "name": "Centaur Warrunner",
    "shortName": "centaur",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Durable",
      "Initiator",
      "Disabler",
      "Nuker",
      "Escape"
    ],
    "overallWin": 0.472,
    "winByBracket": {
      "herald": 0.48,
      "guardian": 0.504,
      "crusader": 0.481,
      "archon": 0.475,
      "legend": 0.466,
      "ancient": 0.463,
      "divine": 0.45
    },
    "pickByBracket": {
      "herald": 1946,
      "guardian": 7309,
      "crusader": 15650,
      "archon": 29254,
      "legend": 30176,
      "ancient": 15260,
      "divine": 7603
    },
    "counters": [
      "bane",
      "weaver",
      "terrorblade",
      "puck",
      "ancient-apparition",
      "zeus"
    ],
    "weakAgainst": [
      "treant-protector",
      "brewmaster",
      "witch-doctor",
      "primal-beast",
      "sniper",
      "pudge"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Ring of Protection",
      "Tango",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Ring of Tarrasque",
      "Blink Dagger",
      "Reaver",
      "Heart of Tarrasque",
      "Platemail"
    ]
  },
  {
    "id": "chaos-knight",
    "numericId": 81,
    "name": "Chaos Knight",
    "shortName": "chaos_knight",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Disabler",
      "Durable",
      "Pusher",
      "Initiator"
    ],
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.514,
      "guardian": 0.517,
      "crusader": 0.5,
      "archon": 0.5,
      "legend": 0.493,
      "ancient": 0.499,
      "divine": 0.498
    },
    "pickByBracket": {
      "herald": 4264,
      "guardian": 13441,
      "crusader": 25317,
      "archon": 36526,
      "legend": 32589,
      "ancient": 16687,
      "divine": 10810
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "chen",
    "numericId": 66,
    "name": "Chen",
    "shortName": "chen",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Pusher"
    ],
    "overallWin": 0.502,
    "winByBracket": {
      "herald": 0.455,
      "guardian": 0.467,
      "crusader": 0.484,
      "archon": 0.48,
      "legend": 0.502,
      "ancient": 0.517,
      "divine": 0.535
    },
    "pickByBracket": {
      "herald": 706,
      "guardian": 2643,
      "crusader": 6093,
      "archon": 10597,
      "legend": 11526,
      "ancient": 8084,
      "divine": 9974
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "clinkz",
    "numericId": 56,
    "name": "Clinkz",
    "shortName": "clinkz",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Escape",
      "Pusher"
    ],
    "overallWin": 0.516,
    "winByBracket": {
      "herald": 0.503,
      "guardian": 0.508,
      "crusader": 0.505,
      "archon": 0.51,
      "legend": 0.522,
      "ancient": 0.53,
      "divine": 0.528
    },
    "pickByBracket": {
      "herald": 5710,
      "guardian": 16927,
      "crusader": 28835,
      "archon": 42598,
      "legend": 41192,
      "ancient": 24077,
      "divine": 18143
    },
    "counters": [
      "clockwerk",
      "skywrath-mage",
      "snapfire",
      "lion",
      "jakiro",
      "gyrocopter"
    ],
    "weakAgainst": [
      "spirit-breaker",
      "pudge",
      "templar-assassin",
      "kez",
      "razor",
      "crystal-maiden"
    ],
    "startItems": [
      "Faerie Fire",
      "Iron Branch",
      "Magic Wand",
      "Tango",
      "Circlet",
      "Magic Stick"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Blade of Alacrity",
      "Aghanim's Shard",
      "Desolator",
      "Dragon Lance"
    ]
  },
  {
    "id": "clockwerk",
    "numericId": 51,
    "name": "Clockwerk",
    "shortName": "rattletrap",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Disabler",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.491,
    "winByBracket": {
      "herald": 0.494,
      "guardian": 0.503,
      "crusader": 0.497,
      "archon": 0.487,
      "legend": 0.485,
      "ancient": 0.49,
      "divine": 0.5
    },
    "pickByBracket": {
      "herald": 1414,
      "guardian": 5103,
      "crusader": 11144,
      "archon": 20712,
      "legend": 24659,
      "ancient": 16532,
      "divine": 12130
    },
    "counters": [
      "tidehunter",
      "bristleback",
      "silencer",
      "primal-beast",
      "queen-of-pain",
      "underlord"
    ],
    "weakAgainst": [
      "clinkz",
      "shadow-demon",
      "beastmaster",
      "nature-s-prophet",
      "monkey-king",
      "keeper-of-the-light"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Sentry Ward",
      "Faerie Fire"
    ],
    "coreItems": [
      "Essence Distiller",
      "Staff of Wizardry",
      "Vitality Booster",
      "Consecrated Wraps",
      "Blink Dagger"
    ]
  },
  {
    "id": "crystal-maiden",
    "numericId": 5,
    "name": "Crystal Maiden",
    "shortName": "crystal_maiden",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.526,
    "winByBracket": {
      "herald": 0.549,
      "guardian": 0.542,
      "crusader": 0.535,
      "archon": 0.53,
      "legend": 0.52,
      "ancient": 0.513,
      "divine": 0.509
    },
    "pickByBracket": {
      "herald": 9854,
      "guardian": 34760,
      "crusader": 70082,
      "archon": 111912,
      "legend": 108967,
      "ancient": 58551,
      "divine": 34598
    },
    "counters": [
      "chaos-knight",
      "slardar",
      "underlord",
      "necrophos",
      "mars",
      "lich"
    ],
    "weakAgainst": [
      "templar-assassin",
      "windranger",
      "techies",
      "snapfire",
      "sven",
      "spirit-breaker"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Enchanted Mango",
      "Sentry Ward"
    ],
    "coreItems": [
      "Aghanim's Shard",
      "Staff of Wizardry",
      "Glimmer Cape",
      "Blink Dagger",
      "Force Staff"
    ]
  },
  {
    "id": "dark-seer",
    "numericId": 55,
    "name": "Dark Seer",
    "shortName": "dark_seer",
    "primaryAttr": "int",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.496,
    "winByBracket": {
      "herald": 0.474,
      "guardian": 0.497,
      "crusader": 0.492,
      "archon": 0.49,
      "legend": 0.488,
      "ancient": 0.506,
      "divine": 0.512
    },
    "pickByBracket": {
      "herald": 1526,
      "guardian": 5297,
      "crusader": 12169,
      "archon": 20900,
      "legend": 23439,
      "ancient": 15726,
      "divine": 14099
    },
    "counters": [
      "underlord",
      "mars",
      "tusk",
      "ring-master"
    ],
    "weakAgainst": [
      "phoenix",
      "ember-spirit",
      "winter-wyvern",
      "mirana",
      "sven",
      "storm-spirit"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Mantle of Intelligence",
      "Faerie Fire",
      "Sage's Mask"
    ],
    "coreItems": [
      "Platemail",
      "Shiva's Guard",
      "Blink Dagger",
      "Aghanim's Shard",
      "Ogre Axe"
    ]
  },
  {
    "id": "dark-willow",
    "numericId": 119,
    "name": "Dark Willow",
    "shortName": "dark_willow",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.485,
    "winByBracket": {
      "herald": 0.474,
      "guardian": 0.472,
      "crusader": 0.477,
      "archon": 0.48,
      "legend": 0.486,
      "ancient": 0.493,
      "divine": 0.499
    },
    "pickByBracket": {
      "herald": 3544,
      "guardian": 12294,
      "crusader": 25535,
      "archon": 44251,
      "legend": 49542,
      "ancient": 32379,
      "divine": 27582
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "dawnbreaker",
    "numericId": 135,
    "name": "Dawnbreaker",
    "shortName": "dawnbreaker",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Durable"
    ],
    "overallWin": 0.513,
    "winByBracket": {
      "herald": 0.522,
      "guardian": 0.513,
      "crusader": 0.513,
      "archon": 0.519,
      "legend": 0.514,
      "ancient": 0.512,
      "divine": 0.506
    },
    "pickByBracket": {
      "herald": 2411,
      "guardian": 8674,
      "crusader": 20320,
      "archon": 42443,
      "legend": 55061,
      "ancient": 36670,
      "divine": 28104
    },
    "counters": [
      "lina",
      "monkey-king",
      "shadow-shaman",
      "ogre-magi",
      "ursa",
      "jakiro"
    ],
    "weakAgainst": [
      "treant-protector",
      "spirit-breaker",
      "keeper-of-the-light",
      "timbersaw",
      "faceless-void",
      "winter-wyvern"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Circlet",
      "Magic Stick",
      "Quelling Blade"
    ],
    "coreItems": [
      "Ogre Axe",
      "Broadsword",
      "Echo Sabre",
      "Mithril Hammer",
      "Aghanim's Shard"
    ]
  },
  {
    "id": "dazzle",
    "numericId": 50,
    "name": "Dazzle",
    "shortName": "dazzle",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.534,
    "winByBracket": {
      "herald": 0.511,
      "guardian": 0.522,
      "crusader": 0.522,
      "archon": 0.531,
      "legend": 0.538,
      "ancient": 0.539,
      "divine": 0.54
    },
    "pickByBracket": {
      "herald": 3769,
      "guardian": 15536,
      "crusader": 36929,
      "archon": 68466,
      "legend": 78610,
      "ancient": 50591,
      "divine": 40245
    },
    "counters": [
      "shadow-fiend",
      "axe",
      "jakiro",
      "disruptor",
      "warlock",
      "tiny"
    ],
    "weakAgainst": [
      "terrorblade",
      "witch-doctor",
      "shadow-demon",
      "ember-spirit",
      "dragon-knight",
      "brewmaster"
    ],
    "startItems": [
      "Iron Branch",
      "Observer and Sentry Wards",
      "Tango",
      "Blood Grenade",
      "Smoke of Deceit",
      "Sentry Ward"
    ],
    "coreItems": [
      "Holy Locket",
      "Arcane Boots",
      "Blink Dagger",
      "Staff of Wizardry",
      "Mekansm"
    ]
  },
  {
    "id": "death-prophet",
    "numericId": 43,
    "name": "Death Prophet",
    "shortName": "death_prophet",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Pusher",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.464,
    "winByBracket": {
      "herald": 0.478,
      "guardian": 0.462,
      "crusader": 0.469,
      "archon": 0.464,
      "legend": 0.463,
      "ancient": 0.46,
      "divine": 0.461
    },
    "pickByBracket": {
      "herald": 4734,
      "guardian": 13120,
      "crusader": 23633,
      "archon": 38844,
      "legend": 41069,
      "ancient": 23791,
      "divine": 16942
    },
    "counters": [
      "ogre-magi",
      "dragon-knight"
    ],
    "weakAgainst": [
      "hoodwink",
      "lion",
      "rubick",
      "shadow-fiend",
      "jakiro",
      "skywrath-mage"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Faerie Fire",
      "Observer Ward",
      "Sentry Ward"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Ogre Axe",
      "Vitality Booster",
      "Eul's Scepter of Divinity",
      "Mithril Hammer"
    ]
  },
  {
    "id": "disruptor",
    "numericId": 87,
    "name": "Disruptor",
    "shortName": "disruptor",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker",
      "Initiator"
    ],
    "overallWin": 0.514,
    "winByBracket": {
      "herald": 0.501,
      "guardian": 0.506,
      "crusader": 0.505,
      "archon": 0.511,
      "legend": 0.514,
      "ancient": 0.518,
      "divine": 0.519
    },
    "pickByBracket": {
      "herald": 2413,
      "guardian": 10144,
      "crusader": 25751,
      "archon": 55948,
      "legend": 72328,
      "ancient": 46968,
      "divine": 36712
    },
    "counters": [
      "phantom-assassin",
      "medusa",
      "bristleback",
      "night-stalker",
      "grimstroke",
      "sven"
    ],
    "weakAgainst": [
      "ancient-apparition",
      "kez",
      "treant-protector",
      "drow-ranger",
      "techies",
      "terrorblade"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Smoke of Deceit",
      "Faerie Fire"
    ],
    "coreItems": [
      "Arcane Boots",
      "Blink Dagger",
      "Pavise",
      "Staff of Wizardry",
      "Ghost Scepter"
    ]
  },
  {
    "id": "doom",
    "numericId": 69,
    "name": "Doom",
    "shortName": "doom_bringer",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Disabler",
      "Initiator",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.468,
    "winByBracket": {
      "herald": 0.476,
      "guardian": 0.467,
      "crusader": 0.449,
      "archon": 0.459,
      "legend": 0.467,
      "ancient": 0.479,
      "divine": 0.486
    },
    "pickByBracket": {
      "herald": 1758,
      "guardian": 6152,
      "crusader": 14075,
      "archon": 27475,
      "legend": 33486,
      "ancient": 22376,
      "divine": 18381
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "dragon-knight",
    "numericId": 49,
    "name": "Dragon Knight",
    "shortName": "dragon_knight",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Pusher",
      "Durable",
      "Disabler",
      "Initiator",
      "Nuker"
    ],
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.529,
      "guardian": 0.511,
      "crusader": 0.511,
      "archon": 0.503,
      "legend": 0.496,
      "ancient": 0.493,
      "divine": 0.488
    },
    "pickByBracket": {
      "herald": 4262,
      "guardian": 15267,
      "crusader": 33657,
      "archon": 60298,
      "legend": 64819,
      "ancient": 37661,
      "divine": 26452
    },
    "counters": [
      "sand-king",
      "dazzle",
      "doom",
      "magnus",
      "morphling",
      "ring-master"
    ],
    "weakAgainst": [
      "pugna",
      "viper",
      "abaddon",
      "monkey-king",
      "void-spirit",
      "phoenix"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Magic Stick",
      "Circlet",
      "Observer Ward",
      "Tango"
    ],
    "coreItems": [
      "Blink Dagger",
      "Ogre Axe",
      "Aghanim's Shard",
      "Mithril Hammer",
      "Black King Bar"
    ]
  },
  {
    "id": "drow-ranger",
    "numericId": 6,
    "name": "Drow Ranger",
    "shortName": "drow_ranger",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Disabler",
      "Pusher"
    ],
    "overallWin": 0.485,
    "winByBracket": {
      "herald": 0.486,
      "guardian": 0.488,
      "crusader": 0.489,
      "archon": 0.486,
      "legend": 0.486,
      "ancient": 0.482,
      "divine": 0.476
    },
    "pickByBracket": {
      "herald": 9196,
      "guardian": 28566,
      "crusader": 54781,
      "archon": 88837,
      "legend": 84117,
      "ancient": 42227,
      "divine": 21638
    },
    "counters": [
      "pudge",
      "underlord",
      "disruptor",
      "phoenix",
      "kez",
      "lich"
    ],
    "weakAgainst": [
      "treant-protector",
      "largo",
      "mars",
      "clockwerk",
      "hoodwink",
      "timbersaw"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Circlet",
      "Tango",
      "Magic Wand",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Yasha",
      "Dragon Lance",
      "Staff of Wizardry",
      "Diadem"
    ]
  },
  {
    "id": "earth-spirit",
    "numericId": 107,
    "name": "Earth Spirit",
    "shortName": "earth_spirit",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Nuker",
      "Escape",
      "Disabler",
      "Initiator",
      "Durable"
    ],
    "overallWin": 0.47,
    "winByBracket": {
      "herald": 0.442,
      "guardian": 0.442,
      "crusader": 0.456,
      "archon": 0.46,
      "legend": 0.475,
      "ancient": 0.48,
      "divine": 0.479
    },
    "pickByBracket": {
      "herald": 813,
      "guardian": 2959,
      "crusader": 6953,
      "archon": 14685,
      "legend": 19005,
      "ancient": 14072,
      "divine": 11308
    },
    "counters": [
      "pudge",
      "rubick",
      "slardar",
      "lina",
      "dawnbreaker",
      "lion"
    ],
    "weakAgainst": [
      "slark",
      "storm-spirit",
      "techies",
      "brewmaster",
      "ember-spirit",
      "necrophos"
    ],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "earthshaker",
    "numericId": 7,
    "name": "Earthshaker",
    "shortName": "earthshaker",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Initiator",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.507,
    "winByBracket": {
      "herald": 0.498,
      "guardian": 0.494,
      "crusader": 0.499,
      "archon": 0.504,
      "legend": 0.508,
      "ancient": 0.512,
      "divine": 0.52
    },
    "pickByBracket": {
      "herald": 10258,
      "guardian": 35422,
      "crusader": 74676,
      "archon": 133402,
      "legend": 153077,
      "ancient": 96210,
      "divine": 73160
    },
    "counters": [
      "witch-doctor",
      "dark-willow",
      "invoker"
    ],
    "weakAgainst": [
      "shadow-fiend",
      "pangolier",
      "hoodwink",
      "rubick",
      "techies"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Enchanted Mango",
      "Sentry Ward",
      "Gauntlets of Strength"
    ],
    "coreItems": [
      "Ogre Axe",
      "Blink Dagger",
      "Staff of Wizardry",
      "Power Treads",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "elder-titan",
    "numericId": 103,
    "name": "Elder Titan",
    "shortName": "elder_titan",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Disabler",
      "Nuker",
      "Durable"
    ],
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.465,
      "guardian": 0.477,
      "crusader": 0.487,
      "archon": 0.498,
      "legend": 0.508,
      "ancient": 0.522,
      "divine": 0.515
    },
    "pickByBracket": {
      "herald": 1338,
      "guardian": 4539,
      "crusader": 9328,
      "archon": 14837,
      "legend": 13922,
      "ancient": 8196,
      "divine": 6530
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Sentry Ward",
      "Wind Lace"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Ogre Axe",
      "Drum of Endurance",
      "Point Booster",
      "Pavise"
    ]
  },
  {
    "id": "ember-spirit",
    "numericId": 106,
    "name": "Ember Spirit",
    "shortName": "ember_spirit",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Nuker",
      "Disabler",
      "Initiator"
    ],
    "overallWin": 0.475,
    "winByBracket": {
      "herald": 0.433,
      "guardian": 0.447,
      "crusader": 0.46,
      "archon": 0.467,
      "legend": 0.479,
      "ancient": 0.488,
      "divine": 0.496
    },
    "pickByBracket": {
      "herald": 1905,
      "guardian": 6479,
      "crusader": 13971,
      "archon": 25906,
      "legend": 30963,
      "ancient": 20749,
      "divine": 16382
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Quelling Blade",
      "Sentry Ward"
    ],
    "coreItems": [
      "Spirit Vessel",
      "Ogre Axe",
      "Diadem",
      "Mithril Hammer",
      "Aghanim's Shard"
    ]
  },
  {
    "id": "enchantress",
    "numericId": 58,
    "name": "Enchantress",
    "shortName": "enchantress",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Pusher",
      "Durable",
      "Disabler"
    ],
    "overallWin": 0.487,
    "winByBracket": {
      "herald": 0.505,
      "guardian": 0.484,
      "crusader": 0.486,
      "archon": 0.495,
      "legend": 0.483,
      "ancient": 0.481,
      "divine": 0.486
    },
    "pickByBracket": {
      "herald": 3388,
      "guardian": 9559,
      "crusader": 16727,
      "archon": 23038,
      "legend": 20290,
      "ancient": 12099,
      "divine": 9732
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Faerie Fire",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Ogre Axe",
      "Blade of Alacrity",
      "Point Booster",
      "Drum of Endurance"
    ]
  },
  {
    "id": "enigma",
    "numericId": 33,
    "name": "Enigma",
    "shortName": "enigma",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Disabler",
      "Initiator",
      "Pusher"
    ],
    "overallWin": 0.482,
    "winByBracket": {
      "herald": 0.471,
      "guardian": 0.484,
      "crusader": 0.474,
      "archon": 0.475,
      "legend": 0.48,
      "ancient": 0.49,
      "divine": 0.513
    },
    "pickByBracket": {
      "herald": 2250,
      "guardian": 7656,
      "crusader": 16225,
      "archon": 25898,
      "legend": 24691,
      "ancient": 12895,
      "divine": 8911
    },
    "counters": [
      "tiny",
      "shadow-fiend",
      "windranger",
      "rubick",
      "gyrocopter",
      "tusk"
    ],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "faceless-void",
    "numericId": 41,
    "name": "Faceless Void",
    "shortName": "faceless_void",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Initiator",
      "Disabler",
      "Escape",
      "Durable"
    ],
    "overallWin": 0.507,
    "winByBracket": {
      "herald": 0.505,
      "guardian": 0.504,
      "crusader": 0.497,
      "archon": 0.5,
      "legend": 0.508,
      "ancient": 0.516,
      "divine": 0.526
    },
    "pickByBracket": {
      "herald": 5332,
      "guardian": 19209,
      "crusader": 41569,
      "archon": 71587,
      "legend": 74492,
      "ancient": 41513,
      "divine": 29910
    },
    "counters": [
      "dawnbreaker",
      "ursa",
      "silencer",
      "disruptor",
      "puck",
      "razor"
    ],
    "weakAgainst": [
      "lion",
      "ogre-magi",
      "rubick",
      "warlock",
      "tusk",
      "queen-of-pain"
    ],
    "startItems": [
      "Iron Branch",
      "Quelling Blade",
      "Tango",
      "Magic Stick",
      "Circlet",
      "Faerie Fire"
    ],
    "coreItems": [
      "Broadsword",
      "Blade of Alacrity",
      "Battle Fury",
      "Yasha",
      "Diadem"
    ]
  },
  {
    "id": "grimstroke",
    "numericId": 121,
    "name": "Grimstroke",
    "shortName": "grimstroke",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.525,
    "winByBracket": {
      "herald": 0.508,
      "guardian": 0.513,
      "crusader": 0.512,
      "archon": 0.526,
      "legend": 0.528,
      "ancient": 0.529,
      "divine": 0.527
    },
    "pickByBracket": {
      "herald": 2381,
      "guardian": 10038,
      "crusader": 24799,
      "archon": 54750,
      "legend": 73581,
      "ancient": 51438,
      "divine": 44780
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "gyrocopter",
    "numericId": 72,
    "name": "Gyrocopter",
    "shortName": "gyrocopter",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.453,
    "winByBracket": {
      "herald": 0.457,
      "guardian": 0.449,
      "crusader": 0.446,
      "archon": 0.455,
      "legend": 0.455,
      "ancient": 0.455,
      "divine": 0.451
    },
    "pickByBracket": {
      "herald": 1831,
      "guardian": 5937,
      "crusader": 14039,
      "archon": 29107,
      "legend": 35660,
      "ancient": 21590,
      "divine": 14359
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "hoodwink",
    "numericId": 123,
    "name": "Hoodwink",
    "shortName": "hoodwink",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.472,
    "winByBracket": {
      "herald": 0.463,
      "guardian": 0.471,
      "crusader": 0.473,
      "archon": 0.472,
      "legend": 0.472,
      "ancient": 0.475,
      "divine": 0.473
    },
    "pickByBracket": {
      "herald": 5557,
      "guardian": 19410,
      "crusader": 39650,
      "archon": 68346,
      "legend": 70743,
      "ancient": 41245,
      "divine": 29344
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "huskar",
    "numericId": 59,
    "name": "Huskar",
    "shortName": "huskar",
    "primaryAttr": "str",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Durable",
      "Initiator"
    ],
    "overallWin": 0.445,
    "winByBracket": {
      "herald": 0.461,
      "guardian": 0.449,
      "crusader": 0.443,
      "archon": 0.443,
      "legend": 0.444,
      "ancient": 0.446,
      "divine": 0.447
    },
    "pickByBracket": {
      "herald": 5571,
      "guardian": 14311,
      "crusader": 23147,
      "archon": 31876,
      "legend": 29728,
      "ancient": 16405,
      "divine": 11910
    },
    "counters": [
      "tidehunter",
      "phoenix",
      "underlord",
      "queen-of-pain",
      "storm-spirit",
      "lion"
    ],
    "weakAgainst": [
      "hoodwink",
      "rubick",
      "snapfire"
    ],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "invoker",
    "numericId": 74,
    "name": "Invoker",
    "shortName": "invoker",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Disabler",
      "Escape",
      "Pusher"
    ],
    "overallWin": 0.495,
    "winByBracket": {
      "herald": 0.491,
      "guardian": 0.486,
      "crusader": 0.491,
      "archon": 0.496,
      "legend": 0.496,
      "ancient": 0.497,
      "divine": 0.498
    },
    "pickByBracket": {
      "herald": 6260,
      "guardian": 23465,
      "crusader": 56173,
      "archon": 114738,
      "legend": 139581,
      "ancient": 86773,
      "divine": 62303
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "io",
    "numericId": 91,
    "name": "Io",
    "shortName": "wisp",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.473,
    "winByBracket": {
      "herald": 0.459,
      "guardian": 0.473,
      "crusader": 0.471,
      "archon": 0.472,
      "legend": 0.467,
      "ancient": 0.474,
      "divine": 0.488
    },
    "pickByBracket": {
      "herald": 2052,
      "guardian": 7015,
      "crusader": 14902,
      "archon": 24512,
      "legend": 24178,
      "ancient": 14580,
      "divine": 11457
    },
    "counters": [
      "hoodwink",
      "windranger",
      "phoenix"
    ],
    "weakAgainst": [
      "rubick"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Sage's Mask",
      "Tango",
      "Magic Stick",
      "Faerie Fire"
    ],
    "coreItems": [
      "Ogre Axe",
      "Blade of Alacrity",
      "Mithril Hammer",
      "Aghanim's Scepter",
      "Point Booster"
    ]
  },
  {
    "id": "jakiro",
    "numericId": 64,
    "name": "Jakiro",
    "shortName": "jakiro",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Pusher",
      "Disabler"
    ],
    "overallWin": 0.494,
    "winByBracket": {
      "herald": 0.512,
      "guardian": 0.517,
      "crusader": 0.508,
      "archon": 0.5,
      "legend": 0.487,
      "ancient": 0.479,
      "divine": 0.48
    },
    "pickByBracket": {
      "herald": 4432,
      "guardian": 16356,
      "crusader": 35253,
      "archon": 62513,
      "legend": 65327,
      "ancient": 35326,
      "divine": 19225
    },
    "counters": [
      "undying",
      "tinker",
      "chaos-knight",
      "weaver",
      "techies",
      "nature-s-prophet"
    ],
    "weakAgainst": [
      "treant-protector",
      "enchantress",
      "pangolier",
      "alchemist",
      "clinkz",
      "sand-king"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Faerie Fire",
      "Sentry Ward",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Arcane Boots",
      "Force Staff",
      "Eul's Scepter of Divinity",
      "Glimmer Cape"
    ]
  },
  {
    "id": "juggernaut",
    "numericId": 8,
    "name": "Juggernaut",
    "shortName": "juggernaut",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Pusher",
      "Escape"
    ],
    "overallWin": 0.499,
    "winByBracket": {
      "herald": 0.496,
      "guardian": 0.501,
      "crusader": 0.501,
      "archon": 0.501,
      "legend": 0.5,
      "ancient": 0.498,
      "divine": 0.485
    },
    "pickByBracket": {
      "herald": 8738,
      "guardian": 28121,
      "crusader": 57290,
      "archon": 96071,
      "legend": 98250,
      "ancient": 53211,
      "divine": 29181
    },
    "counters": [
      "zeus",
      "phoenix",
      "pangolier",
      "underlord",
      "shadow-shaman",
      "ogre-magi"
    ],
    "weakAgainst": [
      "sniper",
      "snapfire",
      "puck",
      "lich",
      "rubick",
      "lifestealer"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Quelling Blade",
      "Magic Stick",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Broadsword",
      "Blade of Alacrity",
      "Yasha",
      "Battle Fury",
      "Diadem"
    ]
  },
  {
    "id": "keeper-of-the-light",
    "numericId": 90,
    "name": "Keeper of the Light",
    "shortName": "keeper_of_the_light",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.474,
    "winByBracket": {
      "herald": 0.463,
      "guardian": 0.459,
      "crusader": 0.464,
      "archon": 0.465,
      "legend": 0.48,
      "ancient": 0.491,
      "divine": 0.499
    },
    "pickByBracket": {
      "herald": 2841,
      "guardian": 9059,
      "crusader": 17656,
      "archon": 25470,
      "legend": 22860,
      "ancient": 12479,
      "divine": 8967
    },
    "counters": [
      "spirit-breaker",
      "lina",
      "queen-of-pain",
      "warlock",
      "ring-master",
      "phoenix"
    ],
    "weakAgainst": [
      "treant-protector",
      "monkey-king",
      "bane",
      "batrider",
      "earth-spirit",
      "slardar"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Blood Grenade"
    ],
    "coreItems": [
      "Boots of Travel",
      "Point Booster",
      "Vitality Booster",
      "Staff of Wizardry",
      "Soul Booster"
    ]
  },
  {
    "id": "kez",
    "numericId": 145,
    "name": "Kez",
    "shortName": "kez",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.449,
    "winByBracket": {
      "herald": 0.473,
      "guardian": 0.459,
      "crusader": 0.459,
      "archon": 0.45,
      "legend": 0.443,
      "ancient": 0.448,
      "divine": 0.448
    },
    "pickByBracket": {
      "herald": 2611,
      "guardian": 8881,
      "crusader": 19048,
      "archon": 35169,
      "legend": 41575,
      "ancient": 27982,
      "divine": 26153
    },
    "counters": [
      "sand-king",
      "underlord",
      "lich",
      "disruptor",
      "dawnbreaker",
      "lifestealer"
    ],
    "weakAgainst": [
      "treant-protector",
      "keeper-of-the-light",
      "witch-doctor",
      "windranger",
      "drow-ranger",
      "nyx-assassin"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Faerie Fire",
      "Tango",
      "Magic Stick",
      "Slippers of Agility"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Ogre Axe",
      "Desolator",
      "Blade of Alacrity",
      "Staff of Wizardry"
    ]
  },
  {
    "id": "kunkka",
    "numericId": 23,
    "name": "Kunkka",
    "shortName": "kunkka",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Support",
      "Disabler",
      "Initiator",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.511,
    "winByBracket": {
      "herald": 0.498,
      "guardian": 0.499,
      "crusader": 0.496,
      "archon": 0.506,
      "legend": 0.516,
      "ancient": 0.52,
      "divine": 0.516
    },
    "pickByBracket": {
      "herald": 2974,
      "guardian": 9847,
      "crusader": 21400,
      "archon": 39805,
      "legend": 47605,
      "ancient": 31290,
      "divine": 23141
    },
    "counters": [
      "snapfire",
      "skywrath-mage",
      "warlock",
      "tiny",
      "disruptor",
      "pudge"
    ],
    "weakAgainst": [
      "shadow-demon",
      "shadow-shaman",
      "templar-assassin",
      "rubick",
      "invoker",
      "storm-spirit"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Circlet",
      "Tango",
      "Quelling Blade",
      "Observer Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Mithril Hammer",
      "Blade of Alacrity",
      "Point Booster",
      "Staff of Wizardry"
    ]
  },
  {
    "id": "largo",
    "numericId": 155,
    "name": "Largo",
    "shortName": "largo",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Durable",
      "Disabler",
      "Support"
    ],
    "overallWin": 0.482,
    "winByBracket": {
      "herald": 0.476,
      "guardian": 0.475,
      "crusader": 0.473,
      "archon": 0.467,
      "legend": 0.487,
      "ancient": 0.486,
      "divine": 0.492
    },
    "pickByBracket": {
      "herald": 841,
      "guardian": 2877,
      "crusader": 6254,
      "archon": 11710,
      "legend": 14905,
      "ancient": 11429,
      "divine": 11615
    },
    "counters": [
      "sand-king",
      "silencer",
      "queen-of-pain",
      "pangolier",
      "pudge",
      "timbersaw"
    ],
    "weakAgainst": [
      "mirana",
      "treant-protector",
      "sniper",
      "shadow-demon",
      "clinkz",
      "invoker"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Magic Stick",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Ogre Axe",
      "Kaya",
      "Aghanim's Shard",
      "Sange"
    ]
  },
  {
    "id": "legion-commander",
    "numericId": 104,
    "name": "Legion Commander",
    "shortName": "legion_commander",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Disabler",
      "Initiator",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.517,
    "winByBracket": {
      "herald": 0.522,
      "guardian": 0.521,
      "crusader": 0.521,
      "archon": 0.523,
      "legend": 0.517,
      "ancient": 0.508,
      "divine": 0.495
    },
    "pickByBracket": {
      "herald": 7101,
      "guardian": 27139,
      "crusader": 60224,
      "archon": 107178,
      "legend": 108451,
      "ancient": 54553,
      "divine": 29732
    },
    "counters": [
      "ogre-magi",
      "disruptor",
      "windranger",
      "pudge"
    ],
    "weakAgainst": [
      "shadow-fiend"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Quelling Blade",
      "Circlet",
      "Magic Stick"
    ],
    "coreItems": [
      "Blink Dagger",
      "Blade Mail",
      "Ogre Axe",
      "Broadsword",
      "Mithril Hammer"
    ]
  },
  {
    "id": "leshrac",
    "numericId": 52,
    "name": "Leshrac",
    "shortName": "leshrac",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Support",
      "Nuker",
      "Pusher",
      "Disabler"
    ],
    "overallWin": 0.48,
    "winByBracket": {
      "herald": 0.466,
      "guardian": 0.478,
      "crusader": 0.472,
      "archon": 0.476,
      "legend": 0.475,
      "ancient": 0.481,
      "divine": 0.506
    },
    "pickByBracket": {
      "herald": 1252,
      "guardian": 3916,
      "crusader": 7602,
      "archon": 12151,
      "legend": 12169,
      "ancient": 8125,
      "divine": 7351
    },
    "counters": [
      "slark",
      "storm-spirit",
      "ember-spirit",
      "mars",
      "underlord",
      "muerta"
    ],
    "weakAgainst": [
      "tiny",
      "snapfire",
      "invoker",
      "shadow-demon",
      "jakiro",
      "disruptor"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Circlet",
      "Sentry Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Staff of Wizardry",
      "Kaya",
      "Blink Dagger",
      "Sange"
    ]
  },
  {
    "id": "lich",
    "numericId": 31,
    "name": "Lich",
    "shortName": "lich",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker"
    ],
    "overallWin": 0.529,
    "winByBracket": {
      "herald": 0.522,
      "guardian": 0.527,
      "crusader": 0.533,
      "archon": 0.535,
      "legend": 0.529,
      "ancient": 0.529,
      "divine": 0.519
    },
    "pickByBracket": {
      "herald": 5211,
      "guardian": 19060,
      "crusader": 39522,
      "archon": 72523,
      "legend": 86705,
      "ancient": 56313,
      "divine": 40280
    },
    "counters": [
      "ursa",
      "ring-master",
      "beastmaster",
      "necrophos",
      "lifestealer",
      "puck"
    ],
    "weakAgainst": [
      "treant-protector",
      "vengeful-spirit",
      "kez",
      "sniper",
      "keeper-of-the-light",
      "phoenix"
    ],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "lifestealer",
    "numericId": 54,
    "name": "Lifestealer",
    "shortName": "life_stealer",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Durable",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.502,
    "winByBracket": {
      "herald": 0.489,
      "guardian": 0.49,
      "crusader": 0.498,
      "archon": 0.502,
      "legend": 0.505,
      "ancient": 0.506,
      "divine": 0.501
    },
    "pickByBracket": {
      "herald": 4470,
      "guardian": 16789,
      "crusader": 39304,
      "archon": 74017,
      "legend": 82606,
      "ancient": 48478,
      "divine": 30416
    },
    "counters": [
      "muerta",
      "dawnbreaker",
      "dragon-knight",
      "zeus",
      "warlock",
      "luna"
    ],
    "weakAgainst": [
      "doom",
      "slardar",
      "alchemist",
      "phoenix",
      "beastmaster",
      "windranger"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Quelling Blade",
      "Iron Branch",
      "Faerie Fire",
      "Magic Stick",
      "Tango"
    ],
    "coreItems": [
      "Talisman of Evasion",
      "Sacred Relic",
      "Radiance",
      "Blade of Alacrity",
      "Yasha"
    ]
  },
  {
    "id": "lina",
    "numericId": 25,
    "name": "Lina",
    "shortName": "lina",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Carry",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.446,
    "winByBracket": {
      "herald": 0.441,
      "guardian": 0.444,
      "crusader": 0.443,
      "archon": 0.448,
      "legend": 0.447,
      "ancient": 0.447,
      "divine": 0.449
    },
    "pickByBracket": {
      "herald": 8277,
      "guardian": 23884,
      "crusader": 42829,
      "archon": 65939,
      "legend": 61382,
      "ancient": 29521,
      "divine": 13976
    },
    "counters": [
      "warlock",
      "luna",
      "phoenix",
      "spirit-breaker",
      "underlord",
      "storm-spirit"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "dawnbreaker",
      "pudge",
      "silencer",
      "earth-spirit",
      "pangolier"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Circlet",
      "Sentry Ward"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Blade of Alacrity",
      "Ogre Axe",
      "Kaya",
      "Boots of Travel"
    ]
  },
  {
    "id": "lion",
    "numericId": 26,
    "name": "Lion",
    "shortName": "lion",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker",
      "Initiator"
    ],
    "overallWin": 0.491,
    "winByBracket": {
      "herald": 0.496,
      "guardian": 0.495,
      "crusader": 0.492,
      "archon": 0.491,
      "legend": 0.49,
      "ancient": 0.489,
      "divine": 0.491
    },
    "pickByBracket": {
      "herald": 11826,
      "guardian": 43566,
      "crusader": 94948,
      "archon": 170121,
      "legend": 183272,
      "ancient": 101528,
      "divine": 61017
    },
    "counters": [
      "sven",
      "morphling",
      "grimstroke",
      "faceless-void",
      "bristleback",
      "death-prophet"
    ],
    "weakAgainst": [
      "treant-protector",
      "pangolier",
      "undying",
      "sand-king",
      "earth-spirit",
      "wraith-king"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Sentry Ward"
    ],
    "coreItems": [
      "Blink Dagger",
      "Staff of Wizardry",
      "Ogre Axe",
      "Ghost Scepter",
      "Glimmer Cape"
    ]
  },
  {
    "id": "lone-druid",
    "numericId": 80,
    "name": "Lone Druid",
    "shortName": "lone_druid",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Pusher",
      "Durable"
    ],
    "overallWin": 0.475,
    "winByBracket": {
      "herald": 0.454,
      "guardian": 0.471,
      "crusader": 0.456,
      "archon": 0.464,
      "legend": 0.486,
      "ancient": 0.479,
      "divine": 0.505
    },
    "pickByBracket": {
      "herald": 877,
      "guardian": 2621,
      "crusader": 5598,
      "archon": 9410,
      "legend": 9178,
      "ancient": 5618,
      "divine": 4508
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "luna",
    "numericId": 48,
    "name": "Luna",
    "shortName": "luna",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Pusher"
    ],
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.5,
      "guardian": 0.495,
      "crusader": 0.499,
      "archon": 0.489,
      "legend": 0.485,
      "ancient": 0.486,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 6598,
      "guardian": 22469,
      "crusader": 47926,
      "archon": 81698,
      "legend": 87318,
      "ancient": 51801,
      "divine": 37153
    },
    "counters": [
      "silencer",
      "chaos-knight",
      "alchemist",
      "void-spirit",
      "ogre-magi",
      "mars"
    ],
    "weakAgainst": [
      "gyrocopter",
      "clockwerk",
      "largo",
      "techies",
      "snapfire",
      "keeper-of-the-light"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Faerie Fire",
      "Tango",
      "Quelling Blade",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Yasha",
      "Diadem",
      "Manta Style",
      "Ogre Axe"
    ]
  },
  {
    "id": "lycan",
    "numericId": 77,
    "name": "Lycan",
    "shortName": "lycan",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Pusher",
      "Durable",
      "Escape"
    ],
    "overallWin": 0.518,
    "winByBracket": {
      "herald": 0.537,
      "guardian": 0.507,
      "crusader": 0.51,
      "archon": 0.518,
      "legend": 0.514,
      "ancient": 0.526,
      "divine": 0.528
    },
    "pickByBracket": {
      "herald": 2201,
      "guardian": 8413,
      "crusader": 19443,
      "archon": 34545,
      "legend": 37531,
      "ancient": 23882,
      "divine": 21588
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "magnus",
    "numericId": 97,
    "name": "Magnus",
    "shortName": "magnataur",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Disabler",
      "Nuker",
      "Escape"
    ],
    "overallWin": 0.505,
    "winByBracket": {
      "herald": 0.502,
      "guardian": 0.483,
      "crusader": 0.499,
      "archon": 0.501,
      "legend": 0.507,
      "ancient": 0.511,
      "divine": 0.509
    },
    "pickByBracket": {
      "herald": 2630,
      "guardian": 11887,
      "crusader": 34482,
      "archon": 82614,
      "legend": 116140,
      "ancient": 80281,
      "divine": 59738
    },
    "counters": [
      "pudge",
      "hoodwink",
      "phoenix",
      "tiny",
      "queen-of-pain",
      "pangolier"
    ],
    "weakAgainst": [
      "dragon-knight",
      "tusk",
      "lion",
      "shadow-fiend",
      "rubick",
      "mars"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Magic Stick",
      "Faerie Fire",
      "Observer Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Blink Dagger",
      "Mithril Hammer",
      "Black King Bar",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "marci",
    "numericId": 136,
    "name": "Marci",
    "shortName": "marci",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Carry",
      "Initiator",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.514,
    "winByBracket": {
      "herald": 0.485,
      "guardian": 0.501,
      "crusader": 0.505,
      "archon": 0.513,
      "legend": 0.514,
      "ancient": 0.525,
      "divine": 0.533
    },
    "pickByBracket": {
      "herald": 3982,
      "guardian": 11507,
      "crusader": 21079,
      "archon": 32450,
      "legend": 33245,
      "ancient": 19903,
      "divine": 16256
    },
    "counters": [
      "slardar",
      "snapfire",
      "templar-assassin",
      "dragon-knight",
      "spirit-breaker",
      "warlock"
    ],
    "weakAgainst": [
      "phoenix",
      "tusk",
      "shadow-demon",
      "puck",
      "razor",
      "ogre-magi"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Sentry Ward",
      "Circlet",
      "Faerie Fire"
    ],
    "coreItems": [
      "Ogre Axe",
      "Mithril Hammer",
      "Phase Boots",
      "Black King Bar",
      "Pavise"
    ]
  },
  {
    "id": "mars",
    "numericId": 129,
    "name": "Mars",
    "shortName": "mars",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Initiator",
      "Disabler",
      "Durable"
    ],
    "overallWin": 0.49,
    "winByBracket": {
      "herald": 0.472,
      "guardian": 0.483,
      "crusader": 0.481,
      "archon": 0.495,
      "legend": 0.495,
      "ancient": 0.492,
      "divine": 0.483
    },
    "pickByBracket": {
      "herald": 1744,
      "guardian": 5796,
      "crusader": 13528,
      "archon": 29464,
      "legend": 40439,
      "ancient": 30663,
      "divine": 25366
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "medusa",
    "numericId": 94,
    "name": "Medusa",
    "shortName": "medusa",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Disabler",
      "Durable"
    ],
    "overallWin": 0.509,
    "winByBracket": {
      "herald": 0.516,
      "guardian": 0.524,
      "crusader": 0.518,
      "archon": 0.508,
      "legend": 0.51,
      "ancient": 0.499,
      "divine": 0.48
    },
    "pickByBracket": {
      "herald": 1964,
      "guardian": 6600,
      "crusader": 13654,
      "archon": 22577,
      "legend": 21745,
      "ancient": 10266,
      "divine": 5305
    },
    "counters": [],
    "weakAgainst": [
      "shadow-fiend",
      "rubick",
      "doom",
      "snapfire",
      "disruptor",
      "windranger"
    ],
    "startItems": [
      "Iron Branch",
      "Magic Stick",
      "Circlet",
      "Enchanted Mango",
      "Magic Wand",
      "Quelling Blade"
    ],
    "coreItems": [
      "Manta Style",
      "Diadem",
      "Yasha",
      "Claymore",
      "Eaglesong"
    ]
  },
  {
    "id": "meepo",
    "numericId": 82,
    "name": "Meepo",
    "shortName": "meepo",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Nuker",
      "Disabler",
      "Initiator",
      "Pusher"
    ],
    "overallWin": 0.549,
    "winByBracket": {
      "herald": 0.546,
      "guardian": 0.54,
      "crusader": 0.542,
      "archon": 0.549,
      "legend": 0.557,
      "ancient": 0.551,
      "divine": 0.544
    },
    "pickByBracket": {
      "herald": 1998,
      "guardian": 6286,
      "crusader": 11483,
      "archon": 16101,
      "legend": 15607,
      "ancient": 9136,
      "divine": 7096
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Slippers of Agility",
      "Tango",
      "Quelling Blade",
      "Observer Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Blade of Alacrity",
      "Sange and Yasha",
      "Sange",
      "Staff of Wizardry"
    ]
  },
  {
    "id": "mirana",
    "numericId": 9,
    "name": "Mirana",
    "shortName": "mirana",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Support",
      "Escape",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.502,
    "winByBracket": {
      "herald": 0.51,
      "guardian": 0.51,
      "crusader": 0.508,
      "archon": 0.504,
      "legend": 0.501,
      "ancient": 0.497,
      "divine": 0.492
    },
    "pickByBracket": {
      "herald": 3712,
      "guardian": 14352,
      "crusader": 33522,
      "archon": 64397,
      "legend": 70722,
      "ancient": 39114,
      "divine": 25866
    },
    "counters": [
      "storm-spirit",
      "underlord",
      "slardar",
      "dark-seer",
      "shadow-fiend",
      "undying"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "timbersaw",
      "ember-spirit",
      "tidehunter",
      "beastmaster",
      "slark"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Faerie Fire",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Essence Distiller",
      "Arcane Boots",
      "Eul's Scepter of Divinity",
      "Vitality Booster"
    ]
  },
  {
    "id": "monkey-king",
    "numericId": 114,
    "name": "Monkey King",
    "shortName": "monkey_king",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Disabler",
      "Initiator"
    ],
    "overallWin": 0.509,
    "winByBracket": {
      "herald": 0.503,
      "guardian": 0.497,
      "crusader": 0.499,
      "archon": 0.504,
      "legend": 0.511,
      "ancient": 0.514,
      "divine": 0.521
    },
    "pickByBracket": {
      "herald": 7964,
      "guardian": 27346,
      "crusader": 62630,
      "archon": 118133,
      "legend": 143687,
      "ancient": 93575,
      "divine": 74627
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "morphling",
    "numericId": 10,
    "name": "Morphling",
    "shortName": "morphling",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Escape",
      "Durable",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.474,
    "winByBracket": {
      "herald": 0.473,
      "guardian": 0.482,
      "crusader": 0.474,
      "archon": 0.474,
      "legend": 0.472,
      "ancient": 0.475,
      "divine": 0.477
    },
    "pickByBracket": {
      "herald": 2182,
      "guardian": 7517,
      "crusader": 16846,
      "archon": 30702,
      "legend": 33620,
      "ancient": 21210,
      "divine": 16800
    },
    "counters": [
      "weaver",
      "queen-of-pain",
      "invoker",
      "razor",
      "warlock",
      "rubick"
    ],
    "weakAgainst": [
      "pudge",
      "treant-protector",
      "ursa",
      "lion",
      "spirit-breaker",
      "snapfire"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Magic Wand",
      "Faerie Fire",
      "Tango",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Diadem",
      "Yasha",
      "Manta Style",
      "Vladmir's Offering"
    ]
  },
  {
    "id": "muerta",
    "numericId": 138,
    "name": "Muerta",
    "shortName": "muerta",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.508,
    "winByBracket": {
      "herald": 0.495,
      "guardian": 0.511,
      "crusader": 0.508,
      "archon": 0.509,
      "legend": 0.51,
      "ancient": 0.506,
      "divine": 0.501
    },
    "pickByBracket": {
      "herald": 2527,
      "guardian": 7467,
      "crusader": 14591,
      "archon": 22903,
      "legend": 24150,
      "ancient": 14109,
      "divine": 10342
    },
    "counters": [
      "bristleback",
      "dark-willow",
      "techies",
      "tusk",
      "lich",
      "morphling"
    ],
    "weakAgainst": [
      "lifestealer",
      "treant-protector",
      "ursa",
      "shadow-demon",
      "doom",
      "primal-beast"
    ],
    "startItems": [
      "Faerie Fire",
      "Iron Branch",
      "Magic Wand",
      "Tango",
      "Circlet",
      "Magic Stick"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Blade of Alacrity",
      "Maelstrom",
      "Dragon Lance",
      "Staff of Wizardry"
    ]
  },
  {
    "id": "naga-siren",
    "numericId": 89,
    "name": "Naga Siren",
    "shortName": "naga_siren",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Support",
      "Pusher",
      "Disabler",
      "Initiator",
      "Escape"
    ],
    "overallWin": 0.494,
    "winByBracket": {
      "herald": 0.512,
      "guardian": 0.505,
      "crusader": 0.498,
      "archon": 0.49,
      "legend": 0.487,
      "ancient": 0.485,
      "divine": 0.5
    },
    "pickByBracket": {
      "herald": 1761,
      "guardian": 5314,
      "crusader": 9250,
      "archon": 11437,
      "legend": 9337,
      "ancient": 4690,
      "divine": 3441
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Slippers of Agility",
      "Tango",
      "Quelling Blade",
      "Magic Stick"
    ],
    "coreItems": [
      "Claymore",
      "Manta Style",
      "Diadem",
      "Blitz Knuckles",
      "Oblivion Staff"
    ]
  },
  {
    "id": "nature-s-prophet",
    "numericId": 53,
    "name": "Nature's Prophet",
    "shortName": "furion",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Pusher",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.417,
    "winByBracket": {
      "herald": 0.464,
      "guardian": 0.443,
      "crusader": 0.422,
      "archon": 0.406,
      "legend": 0.409,
      "ancient": 0.415,
      "divine": 0.43
    },
    "pickByBracket": {
      "herald": 5833,
      "guardian": 18983,
      "crusader": 37632,
      "archon": 58224,
      "legend": 52705,
      "ancient": 26260,
      "divine": 16320
    },
    "counters": [
      "pangolier",
      "queen-of-pain",
      "clockwerk",
      "undying",
      "dark-willow",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "timbersaw",
      "jakiro",
      "pudge",
      "kez",
      "ember-spirit",
      "snapfire"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Faerie Fire",
      "Tango",
      "Observer Ward",
      "Magic Stick"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Blade of Alacrity",
      "Hyperstone",
      "Maelstrom",
      "Mjollnir"
    ]
  },
  {
    "id": "necrophos",
    "numericId": 36,
    "name": "Necrophos",
    "shortName": "necrolyte",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Durable",
      "Disabler"
    ],
    "overallWin": 0.475,
    "winByBracket": {
      "herald": 0.502,
      "guardian": 0.493,
      "crusader": 0.484,
      "archon": 0.478,
      "legend": 0.469,
      "ancient": 0.463,
      "divine": 0.459
    },
    "pickByBracket": {
      "herald": 6778,
      "guardian": 23299,
      "crusader": 48910,
      "archon": 82968,
      "legend": 84099,
      "ancient": 43723,
      "divine": 24730
    },
    "counters": [
      "underlord",
      "disruptor",
      "bristleback",
      "timbersaw",
      "axe",
      "mars"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "invoker",
      "kez",
      "centaur-warrunner",
      "jakiro",
      "muerta"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Circlet",
      "Tango",
      "Magic Stick",
      "Magic Wand"
    ],
    "coreItems": [
      "Radiance",
      "Talisman of Evasion",
      "Aghanim's Shard",
      "Sacred Relic",
      "Boots of Travel"
    ]
  },
  {
    "id": "night-stalker",
    "numericId": 60,
    "name": "Night Stalker",
    "shortName": "night_stalker",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Initiator",
      "Durable",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.516,
    "winByBracket": {
      "herald": 0.499,
      "guardian": 0.489,
      "crusader": 0.497,
      "archon": 0.515,
      "legend": 0.52,
      "ancient": 0.523,
      "divine": 0.523
    },
    "pickByBracket": {
      "herald": 2434,
      "guardian": 9207,
      "crusader": 21767,
      "archon": 42426,
      "legend": 53920,
      "ancient": 34464,
      "divine": 25942
    },
    "counters": [
      "puck",
      "snapfire",
      "axe"
    ],
    "weakAgainst": [
      "shadow-fiend",
      "disruptor",
      "hoodwink",
      "rubick",
      "tiny",
      "tidehunter"
    ],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "nyx-assassin",
    "numericId": 88,
    "name": "Nyx Assassin",
    "shortName": "nyx_assassin",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Disabler",
      "Nuker",
      "Initiator",
      "Escape"
    ],
    "overallWin": 0.524,
    "winByBracket": {
      "herald": 0.524,
      "guardian": 0.51,
      "crusader": 0.515,
      "archon": 0.521,
      "legend": 0.526,
      "ancient": 0.529,
      "divine": 0.533
    },
    "pickByBracket": {
      "herald": 3399,
      "guardian": 13051,
      "crusader": 29141,
      "archon": 54656,
      "legend": 66164,
      "ancient": 43320,
      "divine": 35264
    },
    "counters": [
      "void-spirit",
      "skywrath-mage",
      "timbersaw",
      "puck",
      "hoodwink",
      "tidehunter"
    ],
    "weakAgainst": [
      "largo",
      "doom",
      "techies",
      "pangolier",
      "axe",
      "shadow-demon"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Sentry Ward",
      "Observer and Sentry Wards",
      "Faerie Fire"
    ],
    "coreItems": [
      "Vitality Booster",
      "Essence Distiller",
      "Consecrated Wraps",
      "Staff of Wizardry",
      "Blink Dagger"
    ]
  },
  {
    "id": "ogre-magi",
    "numericId": 84,
    "name": "Ogre Magi",
    "shortName": "ogre_magi",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Nuker",
      "Disabler",
      "Durable",
      "Initiator"
    ],
    "overallWin": 0.505,
    "winByBracket": {
      "herald": 0.522,
      "guardian": 0.518,
      "crusader": 0.51,
      "archon": 0.507,
      "legend": 0.504,
      "ancient": 0.495,
      "divine": 0.489
    },
    "pickByBracket": {
      "herald": 9591,
      "guardian": 36191,
      "crusader": 77248,
      "archon": 129673,
      "legend": 124579,
      "ancient": 60485,
      "divine": 29808
    },
    "counters": [
      "bristleback",
      "marci",
      "terrorblade",
      "zeus",
      "faceless-void",
      "chaos-knight"
    ],
    "weakAgainst": [
      "treant-protector",
      "phoenix",
      "dawnbreaker",
      "kez",
      "slardar",
      "techies"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Tango",
      "Iron Branch",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Sentry Ward"
    ],
    "coreItems": [
      "Arcane Boots",
      "Hand of Midas",
      "Ogre Axe",
      "Staff of Wizardry",
      "Blink Dagger"
    ]
  },
  {
    "id": "omniknight",
    "numericId": 57,
    "name": "Omniknight",
    "shortName": "omniknight",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.542,
    "winByBracket": {
      "herald": 0.517,
      "guardian": 0.524,
      "crusader": 0.53,
      "archon": 0.535,
      "legend": 0.547,
      "ancient": 0.548,
      "divine": 0.547
    },
    "pickByBracket": {
      "herald": 2590,
      "guardian": 10405,
      "crusader": 24464,
      "archon": 53071,
      "legend": 71074,
      "ancient": 50369,
      "divine": 41013
    },
    "counters": [
      "shadow-fiend",
      "pudge"
    ],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Magic Stick"
    ],
    "coreItems": [
      "Ogre Axe",
      "Echo Sabre",
      "Broadsword",
      "Harpoon",
      "Diadem"
    ]
  },
  {
    "id": "oracle",
    "numericId": 111,
    "name": "Oracle",
    "shortName": "oracle",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.508,
    "winByBracket": {
      "herald": 0.459,
      "guardian": 0.47,
      "crusader": 0.482,
      "archon": 0.499,
      "legend": 0.512,
      "ancient": 0.526,
      "divine": 0.525
    },
    "pickByBracket": {
      "herald": 1455,
      "guardian": 5637,
      "crusader": 12489,
      "archon": 24268,
      "legend": 29515,
      "ancient": 20022,
      "divine": 16858
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Magic Stick",
      "Faerie Fire"
    ],
    "coreItems": [
      "Arcane Boots",
      "Blink Dagger",
      "Ghost Scepter",
      "Glimmer Cape",
      "Mekansm"
    ]
  },
  {
    "id": "outworld-devourer",
    "numericId": 76,
    "name": "Outworld Devourer",
    "shortName": "obsidian_destroyer",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.481,
    "winByBracket": {
      "herald": 0.443,
      "guardian": 0.453,
      "crusader": 0.462,
      "archon": 0.483,
      "legend": 0.487,
      "ancient": 0.488,
      "divine": 0.492
    },
    "pickByBracket": {
      "herald": 3345,
      "guardian": 10654,
      "crusader": 22464,
      "archon": 42163,
      "legend": 49076,
      "ancient": 29295,
      "divine": 19829
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "pangolier",
    "numericId": 120,
    "name": "Pangolier",
    "shortName": "pangolier",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Nuker",
      "Disabler",
      "Durable",
      "Escape",
      "Initiator"
    ],
    "overallWin": 0.454,
    "winByBracket": {
      "herald": 0.41,
      "guardian": 0.447,
      "crusader": 0.444,
      "archon": 0.45,
      "legend": 0.449,
      "ancient": 0.464,
      "divine": 0.47
    },
    "pickByBracket": {
      "herald": 1250,
      "guardian": 3643,
      "crusader": 8162,
      "archon": 15455,
      "legend": 19440,
      "ancient": 14026,
      "divine": 13427
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "phantom-assassin",
    "numericId": 44,
    "name": "Phantom Assassin",
    "shortName": "phantom_assassin",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape"
    ],
    "overallWin": 0.504,
    "winByBracket": {
      "herald": 0.513,
      "guardian": 0.511,
      "crusader": 0.508,
      "archon": 0.508,
      "legend": 0.503,
      "ancient": 0.498,
      "divine": 0.49
    },
    "pickByBracket": {
      "herald": 12058,
      "guardian": 39564,
      "crusader": 77737,
      "archon": 123311,
      "legend": 120583,
      "ancient": 65184,
      "divine": 42360
    },
    "counters": [
      "ogre-magi",
      "dragon-knight",
      "mars"
    ],
    "weakAgainst": [
      "rubick",
      "disruptor",
      "shadow-fiend",
      "sniper",
      "jakiro"
    ],
    "startItems": [
      "Iron Branch",
      "Quelling Blade",
      "Tango",
      "Magic Stick",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Broadsword",
      "Battle Fury",
      "Ogre Axe",
      "Desolator"
    ]
  },
  {
    "id": "phantom-lancer",
    "numericId": 12,
    "name": "Phantom Lancer",
    "shortName": "phantom_lancer",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Pusher",
      "Nuker"
    ],
    "overallWin": 0.513,
    "winByBracket": {
      "herald": 0.52,
      "guardian": 0.517,
      "crusader": 0.513,
      "archon": 0.513,
      "legend": 0.512,
      "ancient": 0.513,
      "divine": 0.506
    },
    "pickByBracket": {
      "herald": 7328,
      "guardian": 25370,
      "crusader": 51735,
      "archon": 82844,
      "legend": 78413,
      "ancient": 41491,
      "divine": 28419
    },
    "counters": [
      "mars"
    ],
    "weakAgainst": [
      "snapfire",
      "hoodwink",
      "rubick",
      "tusk",
      "shadow-fiend"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Quelling Blade",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Diadem",
      "Manta Style",
      "Ogre Axe",
      "Point Booster"
    ]
  },
  {
    "id": "phoenix",
    "numericId": 110,
    "name": "Phoenix",
    "shortName": "phoenix",
    "primaryAttr": "str",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Initiator",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.488,
    "winByBracket": {
      "herald": 0.479,
      "guardian": 0.463,
      "crusader": 0.475,
      "archon": 0.486,
      "legend": 0.487,
      "ancient": 0.494,
      "divine": 0.504
    },
    "pickByBracket": {
      "herald": 1354,
      "guardian": 5078,
      "crusader": 11822,
      "archon": 22812,
      "legend": 26071,
      "ancient": 16571,
      "divine": 13521
    },
    "counters": [
      "dark-seer",
      "marci",
      "razor",
      "ogre-magi",
      "bristleback",
      "void-spirit"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "juggernaut",
      "bane",
      "huskar",
      "earth-spirit",
      "doom"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Blood Grenade",
      "Smoke of Deceit",
      "Observer and Sentry Wards"
    ],
    "coreItems": [
      "Aghanim's Shard",
      "Platemail",
      "Spirit Vessel",
      "Diadem",
      "Staff of Wizardry"
    ]
  },
  {
    "id": "primal-beast",
    "numericId": 137,
    "name": "Primal Beast",
    "shortName": "primal_beast",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Durable",
      "Disabler"
    ],
    "overallWin": 0.493,
    "winByBracket": {
      "herald": 0.47,
      "guardian": 0.488,
      "crusader": 0.491,
      "archon": 0.491,
      "legend": 0.489,
      "ancient": 0.497,
      "divine": 0.499
    },
    "pickByBracket": {
      "herald": 2598,
      "guardian": 9372,
      "crusader": 21966,
      "archon": 43539,
      "legend": 57392,
      "ancient": 43722,
      "divine": 41678
    },
    "counters": [
      "shadow-shaman",
      "queen-of-pain",
      "centaur-warrunner",
      "techies",
      "snapfire",
      "warlock"
    ],
    "weakAgainst": [
      "clockwerk",
      "largo",
      "invoker",
      "razor",
      "kez",
      "shadow-demon"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Observer Ward",
      "Faerie Fire",
      "Magic Stick"
    ],
    "coreItems": [
      "Ogre Axe",
      "Mithril Hammer",
      "Blink Dagger",
      "Black King Bar",
      "Aghanim's Shard"
    ]
  },
  {
    "id": "puck",
    "numericId": 13,
    "name": "Puck",
    "shortName": "puck",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Initiator",
      "Disabler",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.484,
    "winByBracket": {
      "herald": 0.461,
      "guardian": 0.454,
      "crusader": 0.463,
      "archon": 0.467,
      "legend": 0.485,
      "ancient": 0.504,
      "divine": 0.51
    },
    "pickByBracket": {
      "herald": 1494,
      "guardian": 4481,
      "crusader": 9310,
      "archon": 17221,
      "legend": 21770,
      "ancient": 15430,
      "divine": 13859
    },
    "counters": [
      "silencer",
      "weaver",
      "marci",
      "skywrath-mage",
      "viper",
      "dark-willow"
    ],
    "weakAgainst": [
      "bane",
      "night-stalker",
      "nyx-assassin",
      "centaur-warrunner",
      "faceless-void",
      "axe"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Faerie Fire",
      "Circlet",
      "Magic Stick"
    ],
    "coreItems": [
      "Witch Blade",
      "Oblivion Staff",
      "Blink Dagger",
      "Blitz Knuckles",
      "Aghanim's Shard"
    ]
  },
  {
    "id": "pudge",
    "numericId": 14,
    "name": "Pudge",
    "shortName": "pudge",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Disabler",
      "Initiator",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.492,
    "winByBracket": {
      "herald": 0.52,
      "guardian": 0.51,
      "crusader": 0.505,
      "archon": 0.496,
      "legend": 0.487,
      "ancient": 0.483,
      "divine": 0.477
    },
    "pickByBracket": {
      "herald": 12571,
      "guardian": 47727,
      "crusader": 111959,
      "archon": 208380,
      "legend": 220296,
      "ancient": 126263,
      "divine": 90716
    },
    "counters": [
      "morphling",
      "lina",
      "gyrocopter",
      "dark-willow",
      "wraith-king",
      "clinkz"
    ],
    "weakAgainst": [
      "drow-ranger",
      "earth-spirit",
      "largo",
      "phoenix",
      "doom",
      "witch-doctor"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Circlet",
      "Observer and Sentry Wards",
      "Blood Grenade"
    ],
    "coreItems": [
      "Ogre Axe",
      "Blink Dagger",
      "Staff of Wizardry",
      "Point Booster",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "pugna",
    "numericId": 45,
    "name": "Pugna",
    "shortName": "pugna",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Nuker",
      "Pusher"
    ],
    "overallWin": 0.471,
    "winByBracket": {
      "herald": 0.464,
      "guardian": 0.441,
      "crusader": 0.456,
      "archon": 0.467,
      "legend": 0.476,
      "ancient": 0.486,
      "divine": 0.495
    },
    "pickByBracket": {
      "herald": 3562,
      "guardian": 11971,
      "crusader": 23996,
      "archon": 40552,
      "legend": 42194,
      "ancient": 24251,
      "divine": 15592
    },
    "counters": [
      "dragon-knight",
      "timbersaw",
      "disruptor",
      "tusk"
    ],
    "weakAgainst": [
      "jakiro",
      "snapfire",
      "shadow-fiend"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Faerie Fire",
      "Sentry Ward"
    ],
    "coreItems": [
      "Arcane Boots",
      "Glimmer Cape",
      "Aether Lens",
      "Staff of Wizardry",
      "Vitality Booster"
    ]
  },
  {
    "id": "queen-of-pain",
    "numericId": 39,
    "name": "Queen of Pain",
    "shortName": "queenofpain",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Escape"
    ],
    "overallWin": 0.484,
    "winByBracket": {
      "herald": 0.487,
      "guardian": 0.477,
      "crusader": 0.484,
      "archon": 0.482,
      "legend": 0.482,
      "ancient": 0.486,
      "divine": 0.489
    },
    "pickByBracket": {
      "herald": 4435,
      "guardian": 16059,
      "crusader": 37121,
      "archon": 73535,
      "legend": 88283,
      "ancient": 54727,
      "divine": 39609
    },
    "counters": [
      "timbersaw",
      "ursa",
      "sand-king",
      "marci",
      "shadow-shaman",
      "bristleback"
    ],
    "weakAgainst": [
      "largo",
      "keeper-of-the-light",
      "treant-protector",
      "pangolier",
      "morphling",
      "clockwerk"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Faerie Fire",
      "Magic Stick",
      "Sentry Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Staff of Wizardry",
      "Kaya",
      "Point Booster",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "razor",
    "numericId": 15,
    "name": "Razor",
    "shortName": "razor",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Durable",
      "Nuker",
      "Pusher"
    ],
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.506,
      "guardian": 0.493,
      "crusader": 0.505,
      "archon": 0.501,
      "legend": 0.505,
      "ancient": 0.491,
      "divine": 0.489
    },
    "pickByBracket": {
      "herald": 5015,
      "guardian": 14400,
      "crusader": 26930,
      "archon": 43799,
      "legend": 45697,
      "ancient": 25048,
      "divine": 14506
    },
    "counters": [
      "gyrocopter",
      "skywrath-mage",
      "marci",
      "ancient-apparition",
      "primal-beast",
      "warlock"
    ],
    "weakAgainst": [
      "treant-protector",
      "phoenix",
      "doom",
      "shadow-shaman",
      "hoodwink",
      "pangolier"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Faerie Fire",
      "Magic Stick",
      "Slippers of Agility"
    ],
    "coreItems": [
      "Ogre Axe",
      "Yasha",
      "Blade of Alacrity",
      "Mithril Hammer",
      "Black King Bar"
    ]
  },
  {
    "id": "riki",
    "numericId": 32,
    "name": "Riki",
    "shortName": "riki",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.539,
    "winByBracket": {
      "herald": 0.531,
      "guardian": 0.546,
      "crusader": 0.545,
      "archon": 0.545,
      "legend": 0.541,
      "ancient": 0.53,
      "divine": 0.522
    },
    "pickByBracket": {
      "herald": 7000,
      "guardian": 24392,
      "crusader": 51858,
      "archon": 92596,
      "legend": 98717,
      "ancient": 57290,
      "divine": 39081
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "ring-master",
    "numericId": 131,
    "name": "Ring Master",
    "shortName": "ringmaster",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Escape",
      "Disabler"
    ],
    "overallWin": 0.488,
    "winByBracket": {
      "herald": 0.488,
      "guardian": 0.48,
      "crusader": 0.477,
      "archon": 0.484,
      "legend": 0.489,
      "ancient": 0.493,
      "divine": 0.494
    },
    "pickByBracket": {
      "herald": 1947,
      "guardian": 7778,
      "crusader": 18702,
      "archon": 35496,
      "legend": 44380,
      "ancient": 30968,
      "divine": 27125
    },
    "counters": [
      "skywrath-mage",
      "timbersaw",
      "sven",
      "viper",
      "undying",
      "axe"
    ],
    "weakAgainst": [
      "alchemist",
      "keeper-of-the-light",
      "shadow-demon",
      "treant-protector",
      "invoker",
      "grimstroke"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Sentry Ward"
    ],
    "coreItems": [
      "Arcane Boots",
      "Blink Dagger",
      "Essence Distiller",
      "Staff of Wizardry",
      "Pavise"
    ]
  },
  {
    "id": "rubick",
    "numericId": 86,
    "name": "Rubick",
    "shortName": "rubick",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.486,
    "winByBracket": {
      "herald": 0.478,
      "guardian": 0.475,
      "crusader": 0.483,
      "archon": 0.48,
      "legend": 0.485,
      "ancient": 0.493,
      "divine": 0.495
    },
    "pickByBracket": {
      "herald": 5655,
      "guardian": 22315,
      "crusader": 54903,
      "archon": 117746,
      "legend": 157801,
      "ancient": 105997,
      "divine": 79339
    },
    "counters": [
      "medusa",
      "phantom-assassin",
      "weaver",
      "phantom-lancer",
      "undying",
      "ancient-apparition"
    ],
    "weakAgainst": [
      "earth-spirit",
      "enigma",
      "lone-druid",
      "bane",
      "lycan",
      "mirana"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Essence Distiller",
      "Aghanim's Shard",
      "Blink Dagger",
      "Arcane Boots",
      "Vitality Booster"
    ]
  },
  {
    "id": "sand-king",
    "numericId": 16,
    "name": "Sand King",
    "shortName": "sand_king",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Disabler",
      "Support",
      "Nuker",
      "Escape"
    ],
    "overallWin": 0.52,
    "winByBracket": {
      "herald": 0.537,
      "guardian": 0.529,
      "crusader": 0.523,
      "archon": 0.525,
      "legend": 0.521,
      "ancient": 0.515,
      "divine": 0.509
    },
    "pickByBracket": {
      "herald": 5153,
      "guardian": 18855,
      "crusader": 43521,
      "archon": 87524,
      "legend": 113727,
      "ancient": 77692,
      "divine": 63646
    },
    "counters": [
      "lion",
      "disruptor",
      "void-spirit",
      "dark-willow",
      "jakiro",
      "underlord"
    ],
    "weakAgainst": [
      "largo",
      "kez",
      "dragon-knight",
      "invoker",
      "phoenix",
      "queen-of-pain"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Sentry Ward",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Ogre Axe",
      "Staff of Wizardry",
      "Blade of Alacrity",
      "Aghanim's Scepter",
      "Point Booster"
    ]
  },
  {
    "id": "shadow-demon",
    "numericId": 79,
    "name": "Shadow Demon",
    "shortName": "shadow_demon",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Initiator",
      "Nuker"
    ],
    "overallWin": 0.477,
    "winByBracket": {
      "herald": 0.42,
      "guardian": 0.425,
      "crusader": 0.449,
      "archon": 0.475,
      "legend": 0.48,
      "ancient": 0.494,
      "divine": 0.493
    },
    "pickByBracket": {
      "herald": 1829,
      "guardian": 5950,
      "crusader": 13436,
      "archon": 26348,
      "legend": 33990,
      "ancient": 23330,
      "divine": 23357
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "shadow-fiend",
    "numericId": 11,
    "name": "Shadow Fiend",
    "shortName": "nevermore",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker"
    ],
    "overallWin": 0.474,
    "winByBracket": {
      "herald": 0.466,
      "guardian": 0.477,
      "crusader": 0.48,
      "archon": 0.478,
      "legend": 0.471,
      "ancient": 0.473,
      "divine": 0.453
    },
    "pickByBracket": {
      "herald": 7889,
      "guardian": 23817,
      "crusader": 48298,
      "archon": 79289,
      "legend": 75727,
      "ancient": 38245,
      "divine": 21700
    },
    "counters": [
      "medusa",
      "earthshaker",
      "night-stalker",
      "undying",
      "slark",
      "disruptor"
    ],
    "weakAgainst": [
      "enigma",
      "venomancer",
      "lone-druid",
      "mirana",
      "monkey-king",
      "phoenix"
    ],
    "startItems": [
      "Faerie Fire",
      "Iron Branch",
      "Tango",
      "Magic Wand",
      "Circlet",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Dragon Lance",
      "Yasha",
      "Staff of Wizardry",
      "Manta Style"
    ]
  },
  {
    "id": "shadow-shaman",
    "numericId": 27,
    "name": "Shadow Shaman",
    "shortName": "shadow_shaman",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Pusher",
      "Disabler",
      "Nuker",
      "Initiator"
    ],
    "overallWin": 0.529,
    "winByBracket": {
      "herald": 0.529,
      "guardian": 0.531,
      "crusader": 0.529,
      "archon": 0.53,
      "legend": 0.532,
      "ancient": 0.527,
      "divine": 0.52
    },
    "pickByBracket": {
      "herald": 9546,
      "guardian": 34310,
      "crusader": 70133,
      "archon": 116102,
      "legend": 116200,
      "ancient": 61268,
      "divine": 35314
    },
    "counters": [
      "kunkka",
      "razor",
      "ring-master",
      "nature-s-prophet",
      "bristleback",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "batrider",
      "dawnbreaker",
      "hoodwink",
      "primal-beast",
      "beastmaster",
      "sniper"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Sentry Ward",
      "Faerie Fire"
    ],
    "coreItems": [
      "Blink Dagger",
      "Arcane Boots",
      "Aether Lens",
      "Staff of Wizardry",
      "Aghanim's Shard"
    ]
  },
  {
    "id": "silencer",
    "numericId": 75,
    "name": "Silencer",
    "shortName": "silencer",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Support",
      "Disabler",
      "Initiator",
      "Nuker"
    ],
    "overallWin": 0.529,
    "winByBracket": {
      "herald": 0.56,
      "guardian": 0.544,
      "crusader": 0.537,
      "archon": 0.533,
      "legend": 0.525,
      "ancient": 0.521,
      "divine": 0.514
    },
    "pickByBracket": {
      "herald": 5553,
      "guardian": 22269,
      "crusader": 50947,
      "archon": 94085,
      "legend": 99376,
      "ancient": 53822,
      "divine": 32448
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "skywrath-mage",
    "numericId": 101,
    "name": "Skywrath Mage",
    "shortName": "skywrath_mage",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.497,
    "winByBracket": {
      "herald": 0.491,
      "guardian": 0.502,
      "crusader": 0.499,
      "archon": 0.496,
      "legend": 0.499,
      "ancient": 0.496,
      "divine": 0.493
    },
    "pickByBracket": {
      "herald": 8022,
      "guardian": 27319,
      "crusader": 55592,
      "archon": 91151,
      "legend": 91161,
      "ancient": 49732,
      "divine": 32892
    },
    "counters": [
      "ancient-apparition",
      "anti-mage",
      "queen-of-pain",
      "dragon-knight",
      "witch-doctor",
      "lina"
    ],
    "weakAgainst": [
      "treant-protector",
      "monkey-king",
      "clinkz",
      "nyx-assassin",
      "viper",
      "ring-master"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Mantle of Intelligence"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Arcane Boots",
      "Vitality Booster",
      "Rod of Atos",
      "Aghanim's Shard"
    ]
  },
  {
    "id": "slardar",
    "numericId": 28,
    "name": "Slardar",
    "shortName": "slardar",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Durable",
      "Initiator",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.509,
      "guardian": 0.514,
      "crusader": 0.514,
      "archon": 0.502,
      "legend": 0.496,
      "ancient": 0.494,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 3855,
      "guardian": 13526,
      "crusader": 27382,
      "archon": 45638,
      "legend": 44636,
      "ancient": 23842,
      "divine": 13612
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "slark",
    "numericId": 93,
    "name": "Slark",
    "shortName": "slark",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.495,
    "winByBracket": {
      "herald": 0.545,
      "guardian": 0.518,
      "crusader": 0.509,
      "archon": 0.496,
      "legend": 0.485,
      "ancient": 0.488,
      "divine": 0.495
    },
    "pickByBracket": {
      "herald": 5750,
      "guardian": 20635,
      "crusader": 46760,
      "archon": 89514,
      "legend": 105309,
      "ancient": 63818,
      "divine": 46228
    },
    "counters": [
      "warlock",
      "beastmaster",
      "earth-spirit",
      "dark-willow",
      "hoodwink",
      "ember-spirit"
    ],
    "weakAgainst": [
      "leshrac",
      "witch-doctor",
      "techies",
      "treant-protector",
      "spirit-breaker",
      "shadow-fiend"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Faerie Fire",
      "Tango",
      "Magic Stick",
      "Quelling Blade"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Diffusal Blade",
      "Ogre Axe",
      "Staff of Wizardry",
      "Point Booster"
    ]
  },
  {
    "id": "snapfire",
    "numericId": 128,
    "name": "Snapfire",
    "shortName": "snapfire",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.454,
    "winByBracket": {
      "herald": 0.454,
      "guardian": 0.469,
      "crusader": 0.464,
      "archon": 0.451,
      "legend": 0.458,
      "ancient": 0.444,
      "divine": 0.446
    },
    "pickByBracket": {
      "herald": 2591,
      "guardian": 9527,
      "crusader": 21726,
      "archon": 41931,
      "legend": 50173,
      "ancient": 31029,
      "divine": 19361
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "sniper",
    "numericId": 35,
    "name": "Sniper",
    "shortName": "sniper",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker"
    ],
    "overallWin": 0.506,
    "winByBracket": {
      "herald": 0.519,
      "guardian": 0.517,
      "crusader": 0.514,
      "archon": 0.509,
      "legend": 0.506,
      "ancient": 0.495,
      "divine": 0.483
    },
    "pickByBracket": {
      "herald": 14533,
      "guardian": 48576,
      "crusader": 99469,
      "archon": 165526,
      "legend": 160002,
      "ancient": 76570,
      "divine": 36223
    },
    "counters": [
      "sven",
      "ursa",
      "zeus",
      "lich",
      "juggernaut",
      "tiny"
    ],
    "weakAgainst": [
      "warlock",
      "tidehunter",
      "doom",
      "axe",
      "rubick",
      "kez"
    ],
    "startItems": [
      "Iron Branch",
      "Slippers of Agility",
      "Circlet",
      "Observer Ward",
      "Tango",
      "Faerie Fire"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Dragon Lance",
      "Mithril Hammer",
      "Staff of Wizardry",
      "Maelstrom"
    ]
  },
  {
    "id": "spectre",
    "numericId": 67,
    "name": "Spectre",
    "shortName": "spectre",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Durable",
      "Escape"
    ],
    "overallWin": 0.545,
    "winByBracket": {
      "herald": 0.544,
      "guardian": 0.549,
      "crusader": 0.544,
      "archon": 0.549,
      "legend": 0.544,
      "ancient": 0.543,
      "divine": 0.541
    },
    "pickByBracket": {
      "herald": 4512,
      "guardian": 17646,
      "crusader": 40177,
      "archon": 71332,
      "legend": 69002,
      "ancient": 34155,
      "divine": 19206
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "spirit-breaker",
    "numericId": 71,
    "name": "Spirit Breaker",
    "shortName": "spirit_breaker",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Initiator",
      "Disabler",
      "Durable",
      "Escape"
    ],
    "overallWin": 0.481,
    "winByBracket": {
      "herald": 0.496,
      "guardian": 0.494,
      "crusader": 0.488,
      "archon": 0.483,
      "legend": 0.476,
      "ancient": 0.474,
      "divine": 0.476
    },
    "pickByBracket": {
      "herald": 8906,
      "guardian": 30090,
      "crusader": 62191,
      "archon": 104852,
      "legend": 109692,
      "ancient": 60742,
      "divine": 40211
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "storm-spirit",
    "numericId": 17,
    "name": "Storm Spirit",
    "shortName": "storm_spirit",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Escape",
      "Nuker",
      "Initiator",
      "Disabler"
    ],
    "overallWin": 0.492,
    "winByBracket": {
      "herald": 0.466,
      "guardian": 0.482,
      "crusader": 0.481,
      "archon": 0.488,
      "legend": 0.494,
      "ancient": 0.497,
      "divine": 0.503
    },
    "pickByBracket": {
      "herald": 3512,
      "guardian": 11305,
      "crusader": 23851,
      "archon": 42403,
      "legend": 48904,
      "ancient": 32597,
      "divine": 26319
    },
    "counters": [
      "templar-assassin",
      "queen-of-pain",
      "alchemist",
      "undying",
      "lich",
      "dark-seer"
    ],
    "weakAgainst": [
      "mirana",
      "treant-protector",
      "huskar",
      "dawnbreaker",
      "leshrac",
      "sniper"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Magic Stick",
      "Sentry Ward"
    ],
    "coreItems": [
      "Ogre Axe",
      "Oblivion Staff",
      "Staff of Wizardry",
      "Kaya",
      "Blitz Knuckles"
    ]
  },
  {
    "id": "sven",
    "numericId": 18,
    "name": "Sven",
    "shortName": "sven",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Disabler",
      "Initiator",
      "Durable",
      "Nuker"
    ],
    "overallWin": 0.516,
    "winByBracket": {
      "herald": 0.484,
      "guardian": 0.503,
      "crusader": 0.508,
      "archon": 0.513,
      "legend": 0.52,
      "ancient": 0.521,
      "divine": 0.522
    },
    "pickByBracket": {
      "herald": 6335,
      "guardian": 21891,
      "crusader": 46162,
      "archon": 81776,
      "legend": 94030,
      "ancient": 60863,
      "divine": 49253
    },
    "counters": [
      "dark-seer",
      "ursa",
      "skywrath-mage",
      "lina",
      "crystal-maiden",
      "centaur-warrunner"
    ],
    "weakAgainst": [
      "sniper",
      "lion",
      "brewmaster",
      "ring-master",
      "invoker",
      "spirit-breaker"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Quelling Blade",
      "Magic Stick",
      "Tango",
      "Faerie Fire"
    ],
    "coreItems": [
      "Ogre Axe",
      "Broadsword",
      "Echo Sabre",
      "Blink Dagger",
      "Mithril Hammer"
    ]
  },
  {
    "id": "techies",
    "numericId": 105,
    "name": "Techies",
    "shortName": "techies",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.507,
    "winByBracket": {
      "herald": 0.507,
      "guardian": 0.504,
      "crusader": 0.507,
      "archon": 0.505,
      "legend": 0.509,
      "ancient": 0.51,
      "divine": 0.509
    },
    "pickByBracket": {
      "herald": 5669,
      "guardian": 19918,
      "crusader": 41506,
      "archon": 69009,
      "legend": 69011,
      "ancient": 39464,
      "divine": 28472
    },
    "counters": [
      "disruptor",
      "viper",
      "undying",
      "ogre-magi",
      "crystal-maiden",
      "slark"
    ],
    "weakAgainst": [
      "monkey-king",
      "bane",
      "timbersaw",
      "jakiro",
      "phoenix",
      "muerta"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Arcane Boots",
      "Pavise",
      "Vitality Booster",
      "Solar Crest",
      "Consecrated Wraps"
    ]
  },
  {
    "id": "templar-assassin",
    "numericId": 46,
    "name": "Templar Assassin",
    "shortName": "templar_assassin",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Escape"
    ],
    "overallWin": 0.459,
    "winByBracket": {
      "herald": 0.466,
      "guardian": 0.439,
      "crusader": 0.453,
      "archon": 0.46,
      "legend": 0.462,
      "ancient": 0.467,
      "divine": 0.461
    },
    "pickByBracket": {
      "herald": 3209,
      "guardian": 10711,
      "crusader": 21210,
      "archon": 33559,
      "legend": 31635,
      "ancient": 16712,
      "divine": 10973
    },
    "counters": [
      "crystal-maiden",
      "kunkka",
      "clinkz",
      "lion",
      "void-spirit",
      "lina"
    ],
    "weakAgainst": [
      "treant-protector",
      "monkey-king",
      "storm-spirit",
      "kez",
      "largo",
      "underlord"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Tango",
      "Circlet",
      "Magic Wand",
      "Magic Stick"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Desolator",
      "Blink Dagger",
      "Dragon Lance",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "terrorblade",
    "numericId": 109,
    "name": "Terrorblade",
    "shortName": "terrorblade",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Pusher",
      "Nuker"
    ],
    "overallWin": 0.46,
    "winByBracket": {
      "herald": 0.462,
      "guardian": 0.454,
      "crusader": 0.46,
      "archon": 0.461,
      "legend": 0.453,
      "ancient": 0.468,
      "divine": 0.47
    },
    "pickByBracket": {
      "herald": 2448,
      "guardian": 7346,
      "crusader": 13846,
      "archon": 20701,
      "legend": 19686,
      "ancient": 11254,
      "divine": 10123
    },
    "counters": [
      "void-spirit",
      "dazzle",
      "disruptor",
      "beastmaster",
      "underlord",
      "pangolier"
    ],
    "weakAgainst": [
      "centaur-warrunner",
      "ember-spirit",
      "ogre-magi",
      "largo",
      "dark-willow",
      "jakiro"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Quelling Blade",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Diadem",
      "Manta Style",
      "Yasha",
      "Dragon Lance"
    ]
  },
  {
    "id": "tidehunter",
    "numericId": 29,
    "name": "Tidehunter",
    "shortName": "tidehunter",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Durable",
      "Disabler",
      "Nuker",
      "Carry"
    ],
    "overallWin": 0.497,
    "winByBracket": {
      "herald": 0.514,
      "guardian": 0.503,
      "crusader": 0.509,
      "archon": 0.502,
      "legend": 0.497,
      "ancient": 0.485,
      "divine": 0.481
    },
    "pickByBracket": {
      "herald": 3967,
      "guardian": 14898,
      "crusader": 34103,
      "archon": 63663,
      "legend": 68402,
      "ancient": 38148,
      "divine": 21843
    },
    "counters": [
      "sniper",
      "dragon-knight",
      "spirit-breaker",
      "necrophos",
      "crystal-maiden",
      "mirana"
    ],
    "weakAgainst": [
      "clockwerk",
      "treant-protector",
      "huskar",
      "ember-spirit",
      "snapfire",
      "alchemist"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Magic Stick",
      "Circlet",
      "Quelling Blade"
    ],
    "coreItems": [
      "Blink Dagger",
      "Staff of Wizardry",
      "Ogre Axe",
      "Point Booster",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "timbersaw",
    "numericId": 98,
    "name": "Timbersaw",
    "shortName": "shredder",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Nuker",
      "Durable",
      "Escape"
    ],
    "overallWin": 0.446,
    "winByBracket": {
      "herald": 0.453,
      "guardian": 0.454,
      "crusader": 0.448,
      "archon": 0.442,
      "legend": 0.446,
      "ancient": 0.445,
      "divine": 0.445
    },
    "pickByBracket": {
      "herald": 2253,
      "guardian": 7534,
      "crusader": 16875,
      "archon": 28495,
      "legend": 32653,
      "ancient": 21036,
      "divine": 16647
    },
    "counters": [
      "dawnbreaker",
      "nature-s-prophet",
      "techies",
      "lina",
      "drow-ranger",
      "hoodwink"
    ],
    "weakAgainst": [
      "doom",
      "batrider",
      "nyx-assassin",
      "largo",
      "ring-master",
      "treant-protector"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Circlet",
      "Magic Stick",
      "Quelling Blade"
    ],
    "coreItems": [
      "Ogre Axe",
      "Kaya",
      "Sange",
      "Kaya and Sange",
      "Staff of Wizardry"
    ]
  },
  {
    "id": "tinker",
    "numericId": 34,
    "name": "Tinker",
    "shortName": "tinker",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Nuker",
      "Pusher"
    ],
    "overallWin": 0.467,
    "winByBracket": {
      "herald": 0.442,
      "guardian": 0.451,
      "crusader": 0.458,
      "archon": 0.464,
      "legend": 0.467,
      "ancient": 0.478,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 2317,
      "guardian": 8194,
      "crusader": 17239,
      "archon": 27074,
      "legend": 27569,
      "ancient": 16841,
      "divine": 11558
    },
    "counters": [],
    "weakAgainst": [
      "jakiro",
      "lion",
      "shadow-fiend",
      "rubick"
    ],
    "startItems": [
      "Iron Branch",
      "Observer Ward",
      "Tango",
      "Faerie Fire",
      "Circlet",
      "Mantle of Intelligence"
    ],
    "coreItems": [
      "Ogre Axe",
      "Point Booster",
      "Staff of Wizardry",
      "Blink Dagger",
      "Blade of Alacrity"
    ]
  },
  {
    "id": "tiny",
    "numericId": 19,
    "name": "Tiny",
    "shortName": "tiny",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Nuker",
      "Pusher",
      "Initiator",
      "Durable",
      "Disabler"
    ],
    "overallWin": 0.459,
    "winByBracket": {
      "herald": 0.463,
      "guardian": 0.46,
      "crusader": 0.448,
      "archon": 0.452,
      "legend": 0.453,
      "ancient": 0.467,
      "divine": 0.48
    },
    "pickByBracket": {
      "herald": 3300,
      "guardian": 10309,
      "crusader": 19831,
      "archon": 33238,
      "legend": 36847,
      "ancient": 24668,
      "divine": 22755
    },
    "counters": [
      "weaver",
      "bristleback",
      "leshrac",
      "abaddon",
      "enchantress",
      "sand-king"
    ],
    "weakAgainst": [
      "enigma",
      "bane",
      "keeper-of-the-light",
      "chen",
      "sniper",
      "treant-protector"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Magic Stick",
      "Circlet",
      "Faerie Fire"
    ],
    "coreItems": [
      "Blink Dagger",
      "Ogre Axe",
      "Echo Sabre",
      "Mithril Hammer",
      "Broadsword"
    ]
  },
  {
    "id": "treant-protector",
    "numericId": 83,
    "name": "Treant Protector",
    "shortName": "treant",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Initiator",
      "Durable",
      "Disabler",
      "Escape"
    ],
    "overallWin": 0.465,
    "winByBracket": {
      "herald": 0.467,
      "guardian": 0.459,
      "crusader": 0.465,
      "archon": 0.467,
      "legend": 0.469,
      "ancient": 0.452,
      "divine": 0.467
    },
    "pickByBracket": {
      "herald": 1528,
      "guardian": 4834,
      "crusader": 9276,
      "archon": 14416,
      "legend": 13195,
      "ancient": 6807,
      "divine": 4116
    },
    "counters": [
      "gyrocopter",
      "invoker",
      "skywrath-mage",
      "spirit-breaker",
      "dawnbreaker",
      "razor"
    ],
    "weakAgainst": [],
    "startItems": [
      "Boots of Speed",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Smoke of Deceit",
      "Sentry Ward",
      "Observer Ward"
    ],
    "coreItems": [
      "Blink Dagger",
      "Arcane Boots",
      "Essence Distiller",
      "Pavise",
      "Solar Crest"
    ]
  },
  {
    "id": "troll-warlord",
    "numericId": 95,
    "name": "Troll Warlord",
    "shortName": "troll_warlord",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Pusher",
      "Disabler",
      "Durable"
    ],
    "overallWin": 0.535,
    "winByBracket": {
      "herald": 0.535,
      "guardian": 0.537,
      "crusader": 0.536,
      "archon": 0.54,
      "legend": 0.537,
      "ancient": 0.528,
      "divine": 0.525
    },
    "pickByBracket": {
      "herald": 4345,
      "guardian": 11945,
      "crusader": 21196,
      "archon": 31579,
      "legend": 31562,
      "ancient": 18322,
      "divine": 12925
    },
    "counters": [
      "slardar",
      "shadow-fiend",
      "jakiro",
      "rubick",
      "ogre-magi",
      "tusk"
    ],
    "weakAgainst": [
      "lion",
      "ursa",
      "dragon-knight",
      "warlock"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Quelling Blade",
      "Magic Stick",
      "Faerie Fire",
      "Circlet"
    ],
    "coreItems": [
      "Ogre Axe",
      "Broadsword",
      "Blade of Alacrity",
      "Battle Fury",
      "Yasha"
    ]
  },
  {
    "id": "tusk",
    "numericId": 100,
    "name": "Tusk",
    "shortName": "tusk",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Initiator",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.485,
    "winByBracket": {
      "herald": 0.456,
      "guardian": 0.462,
      "crusader": 0.469,
      "archon": 0.473,
      "legend": 0.489,
      "ancient": 0.496,
      "divine": 0.5
    },
    "pickByBracket": {
      "herald": 1712,
      "guardian": 6144,
      "crusader": 14023,
      "archon": 27359,
      "legend": 35023,
      "ancient": 26081,
      "divine": 22282
    },
    "counters": [
      "ancient-apparition",
      "marci",
      "void-spirit",
      "undying",
      "lifestealer",
      "magnus"
    ],
    "weakAgainst": [
      "treant-protector",
      "muerta",
      "batrider",
      "phoenix",
      "clockwerk",
      "venomancer"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Sentry Ward"
    ],
    "coreItems": [
      "Blink Dagger",
      "Phase Boots",
      "Ogre Axe",
      "Staff of Wizardry",
      "Mithril Hammer"
    ]
  },
  {
    "id": "underlord",
    "numericId": 108,
    "name": "Underlord",
    "shortName": "abyssal_underlord",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Nuker",
      "Disabler",
      "Durable",
      "Escape"
    ],
    "overallWin": 0.493,
    "winByBracket": {
      "herald": 0.507,
      "guardian": 0.509,
      "crusader": 0.507,
      "archon": 0.497,
      "legend": 0.489,
      "ancient": 0.479,
      "divine": 0.476
    },
    "pickByBracket": {
      "herald": 1746,
      "guardian": 6631,
      "crusader": 15709,
      "archon": 30177,
      "legend": 31246,
      "ancient": 16280,
      "divine": 8854
    },
    "counters": [
      "templar-assassin",
      "razor",
      "gyrocopter",
      "mars",
      "silencer",
      "batrider"
    ],
    "weakAgainst": [
      "treant-protector",
      "lone-druid",
      "drow-ranger",
      "mirana",
      "kez",
      "necrophos"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Magic Stick",
      "Circlet",
      "Enchanted Mango"
    ],
    "coreItems": [
      "Ogre Axe",
      "Staff of Wizardry",
      "Blade of Alacrity",
      "Aghanim's Shard",
      "Point Booster"
    ]
  },
  {
    "id": "undying",
    "numericId": 85,
    "name": "Undying",
    "shortName": "undying",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Support",
      "Durable",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.494,
      "guardian": 0.497,
      "crusader": 0.503,
      "archon": 0.502,
      "legend": 0.502,
      "ancient": 0.496,
      "divine": 0.498
    },
    "pickByBracket": {
      "herald": 5398,
      "guardian": 20429,
      "crusader": 45522,
      "archon": 79776,
      "legend": 79918,
      "ancient": 42801,
      "divine": 27760
    },
    "counters": [
      "lion",
      "invoker",
      "dragon-knight",
      "underlord",
      "lich",
      "void-spirit"
    ],
    "weakAgainst": [
      "treant-protector",
      "jakiro",
      "winter-wyvern",
      "beastmaster",
      "pangolier",
      "techies"
    ],
    "startItems": [
      "Iron Branch",
      "Enchanted Mango",
      "Tango",
      "Gauntlets of Strength",
      "Observer and Sentry Wards",
      "Blood Grenade"
    ],
    "coreItems": [
      "Aghanim's Shard",
      "Blink Dagger",
      "Vitality Booster",
      "Point Booster",
      "Soul Booster"
    ]
  },
  {
    "id": "ursa",
    "numericId": 70,
    "name": "Ursa",
    "shortName": "ursa",
    "primaryAttr": "agi",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Durable",
      "Disabler"
    ],
    "overallWin": 0.487,
    "winByBracket": {
      "herald": 0.442,
      "guardian": 0.457,
      "crusader": 0.472,
      "archon": 0.487,
      "legend": 0.496,
      "ancient": 0.498,
      "divine": 0.498
    },
    "pickByBracket": {
      "herald": 4718,
      "guardian": 14296,
      "crusader": 28220,
      "archon": 47178,
      "legend": 51540,
      "ancient": 30644,
      "divine": 19888
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "vengeful-spirit",
    "numericId": 20,
    "name": "Vengeful Spirit",
    "shortName": "vengefulspirit",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Initiator",
      "Disabler",
      "Nuker",
      "Escape"
    ],
    "overallWin": 0.532,
    "winByBracket": {
      "herald": 0.528,
      "guardian": 0.536,
      "crusader": 0.541,
      "archon": 0.534,
      "legend": 0.531,
      "ancient": 0.529,
      "divine": 0.522
    },
    "pickByBracket": {
      "herald": 4860,
      "guardian": 17421,
      "crusader": 37900,
      "archon": 66272,
      "legend": 70660,
      "ancient": 39050,
      "divine": 21167
    },
    "counters": [
      "lich",
      "shadow-shaman",
      "ursa",
      "disruptor",
      "lina",
      "queen-of-pain"
    ],
    "weakAgainst": [
      "rubick",
      "doom",
      "ogre-magi",
      "windranger",
      "crystal-maiden",
      "luna"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Circlet",
      "Magic Stick",
      "Observer and Sentry Wards"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Staff of Wizardry",
      "Specialist's Array",
      "Ogre Axe",
      "Broadsword"
    ]
  },
  {
    "id": "venomancer",
    "numericId": 40,
    "name": "Venomancer",
    "shortName": "venomancer",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Initiator",
      "Pusher",
      "Disabler"
    ],
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.486,
      "guardian": 0.488,
      "crusader": 0.495,
      "archon": 0.493,
      "legend": 0.489,
      "ancient": 0.484,
      "divine": 0.48
    },
    "pickByBracket": {
      "herald": 5238,
      "guardian": 18607,
      "crusader": 40560,
      "archon": 69900,
      "legend": 71222,
      "ancient": 37850,
      "divine": 22608
    },
    "counters": [
      "shadow-fiend",
      "snapfire",
      "tidehunter",
      "tusk",
      "void-spirit",
      "storm-spirit"
    ],
    "weakAgainst": [
      "ember-spirit",
      "doom",
      "axe",
      "slardar",
      "invoker",
      "pudge"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Sentry Ward"
    ],
    "coreItems": [
      "Arcane Boots",
      "Staff of Wizardry",
      "Diadem",
      "Spirit Vessel",
      "Pavise"
    ]
  },
  {
    "id": "viper",
    "numericId": 47,
    "name": "Viper",
    "shortName": "viper",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Durable",
      "Initiator",
      "Disabler"
    ],
    "overallWin": 0.485,
    "winByBracket": {
      "herald": 0.479,
      "guardian": 0.484,
      "crusader": 0.48,
      "archon": 0.482,
      "legend": 0.489,
      "ancient": 0.493,
      "divine": 0.493
    },
    "pickByBracket": {
      "herald": 9095,
      "guardian": 25776,
      "crusader": 43237,
      "archon": 61613,
      "legend": 55399,
      "ancient": 26754,
      "divine": 16206
    },
    "counters": [
      "dragon-knight",
      "skywrath-mage",
      "silencer",
      "pangolier",
      "bristleback",
      "ogre-magi"
    ],
    "weakAgainst": [
      "techies",
      "void-spirit",
      "shadow-demon",
      "beastmaster",
      "axe",
      "treant-protector"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Enchanted Mango"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Dragon Lance",
      "Staff of Wizardry",
      "Force Staff",
      "Hurricane Pike"
    ]
  },
  {
    "id": "visage",
    "numericId": 92,
    "name": "Visage",
    "shortName": "visage",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Durable",
      "Disabler",
      "Pusher"
    ],
    "overallWin": 0.535,
    "winByBracket": {
      "herald": 0.524,
      "guardian": 0.509,
      "crusader": 0.529,
      "archon": 0.525,
      "legend": 0.535,
      "ancient": 0.555,
      "divine": 0.549
    },
    "pickByBracket": {
      "herald": 1074,
      "guardian": 3663,
      "crusader": 7251,
      "archon": 11221,
      "legend": 12232,
      "ancient": 8034,
      "divine": 8210
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Enchanted Mango",
      "Tango",
      "Faerie Fire",
      "Magic Stick"
    ],
    "coreItems": [
      "Drum of Endurance",
      "Vladmir's Offering",
      "Ring of Tarrasque",
      "Aghanim's Shard",
      "Boots of Bearing"
    ]
  },
  {
    "id": "void-spirit",
    "numericId": 126,
    "name": "Void Spirit",
    "shortName": "void_spirit",
    "primaryAttr": "all",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Escape",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.502,
    "winByBracket": {
      "herald": 0.482,
      "guardian": 0.488,
      "crusader": 0.494,
      "archon": 0.501,
      "legend": 0.505,
      "ancient": 0.509,
      "divine": 0.501
    },
    "pickByBracket": {
      "herald": 2503,
      "guardian": 8188,
      "crusader": 17644,
      "archon": 35394,
      "legend": 46019,
      "ancient": 34427,
      "divine": 32486
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "warlock",
    "numericId": 37,
    "name": "Warlock",
    "shortName": "warlock",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Initiator",
      "Disabler"
    ],
    "overallWin": 0.502,
    "winByBracket": {
      "herald": 0.515,
      "guardian": 0.513,
      "crusader": 0.509,
      "archon": 0.505,
      "legend": 0.499,
      "ancient": 0.495,
      "divine": 0.49
    },
    "pickByBracket": {
      "herald": 3450,
      "guardian": 12927,
      "crusader": 28655,
      "archon": 50879,
      "legend": 53580,
      "ancient": 28511,
      "divine": 20656
    },
    "counters": [
      "sniper",
      "techies",
      "sand-king",
      "ancient-apparition",
      "doom",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "treant-protector",
      "slark",
      "shadow-demon",
      "witch-doctor",
      "kunkka"
    ],
    "startItems": [
      "Iron Branch",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Smoke of Deceit",
      "Tango",
      "Sentry Ward"
    ],
    "coreItems": [
      "Arcane Boots",
      "Pavise",
      "Solar Crest",
      "Staff of Wizardry",
      "Glimmer Cape"
    ]
  },
  {
    "id": "weaver",
    "numericId": 63,
    "name": "Weaver",
    "shortName": "weaver",
    "primaryAttr": "agi",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Escape"
    ],
    "overallWin": 0.502,
    "winByBracket": {
      "herald": 0.509,
      "guardian": 0.505,
      "crusader": 0.5,
      "archon": 0.5,
      "legend": 0.501,
      "ancient": 0.504,
      "divine": 0.505
    },
    "pickByBracket": {
      "herald": 6032,
      "guardian": 18698,
      "crusader": 35392,
      "archon": 57107,
      "legend": 58803,
      "ancient": 34273,
      "divine": 25433
    },
    "counters": [
      "lion",
      "queen-of-pain",
      "ancient-apparition",
      "luna",
      "snapfire",
      "brewmaster"
    ],
    "weakAgainst": [
      "morphling",
      "tiny",
      "centaur-warrunner",
      "batrider",
      "shadow-demon",
      "void-spirit"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Magic Stick",
      "Blood Grenade"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Blade of Alacrity",
      "Aghanim's Shard",
      "Desolator",
      "Dragon Lance"
    ]
  },
  {
    "id": "windranger",
    "numericId": 21,
    "name": "Windranger",
    "shortName": "windrunner",
    "primaryAttr": "all",
    "attackType": "Ranged",
    "roles": [
      "Carry",
      "Support",
      "Disabler",
      "Escape",
      "Nuker"
    ],
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.508,
      "guardian": 0.496,
      "crusader": 0.496,
      "archon": 0.492,
      "legend": 0.5,
      "ancient": 0.505,
      "divine": 0.511
    },
    "pickByBracket": {
      "herald": 9668,
      "guardian": 33041,
      "crusader": 67938,
      "archon": 121231,
      "legend": 137522,
      "ancient": 86345,
      "divine": 66721
    },
    "counters": [
      "grimstroke",
      "zeus",
      "weaver",
      "lifestealer",
      "crystal-maiden",
      "outworld-devourer"
    ],
    "weakAgainst": [
      "treant-protector",
      "enigma",
      "lone-druid",
      "ember-spirit",
      "io",
      "bane"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Faerie Fire"
    ],
    "coreItems": [
      "Essence Distiller",
      "Vitality Booster",
      "Consecrated Wraps",
      "Blade of Alacrity",
      "Mithril Hammer"
    ]
  },
  {
    "id": "winter-wyvern",
    "numericId": 112,
    "name": "Winter Wyvern",
    "shortName": "winter_wyvern",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Disabler",
      "Nuker"
    ],
    "overallWin": 0.497,
    "winByBracket": {
      "herald": 0.47,
      "guardian": 0.494,
      "crusader": 0.483,
      "archon": 0.491,
      "legend": 0.498,
      "ancient": 0.506,
      "divine": 0.512
    },
    "pickByBracket": {
      "herald": 2302,
      "guardian": 8823,
      "crusader": 19258,
      "archon": 33494,
      "legend": 36391,
      "ancient": 22953,
      "divine": 22537
    },
    "counters": [
      "underlord",
      "dawnbreaker",
      "dark-seer",
      "undying",
      "void-spirit",
      "slardar"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "beastmaster",
      "lone-druid",
      "doom",
      "snapfire",
      "largo"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Blood Grenade",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Blink Dagger",
      "Power Treads",
      "Arcane Boots",
      "Staff of Wizardry",
      "Force Staff"
    ]
  },
  {
    "id": "witch-doctor",
    "numericId": 30,
    "name": "Witch Doctor",
    "shortName": "witch_doctor",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Support",
      "Nuker",
      "Disabler"
    ],
    "overallWin": 0.517,
    "winByBracket": {
      "herald": 0.527,
      "guardian": 0.529,
      "crusader": 0.522,
      "archon": 0.523,
      "legend": 0.517,
      "ancient": 0.51,
      "divine": 0.497
    },
    "pickByBracket": {
      "herald": 8878,
      "guardian": 33698,
      "crusader": 73784,
      "archon": 132082,
      "legend": 136639,
      "ancient": 73000,
      "divine": 46608
    },
    "counters": [
      "dazzle",
      "kez",
      "warlock",
      "pudge",
      "outworld-devourer",
      "centaur-warrunner"
    ],
    "weakAgainst": [
      "ember-spirit",
      "snapfire",
      "largo",
      "mirana",
      "clockwerk",
      "earthshaker"
    ],
    "startItems": [],
    "coreItems": []
  },
  {
    "id": "wraith-king",
    "numericId": 42,
    "name": "Wraith King",
    "shortName": "skeleton_king",
    "primaryAttr": "str",
    "attackType": "Melee",
    "roles": [
      "Carry",
      "Support",
      "Durable",
      "Disabler",
      "Initiator"
    ],
    "overallWin": 0.55,
    "winByBracket": {
      "herald": 0.558,
      "guardian": 0.557,
      "crusader": 0.564,
      "archon": 0.554,
      "legend": 0.551,
      "ancient": 0.537,
      "divine": 0.522
    },
    "pickByBracket": {
      "herald": 6747,
      "guardian": 24459,
      "crusader": 54964,
      "archon": 100021,
      "legend": 106702,
      "ancient": 56267,
      "divine": 29560
    },
    "counters": [
      "lion",
      "chaos-knight"
    ],
    "weakAgainst": [
      "pudge",
      "invoker",
      "ogre-magi",
      "skywrath-mage",
      "disruptor"
    ],
    "startItems": [
      "Iron Branch",
      "Quelling Blade",
      "Tango",
      "Gauntlets of Strength",
      "Magic Stick",
      "Circlet"
    ],
    "coreItems": [
      "Sacred Relic",
      "Radiance",
      "Talisman of Evasion",
      "Blink Dagger",
      "Mithril Hammer"
    ]
  },
  {
    "id": "zeus",
    "numericId": 22,
    "name": "Zeus",
    "shortName": "zuus",
    "primaryAttr": "int",
    "attackType": "Ranged",
    "roles": [
      "Nuker",
      "Carry"
    ],
    "overallWin": 0.493,
    "winByBracket": {
      "herald": 0.489,
      "guardian": 0.487,
      "crusader": 0.494,
      "archon": 0.495,
      "legend": 0.496,
      "ancient": 0.489,
      "divine": 0.49
    },
    "pickByBracket": {
      "herald": 7750,
      "guardian": 25723,
      "crusader": 52558,
      "archon": 91306,
      "legend": 94178,
      "ancient": 50617,
      "divine": 30427
    },
    "counters": [
      "invoker",
      "dawnbreaker",
      "timbersaw",
      "lion",
      "necrophos",
      "dragon-knight"
    ],
    "weakAgainst": [
      "juggernaut",
      "windranger",
      "sniper",
      "grimstroke",
      "ember-spirit",
      "centaur-warrunner"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Enchanted Mango",
      "Faerie Fire",
      "Observer and Sentry Wards"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Ogre Axe",
      "Point Booster",
      "Aghanim's Shard",
      "Blade of Alacrity"
    ]
  }
];

export const HERO_DATA_BY_ID: Record<string, HeroData> = Object.fromEntries(
  HERO_DATA.map((h) => [h.id, h]),
);
