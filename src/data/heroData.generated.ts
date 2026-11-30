// Auto-generado por scripts/sync-dota-data.mjs desde la API pública de OpenDota.
// NO editar a mano. Re-sincroniza con: node scripts/sync-dota-data.mjs
// Última sync: 2026-11-30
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
    "overallWin": 0.548,
    "winByBracket": {
      "herald": 0.547,
      "guardian": 0.549,
      "crusader": 0.551,
      "archon": 0.556,
      "legend": 0.548,
      "ancient": 0.547,
      "divine": 0.535
    },
    "pickByBracket": {
      "herald": 5200,
      "guardian": 21279,
      "crusader": 53830,
      "archon": 118507,
      "legend": 163941,
      "ancient": 108229,
      "divine": 81803
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.474,
    "winByBracket": {
      "herald": 0.514,
      "guardian": 0.486,
      "crusader": 0.483,
      "archon": 0.473,
      "legend": 0.468,
      "ancient": 0.464,
      "divine": 0.474
    },
    "pickByBracket": {
      "herald": 2107,
      "guardian": 7101,
      "crusader": 14971,
      "archon": 24912,
      "legend": 25893,
      "ancient": 14345,
      "divine": 8217
    },
    "counters": [
      "ring-master",
      "lifestealer",
      "bristleback",
      "jakiro",
      "lion",
      "tidehunter"
    ],
    "weakAgainst": [
      "storm-spirit",
      "doom",
      "luna",
      "monkey-king",
      "slardar",
      "tiny"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Quelling Blade",
      "Magic Stick",
      "Faerie Fire"
    ],
    "coreItems": [
      "Ogre Axe",
      "Radiance",
      "Talisman of Evasion",
      "Sacred Relic",
      "Blink Dagger"
    ]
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
    "overallWin": 0.528,
    "winByBracket": {
      "herald": 0.536,
      "guardian": 0.536,
      "crusader": 0.536,
      "archon": 0.534,
      "legend": 0.534,
      "ancient": 0.52,
      "divine": 0.505
    },
    "pickByBracket": {
      "herald": 5251,
      "guardian": 20484,
      "crusader": 45866,
      "archon": 90902,
      "legend": 115335,
      "ancient": 71047,
      "divine": 50843
    },
    "counters": [
      "disruptor",
      "hoodwink",
      "mars",
      "shadow-fiend",
      "axe",
      "templar-assassin"
    ],
    "weakAgainst": [
      "tusk",
      "centaur-warrunner",
      "largo",
      "rubick",
      "razor",
      "skywrath-mage"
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
      "Staff of Wizardry",
      "Aghanim's Shard",
      "Glimmer Cape",
      "Vitality Booster"
    ]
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
    "overallWin": 0.48,
    "winByBracket": {
      "herald": 0.497,
      "guardian": 0.487,
      "crusader": 0.484,
      "archon": 0.481,
      "legend": 0.478,
      "ancient": 0.476,
      "divine": 0.474
    },
    "pickByBracket": {
      "herald": 8328,
      "guardian": 30624,
      "crusader": 64743,
      "archon": 113732,
      "legend": 120809,
      "ancient": 65162,
      "divine": 42524
    },
    "counters": [
      "dark-willow",
      "disruptor",
      "rubick"
    ],
    "weakAgainst": [
      "lion",
      "skywrath-mage",
      "storm-spirit",
      "windranger",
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
    "overallWin": 0.518,
    "winByBracket": {
      "herald": 0.482,
      "guardian": 0.504,
      "crusader": 0.512,
      "archon": 0.521,
      "legend": 0.523,
      "ancient": 0.524,
      "divine": 0.515
    },
    "pickByBracket": {
      "herald": 3368,
      "guardian": 12193,
      "crusader": 26338,
      "archon": 42086,
      "legend": 41143,
      "ancient": 22239,
      "divine": 15089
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
      "herald": 0.512,
      "guardian": 0.512,
      "crusader": 0.51,
      "archon": 0.503,
      "legend": 0.492,
      "ancient": 0.48,
      "divine": 0.471
    },
    "pickByBracket": {
      "herald": 9747,
      "guardian": 35401,
      "crusader": 76303,
      "archon": 136113,
      "legend": 147121,
      "ancient": 79383,
      "divine": 46034
    },
    "counters": [
      "void-spirit",
      "bristleback",
      "puck",
      "techies",
      "ursa",
      "viper"
    ],
    "weakAgainst": [
      "bane",
      "monkey-king",
      "abaddon",
      "treant-protector",
      "keeper-of-the-light",
      "huskar"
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
      "Blade Mail",
      "Ogre Axe",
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
    "overallWin": 0.496,
    "winByBracket": {
      "herald": 0.474,
      "guardian": 0.478,
      "crusader": 0.487,
      "archon": 0.49,
      "legend": 0.504,
      "ancient": 0.507,
      "divine": 0.505
    },
    "pickByBracket": {
      "herald": 1914,
      "guardian": 6130,
      "crusader": 11922,
      "archon": 18539,
      "legend": 19569,
      "ancient": 11333,
      "divine": 8036
    },
    "counters": [
      "axe",
      "warlock",
      "timbersaw",
      "dawnbreaker",
      "puck",
      "snapfire"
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
    "overallWin": 0.457,
    "winByBracket": {
      "herald": 0.472,
      "guardian": 0.47,
      "crusader": 0.469,
      "archon": 0.455,
      "legend": 0.446,
      "ancient": 0.459,
      "divine": 0.464
    },
    "pickByBracket": {
      "herald": 1084,
      "guardian": 3835,
      "crusader": 9404,
      "archon": 20282,
      "legend": 27669,
      "ancient": 21326,
      "divine": 22651
    },
    "counters": [
      "bristleback",
      "weaver",
      "shadow-shaman",
      "timbersaw",
      "warlock",
      "beastmaster"
    ],
    "weakAgainst": [
      "dark-willow",
      "treant-protector",
      "underlord",
      "dragon-knight",
      "phoenix",
      "doom"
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
      "Mithril Hammer",
      "Staff of Wizardry",
      "Black King Bar"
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
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.477,
      "guardian": 0.472,
      "crusader": 0.486,
      "archon": 0.489,
      "legend": 0.499,
      "ancient": 0.508,
      "divine": 0.526
    },
    "pickByBracket": {
      "herald": 2098,
      "guardian": 7353,
      "crusader": 16844,
      "archon": 32518,
      "legend": 41665,
      "ancient": 29720,
      "divine": 30361
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.521,
    "winByBracket": {
      "herald": 0.517,
      "guardian": 0.512,
      "crusader": 0.521,
      "archon": 0.517,
      "legend": 0.528,
      "ancient": 0.529,
      "divine": 0.521
    },
    "pickByBracket": {
      "herald": 5937,
      "guardian": 15220,
      "crusader": 22517,
      "archon": 30398,
      "legend": 26975,
      "ancient": 13122,
      "divine": 7172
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
    "overallWin": 0.492,
    "winByBracket": {
      "herald": 0.469,
      "guardian": 0.476,
      "crusader": 0.472,
      "archon": 0.485,
      "legend": 0.496,
      "ancient": 0.504,
      "divine": 0.513
    },
    "pickByBracket": {
      "herald": 4213,
      "guardian": 13952,
      "crusader": 27428,
      "archon": 44589,
      "legend": 48620,
      "ancient": 30906,
      "divine": 28761
    },
    "counters": [
      "dark-willow",
      "tiny",
      "dragon-knight"
    ],
    "weakAgainst": [
      "spirit-breaker"
    ],
    "startItems": [
      "Observer and Sentry Wards",
      "Iron Branch",
      "Blood Grenade",
      "Tango",
      "Boots of Speed",
      "Faerie Fire"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Essence Distiller",
      "Eul's Scepter of Divinity",
      "Drum of Endurance",
      "Spirit Vessel"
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
    "overallWin": 0.508,
    "winByBracket": {
      "herald": 0.465,
      "guardian": 0.51,
      "crusader": 0.502,
      "archon": 0.503,
      "legend": 0.497,
      "ancient": 0.517,
      "divine": 0.523
    },
    "pickByBracket": {
      "herald": 903,
      "guardian": 3199,
      "crusader": 7192,
      "archon": 12567,
      "legend": 15861,
      "ancient": 11953,
      "divine": 12031
    },
    "counters": [
      "void-spirit",
      "centaur-warrunner",
      "sven",
      "slardar",
      "dragon-knight",
      "dark-willow"
    ],
    "weakAgainst": [
      "bristleback",
      "invoker",
      "clockwerk",
      "treant-protector",
      "axe",
      "beastmaster"
    ],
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
    "overallWin": 0.492,
    "winByBracket": {
      "herald": 0.536,
      "guardian": 0.524,
      "crusader": 0.508,
      "archon": 0.491,
      "legend": 0.479,
      "ancient": 0.464,
      "divine": 0.458
    },
    "pickByBracket": {
      "herald": 8525,
      "guardian": 27335,
      "crusader": 47271,
      "archon": 64675,
      "legend": 54431,
      "ancient": 25314,
      "divine": 14787
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.519,
    "winByBracket": {
      "herald": 0.514,
      "guardian": 0.511,
      "crusader": 0.514,
      "archon": 0.519,
      "legend": 0.522,
      "ancient": 0.523,
      "divine": 0.526
    },
    "pickByBracket": {
      "herald": 4093,
      "guardian": 12389,
      "crusader": 22416,
      "archon": 33653,
      "legend": 31322,
      "ancient": 16937,
      "divine": 13431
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
      "herald": 0.499,
      "guardian": 0.5,
      "crusader": 0.483,
      "archon": 0.476,
      "legend": 0.463,
      "ancient": 0.463,
      "divine": 0.457
    },
    "pickByBracket": {
      "herald": 2344,
      "guardian": 7925,
      "crusader": 17642,
      "archon": 32664,
      "legend": 35979,
      "ancient": 18640,
      "divine": 9220
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.493,
    "winByBracket": {
      "herald": 0.517,
      "guardian": 0.511,
      "crusader": 0.5,
      "archon": 0.49,
      "legend": 0.491,
      "ancient": 0.483,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 5709,
      "guardian": 19157,
      "crusader": 36957,
      "archon": 56883,
      "legend": 55883,
      "ancient": 30169,
      "divine": 19584
    },
    "counters": [
      "templar-assassin",
      "pudge",
      "lion"
    ],
    "weakAgainst": [
      "invoker",
      "jakiro",
      "sniper",
      "luna",
      "ogre-magi",
      "crystal-maiden"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Magic Stick",
      "Quelling Blade",
      "Circlet"
    ],
    "coreItems": [
      "Armlet of Mordiggian",
      "Blitz Knuckles",
      "Oblivion Staff",
      "Ogre Axe",
      "Claymore"
    ]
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
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.488,
      "guardian": 0.474,
      "crusader": 0.476,
      "archon": 0.483,
      "legend": 0.491,
      "ancient": 0.509,
      "divine": 0.54
    },
    "pickByBracket": {
      "herald": 637,
      "guardian": 2339,
      "crusader": 5488,
      "archon": 10207,
      "legend": 12600,
      "ancient": 8992,
      "divine": 10236
    },
    "counters": [
      "ring-master",
      "tiny",
      "slardar",
      "warlock",
      "beastmaster",
      "shadow-demon"
    ],
    "weakAgainst": [
      "puck"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Sentry Ward",
      "Smoke of Deceit",
      "Observer and Sentry Wards"
    ],
    "coreItems": [
      "Arcane Boots",
      "Mekansm",
      "Drum of Endurance",
      "Guardian Greaves",
      "Pavise"
    ]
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
    "overallWin": 0.517,
    "winByBracket": {
      "herald": 0.51,
      "guardian": 0.506,
      "crusader": 0.508,
      "archon": 0.515,
      "legend": 0.52,
      "ancient": 0.525,
      "divine": 0.531
    },
    "pickByBracket": {
      "herald": 6425,
      "guardian": 18938,
      "crusader": 31241,
      "archon": 45733,
      "legend": 45276,
      "ancient": 25646,
      "divine": 18112
    },
    "counters": [
      "clockwerk",
      "skywrath-mage",
      "jakiro",
      "snapfire",
      "lion",
      "gyrocopter"
    ],
    "weakAgainst": [
      "spirit-breaker",
      "pudge",
      "kez",
      "templar-assassin",
      "razor",
      "crystal-maiden"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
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
      "herald": 0.512,
      "guardian": 0.501,
      "crusader": 0.498,
      "archon": 0.489,
      "legend": 0.483,
      "ancient": 0.496,
      "divine": 0.492
    },
    "pickByBracket": {
      "herald": 1768,
      "guardian": 5688,
      "crusader": 12248,
      "archon": 23180,
      "legend": 29721,
      "ancient": 19785,
      "divine": 14141
    },
    "counters": [
      "tidehunter",
      "bristleback",
      "primal-beast",
      "queen-of-pain",
      "silencer",
      "underlord"
    ],
    "weakAgainst": [
      "clinkz",
      "shadow-demon",
      "beastmaster",
      "nature-s-prophet",
      "keeper-of-the-light",
      "monkey-king"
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
    "overallWin": 0.524,
    "winByBracket": {
      "herald": 0.542,
      "guardian": 0.543,
      "crusader": 0.531,
      "archon": 0.528,
      "legend": 0.522,
      "ancient": 0.512,
      "divine": 0.507
    },
    "pickByBracket": {
      "herald": 11685,
      "guardian": 41785,
      "crusader": 81096,
      "archon": 129830,
      "legend": 130478,
      "ancient": 70675,
      "divine": 40753
    },
    "counters": [
      "underlord",
      "slardar",
      "chaos-knight",
      "mars",
      "enchantress",
      "vengeful-spirit"
    ],
    "weakAgainst": [
      "templar-assassin",
      "techies",
      "windranger",
      "sven",
      "shadow-shaman",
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
    "overallWin": 0.498,
    "winByBracket": {
      "herald": 0.485,
      "guardian": 0.49,
      "crusader": 0.49,
      "archon": 0.491,
      "legend": 0.5,
      "ancient": 0.506,
      "divine": 0.509
    },
    "pickByBracket": {
      "herald": 1591,
      "guardian": 5578,
      "crusader": 11665,
      "archon": 20511,
      "legend": 23844,
      "ancient": 16141,
      "divine": 14866
    },
    "counters": [
      "underlord",
      "mars",
      "tusk",
      "rubick"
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
      "Tango",
      "Circlet",
      "Mantle of Intelligence",
      "Sage's Mask",
      "Faerie Fire"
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
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.461,
      "guardian": 0.473,
      "crusader": 0.474,
      "archon": 0.483,
      "legend": 0.492,
      "ancient": 0.498,
      "divine": 0.504
    },
    "pickByBracket": {
      "herald": 3960,
      "guardian": 13205,
      "crusader": 26307,
      "archon": 46848,
      "legend": 55993,
      "ancient": 36982,
      "divine": 32220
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
    "overallWin": 0.516,
    "winByBracket": {
      "herald": 0.49,
      "guardian": 0.507,
      "crusader": 0.513,
      "archon": 0.52,
      "legend": 0.519,
      "ancient": 0.516,
      "divine": 0.512
    },
    "pickByBracket": {
      "herald": 2651,
      "guardian": 9658,
      "crusader": 23149,
      "archon": 47570,
      "legend": 63400,
      "ancient": 43137,
      "divine": 31842
    },
    "counters": [
      "lina",
      "monkey-king",
      "shadow-shaman",
      "ogre-magi",
      "underlord",
      "jakiro"
    ],
    "weakAgainst": [
      "treant-protector",
      "spirit-breaker",
      "faceless-void",
      "keeper-of-the-light",
      "bane",
      "winter-wyvern"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Circlet",
      "Quelling Blade",
      "Magic Stick"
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
    "overallWin": 0.535,
    "winByBracket": {
      "herald": 0.517,
      "guardian": 0.511,
      "crusader": 0.527,
      "archon": 0.535,
      "legend": 0.538,
      "ancient": 0.54,
      "divine": 0.54
    },
    "pickByBracket": {
      "herald": 4555,
      "guardian": 19195,
      "crusader": 44853,
      "archon": 86215,
      "legend": 104821,
      "ancient": 66789,
      "divine": 53312
    },
    "counters": [
      "disruptor",
      "shadow-fiend",
      "jakiro",
      "tiny",
      "beastmaster",
      "warlock"
    ],
    "weakAgainst": [
      "terrorblade",
      "shadow-demon",
      "witch-doctor",
      "centaur-warrunner",
      "ember-spirit",
      "dragon-knight"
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
    "overallWin": 0.457,
    "winByBracket": {
      "herald": 0.463,
      "guardian": 0.471,
      "crusader": 0.461,
      "archon": 0.462,
      "legend": 0.457,
      "ancient": 0.45,
      "divine": 0.445
    },
    "pickByBracket": {
      "herald": 5596,
      "guardian": 16388,
      "crusader": 30576,
      "archon": 53085,
      "legend": 61136,
      "ancient": 36533,
      "divine": 26015
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.516,
    "winByBracket": {
      "herald": 0.514,
      "guardian": 0.501,
      "crusader": 0.506,
      "archon": 0.51,
      "legend": 0.52,
      "ancient": 0.522,
      "divine": 0.52
    },
    "pickByBracket": {
      "herald": 2819,
      "guardian": 11504,
      "crusader": 28423,
      "archon": 60830,
      "legend": 82039,
      "ancient": 54402,
      "divine": 41625
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.464,
    "winByBracket": {
      "herald": 0.472,
      "guardian": 0.458,
      "crusader": 0.453,
      "archon": 0.457,
      "legend": 0.461,
      "ancient": 0.47,
      "divine": 0.481
    },
    "pickByBracket": {
      "herald": 2153,
      "guardian": 7566,
      "crusader": 17008,
      "archon": 32820,
      "legend": 41772,
      "ancient": 27297,
      "divine": 21389
    },
    "counters": [
      "lifestealer",
      "medusa",
      "silencer",
      "timbersaw",
      "pudge",
      "ursa"
    ],
    "weakAgainst": [
      "treant-protector",
      "largo",
      "keeper-of-the-light",
      "dragon-knight",
      "clinkz",
      "kez"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Circlet",
      "Magic Stick",
      "Quelling Blade"
    ],
    "coreItems": [
      "Blink Dagger",
      "Ogre Axe",
      "Aghanim's Shard",
      "Mithril Hammer",
      "Drum of Endurance"
    ]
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
      "herald": 0.512,
      "guardian": 0.512,
      "crusader": 0.506,
      "archon": 0.503,
      "legend": 0.499,
      "ancient": 0.494,
      "divine": 0.491
    },
    "pickByBracket": {
      "herald": 5205,
      "guardian": 17914,
      "crusader": 39610,
      "archon": 73600,
      "legend": 84338,
      "ancient": 50684,
      "divine": 35685
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
      "herald": 0.488,
      "guardian": 0.492,
      "crusader": 0.485,
      "archon": 0.489,
      "legend": 0.485,
      "ancient": 0.482,
      "divine": 0.471
    },
    "pickByBracket": {
      "herald": 10461,
      "guardian": 32670,
      "crusader": 62979,
      "archon": 102452,
      "legend": 103344,
      "ancient": 52053,
      "divine": 26253
    },
    "counters": [
      "pudge",
      "underlord",
      "disruptor",
      "phoenix",
      "lich",
      "kez"
    ],
    "weakAgainst": [
      "treant-protector",
      "largo",
      "hoodwink",
      "timbersaw",
      "dark-willow",
      "mars"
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
    "overallWin": 0.469,
    "winByBracket": {
      "herald": 0.441,
      "guardian": 0.441,
      "crusader": 0.45,
      "archon": 0.462,
      "legend": 0.473,
      "ancient": 0.479,
      "divine": 0.481
    },
    "pickByBracket": {
      "herald": 1018,
      "guardian": 3568,
      "crusader": 8305,
      "archon": 17562,
      "legend": 24013,
      "ancient": 17385,
      "divine": 14396
    },
    "counters": [],
    "weakAgainst": [],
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
    "overallWin": 0.509,
    "winByBracket": {
      "herald": 0.502,
      "guardian": 0.496,
      "crusader": 0.502,
      "archon": 0.505,
      "legend": 0.512,
      "ancient": 0.516,
      "divine": 0.516
    },
    "pickByBracket": {
      "herald": 11796,
      "guardian": 41888,
      "crusader": 88164,
      "archon": 159967,
      "legend": 192215,
      "ancient": 119093,
      "divine": 87339
    },
    "counters": [
      "witch-doctor",
      "dragon-knight",
      "invoker",
      "dark-willow"
    ],
    "weakAgainst": [
      "shadow-fiend",
      "pangolier",
      "hoodwink",
      "rubick",
      "ember-spirit"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Enchanted Mango",
      "Faerie Fire",
      "Gauntlets of Strength"
    ],
    "coreItems": [
      "Blink Dagger",
      "Aghanim's Shard",
      "Staff of Wizardry",
      "Boots of Travel",
      "Kaya"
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
    "overallWin": 0.503,
    "winByBracket": {
      "herald": 0.502,
      "guardian": 0.487,
      "crusader": 0.496,
      "archon": 0.495,
      "legend": 0.508,
      "ancient": 0.521,
      "divine": 0.508
    },
    "pickByBracket": {
      "herald": 1505,
      "guardian": 5093,
      "crusader": 10658,
      "archon": 16809,
      "legend": 16764,
      "ancient": 10437,
      "divine": 8476
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
      "herald": 0.443,
      "guardian": 0.453,
      "crusader": 0.459,
      "archon": 0.464,
      "legend": 0.477,
      "ancient": 0.488,
      "divine": 0.493
    },
    "pickByBracket": {
      "herald": 2062,
      "guardian": 7476,
      "crusader": 16142,
      "archon": 30465,
      "legend": 38839,
      "ancient": 25821,
      "divine": 19494
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.49,
    "winByBracket": {
      "herald": 0.493,
      "guardian": 0.498,
      "crusader": 0.49,
      "archon": 0.49,
      "legend": 0.485,
      "ancient": 0.499,
      "divine": 0.484
    },
    "pickByBracket": {
      "herald": 3395,
      "guardian": 9420,
      "crusader": 15352,
      "archon": 20790,
      "legend": 20927,
      "ancient": 13812,
      "divine": 11867
    },
    "counters": [
      "void-spirit",
      "ring-master",
      "ursa",
      "queen-of-pain",
      "jakiro",
      "techies"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "kez",
      "phoenix",
      "tiny",
      "slardar",
      "crystal-maiden"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Faerie Fire",
      "Observer and Sentry Wards",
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
    "overallWin": 0.485,
    "winByBracket": {
      "herald": 0.467,
      "guardian": 0.482,
      "crusader": 0.48,
      "archon": 0.484,
      "legend": 0.48,
      "ancient": 0.488,
      "divine": 0.515
    },
    "pickByBracket": {
      "herald": 2559,
      "guardian": 8458,
      "crusader": 16691,
      "archon": 26583,
      "legend": 26734,
      "ancient": 14214,
      "divine": 9541
    },
    "counters": [],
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
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.491,
      "guardian": 0.492,
      "crusader": 0.497,
      "archon": 0.496,
      "legend": 0.504,
      "ancient": 0.505,
      "divine": 0.521
    },
    "pickByBracket": {
      "herald": 5576,
      "guardian": 19815,
      "crusader": 40018,
      "archon": 67277,
      "legend": 68977,
      "ancient": 36308,
      "divine": 22505
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.531,
    "winByBracket": {
      "herald": 0.506,
      "guardian": 0.523,
      "crusader": 0.524,
      "archon": 0.526,
      "legend": 0.532,
      "ancient": 0.536,
      "divine": 0.535
    },
    "pickByBracket": {
      "herald": 2899,
      "guardian": 11895,
      "crusader": 29791,
      "archon": 64664,
      "legend": 90055,
      "ancient": 62638,
      "divine": 53358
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
    "overallWin": 0.45,
    "winByBracket": {
      "herald": 0.465,
      "guardian": 0.446,
      "crusader": 0.451,
      "archon": 0.45,
      "legend": 0.456,
      "ancient": 0.449,
      "divine": 0.437
    },
    "pickByBracket": {
      "herald": 1994,
      "guardian": 6565,
      "crusader": 15564,
      "archon": 32670,
      "legend": 42238,
      "ancient": 26854,
      "divine": 17031
    },
    "counters": [
      "luna",
      "void-spirit",
      "templar-assassin",
      "abaddon",
      "disruptor",
      "lion"
    ],
    "weakAgainst": [
      "treant-protector",
      "razor",
      "pudge",
      "shadow-demon",
      "keeper-of-the-light",
      "enigma"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Tango",
      "Circlet",
      "Observer and Sentry Wards",
      "Blood Grenade"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Aghanim's Shard",
      "Diadem",
      "Staff of Wizardry",
      "Ogre Axe"
    ]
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
    "overallWin": 0.475,
    "winByBracket": {
      "herald": 0.469,
      "guardian": 0.472,
      "crusader": 0.475,
      "archon": 0.477,
      "legend": 0.475,
      "ancient": 0.475,
      "divine": 0.474
    },
    "pickByBracket": {
      "herald": 6668,
      "guardian": 22790,
      "crusader": 47130,
      "archon": 81623,
      "legend": 89262,
      "ancient": 52194,
      "divine": 37330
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
    "overallWin": 0.439,
    "winByBracket": {
      "herald": 0.463,
      "guardian": 0.449,
      "crusader": 0.444,
      "archon": 0.434,
      "legend": 0.432,
      "ancient": 0.442,
      "divine": 0.432
    },
    "pickByBracket": {
      "herald": 6341,
      "guardian": 16204,
      "crusader": 26314,
      "archon": 37111,
      "legend": 36061,
      "ancient": 20221,
      "divine": 13998
    },
    "counters": [
      "tidehunter",
      "phoenix",
      "storm-spirit",
      "queen-of-pain",
      "underlord",
      "ring-master"
    ],
    "weakAgainst": [
      "hoodwink",
      "rubick"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Faerie Fire",
      "Observer Ward",
      "Magic Stick",
      "Tango"
    ],
    "coreItems": [
      "Ogre Axe",
      "Blade of Alacrity",
      "Mithril Hammer",
      "Black King Bar",
      "Dragon Lance"
    ]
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
    "overallWin": 0.494,
    "winByBracket": {
      "herald": 0.487,
      "guardian": 0.485,
      "crusader": 0.492,
      "archon": 0.492,
      "legend": 0.492,
      "ancient": 0.498,
      "divine": 0.498
    },
    "pickByBracket": {
      "herald": 7311,
      "guardian": 27612,
      "crusader": 66254,
      "archon": 135931,
      "legend": 172294,
      "ancient": 108403,
      "divine": 76101
    },
    "counters": [
      "brewmaster",
      "chaos-knight",
      "ring-master",
      "marci",
      "ursa",
      "necrophos"
    ],
    "weakAgainst": [
      "treant-protector",
      "monkey-king",
      "sniper",
      "morphling",
      "shadow-demon",
      "undying"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Faerie Fire",
      "Observer Ward",
      "Tango",
      "Mantle of Intelligence"
    ],
    "coreItems": [
      "Boots of Travel",
      "Ogre Axe",
      "Meteor Hammer",
      "Mithril Hammer",
      "Black King Bar"
    ]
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
    "overallWin": 0.472,
    "winByBracket": {
      "herald": 0.462,
      "guardian": 0.471,
      "crusader": 0.468,
      "archon": 0.466,
      "legend": 0.476,
      "ancient": 0.472,
      "divine": 0.48
    },
    "pickByBracket": {
      "herald": 2392,
      "guardian": 8086,
      "crusader": 16382,
      "archon": 27566,
      "legend": 28871,
      "ancient": 17547,
      "divine": 14317
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.495,
    "winByBracket": {
      "herald": 0.512,
      "guardian": 0.516,
      "crusader": 0.507,
      "archon": 0.5,
      "legend": 0.49,
      "ancient": 0.483,
      "divine": 0.479
    },
    "pickByBracket": {
      "herald": 5264,
      "guardian": 18661,
      "crusader": 37626,
      "archon": 66760,
      "legend": 72785,
      "ancient": 39620,
      "divine": 21943
    },
    "counters": [
      "undying",
      "tinker",
      "weaver",
      "nature-s-prophet",
      "chaos-knight",
      "techies"
    ],
    "weakAgainst": [
      "treant-protector",
      "pangolier",
      "alchemist",
      "clinkz",
      "sand-king",
      "dawnbreaker"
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
    "overallWin": 0.496,
    "winByBracket": {
      "herald": 0.5,
      "guardian": 0.502,
      "crusader": 0.503,
      "archon": 0.5,
      "legend": 0.494,
      "ancient": 0.491,
      "divine": 0.484
    },
    "pickByBracket": {
      "herald": 10020,
      "guardian": 33132,
      "crusader": 65910,
      "archon": 113432,
      "legend": 125522,
      "ancient": 69966,
      "divine": 39570
    },
    "counters": [
      "zeus",
      "pangolier",
      "phoenix",
      "underlord",
      "shadow-shaman",
      "warlock"
    ],
    "weakAgainst": [
      "sniper",
      "snapfire",
      "puck",
      "lifestealer",
      "rubick",
      "jakiro"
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
    "overallWin": 0.475,
    "winByBracket": {
      "herald": 0.442,
      "guardian": 0.458,
      "crusader": 0.467,
      "archon": 0.471,
      "legend": 0.48,
      "ancient": 0.497,
      "divine": 0.486
    },
    "pickByBracket": {
      "herald": 3081,
      "guardian": 9881,
      "crusader": 18865,
      "archon": 27867,
      "legend": 26397,
      "ancient": 14560,
      "divine": 10565
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.454,
    "winByBracket": {
      "herald": 0.464,
      "guardian": 0.463,
      "crusader": 0.454,
      "archon": 0.459,
      "legend": 0.452,
      "ancient": 0.447,
      "divine": 0.455
    },
    "pickByBracket": {
      "herald": 2901,
      "guardian": 9524,
      "crusader": 20355,
      "archon": 37578,
      "legend": 46594,
      "ancient": 31403,
      "divine": 28414
    },
    "counters": [
      "underlord",
      "lich",
      "disruptor",
      "templar-assassin",
      "dawnbreaker",
      "lifestealer"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "treant-protector",
      "witch-doctor",
      "windranger",
      "tidehunter",
      "drow-ranger"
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
      "Mithril Hammer",
      "Desolator",
      "Ogre Axe",
      "Mage Slayer",
      "Blade of Alacrity"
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
    "overallWin": 0.506,
    "winByBracket": {
      "herald": 0.496,
      "guardian": 0.483,
      "crusader": 0.492,
      "archon": 0.501,
      "legend": 0.514,
      "ancient": 0.513,
      "divine": 0.513
    },
    "pickByBracket": {
      "herald": 3233,
      "guardian": 10771,
      "crusader": 22317,
      "archon": 41332,
      "legend": 51653,
      "ancient": 33547,
      "divine": 23209
    },
    "counters": [
      "snapfire",
      "skywrath-mage",
      "warlock",
      "disruptor",
      "pudge",
      "tiny"
    ],
    "weakAgainst": [
      "shadow-demon",
      "shadow-shaman",
      "templar-assassin",
      "storm-spirit",
      "rubick",
      "invoker"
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
      "Black King Bar"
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
    "overallWin": 0.484,
    "winByBracket": {
      "herald": 0.453,
      "guardian": 0.472,
      "crusader": 0.463,
      "archon": 0.475,
      "legend": 0.486,
      "ancient": 0.5,
      "divine": 0.491
    },
    "pickByBracket": {
      "herald": 916,
      "guardian": 3047,
      "crusader": 6604,
      "archon": 11978,
      "legend": 15650,
      "ancient": 12104,
      "divine": 10955
    },
    "counters": [
      "silencer",
      "queen-of-pain",
      "pangolier",
      "pudge",
      "timbersaw",
      "primal-beast"
    ],
    "weakAgainst": [
      "mirana",
      "treant-protector",
      "shadow-demon",
      "sniper",
      "invoker",
      "clinkz"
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
      "Ogre Axe",
      "Staff of Wizardry",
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
      "crusader": 0.526,
      "archon": 0.521,
      "legend": 0.517,
      "ancient": 0.51,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 8424,
      "guardian": 31010,
      "crusader": 68906,
      "archon": 123242,
      "legend": 130096,
      "ancient": 66656,
      "divine": 36131
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.486,
    "winByBracket": {
      "herald": 0.465,
      "guardian": 0.482,
      "crusader": 0.483,
      "archon": 0.481,
      "legend": 0.481,
      "ancient": 0.496,
      "divine": 0.5
    },
    "pickByBracket": {
      "herald": 1430,
      "guardian": 4446,
      "crusader": 8702,
      "archon": 14407,
      "legend": 15914,
      "ancient": 10459,
      "divine": 9909
    },
    "counters": [
      "slark",
      "ember-spirit",
      "mars",
      "underlord",
      "muerta",
      "storm-spirit"
    ],
    "weakAgainst": [
      "tiny",
      "shadow-demon",
      "invoker",
      "disruptor",
      "snapfire",
      "shadow-fiend"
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
    "overallWin": 0.53,
    "winByBracket": {
      "herald": 0.515,
      "guardian": 0.528,
      "crusader": 0.536,
      "archon": 0.531,
      "legend": 0.534,
      "ancient": 0.527,
      "divine": 0.522
    },
    "pickByBracket": {
      "herald": 6173,
      "guardian": 21593,
      "crusader": 45508,
      "archon": 83037,
      "legend": 104626,
      "ancient": 67425,
      "divine": 46827
    },
    "counters": [
      "ursa",
      "ring-master",
      "necrophos",
      "beastmaster",
      "skywrath-mage",
      "razor"
    ],
    "weakAgainst": [
      "treant-protector",
      "kez",
      "keeper-of-the-light",
      "sniper",
      "vengeful-spirit",
      "phoenix"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Enchanted Mango",
      "Sentry Ward",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Aghanim's Shard",
      "Blink Dagger",
      "Glimmer Cape",
      "Staff of Wizardry",
      "Ghost Scepter"
    ]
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
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.503,
      "guardian": 0.499,
      "crusader": 0.5,
      "archon": 0.5,
      "legend": 0.502,
      "ancient": 0.504,
      "divine": 0.496
    },
    "pickByBracket": {
      "herald": 5133,
      "guardian": 19199,
      "crusader": 44118,
      "archon": 83355,
      "legend": 98720,
      "ancient": 57783,
      "divine": 35561
    },
    "counters": [
      "muerta",
      "dawnbreaker",
      "dragon-knight",
      "zeus",
      "luna",
      "warlock"
    ],
    "weakAgainst": [
      "doom",
      "slardar",
      "beastmaster",
      "alchemist",
      "phoenix",
      "kez"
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
      "Sacred Relic",
      "Talisman of Evasion",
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
    "overallWin": 0.445,
    "winByBracket": {
      "herald": 0.438,
      "guardian": 0.437,
      "crusader": 0.44,
      "archon": 0.447,
      "legend": 0.446,
      "ancient": 0.451,
      "divine": 0.447
    },
    "pickByBracket": {
      "herald": 9669,
      "guardian": 28177,
      "crusader": 49897,
      "archon": 78197,
      "legend": 76212,
      "ancient": 37415,
      "divine": 18253
    },
    "counters": [
      "warlock",
      "phoenix",
      "underlord",
      "luna",
      "spirit-breaker",
      "storm-spirit"
    ],
    "weakAgainst": [
      "keeper-of-the-light",
      "dawnbreaker",
      "silencer",
      "pudge",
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
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.49,
      "guardian": 0.493,
      "crusader": 0.489,
      "archon": 0.49,
      "legend": 0.488,
      "ancient": 0.49,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 13802,
      "guardian": 51226,
      "crusader": 110802,
      "archon": 200512,
      "legend": 223945,
      "ancient": 124337,
      "divine": 72879
    },
    "counters": [
      "sven",
      "morphling",
      "grimstroke",
      "anti-mage",
      "faceless-void",
      "death-prophet"
    ],
    "weakAgainst": [
      "abaddon",
      "treant-protector",
      "pangolier",
      "undying",
      "earth-spirit",
      "wraith-king"
    ],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.465,
    "winByBracket": {
      "herald": 0.438,
      "guardian": 0.473,
      "crusader": 0.465,
      "archon": 0.458,
      "legend": 0.466,
      "ancient": 0.462,
      "divine": 0.479
    },
    "pickByBracket": {
      "herald": 966,
      "guardian": 3243,
      "crusader": 6700,
      "archon": 11250,
      "legend": 11555,
      "ancient": 6959,
      "divine": 6076
    },
    "counters": [
      "underlord",
      "pangolier",
      "windranger",
      "shadow-fiend",
      "dawnbreaker",
      "rubick"
    ],
    "weakAgainst": [
      "keeper-of-the-light"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Orb of Blight",
      "Quelling Blade",
      "Tango",
      "Slippers of Agility"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Ogre Axe",
      "Hyperstone",
      "Mjollnir",
      "Staff of Wizardry"
    ]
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
    "overallWin": 0.49,
    "winByBracket": {
      "herald": 0.506,
      "guardian": 0.504,
      "crusader": 0.495,
      "archon": 0.492,
      "legend": 0.486,
      "ancient": 0.486,
      "divine": 0.483
    },
    "pickByBracket": {
      "herald": 7520,
      "guardian": 26528,
      "crusader": 54685,
      "archon": 94491,
      "legend": 106223,
      "ancient": 62551,
      "divine": 43696
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.513,
    "winByBracket": {
      "herald": 0.533,
      "guardian": 0.511,
      "crusader": 0.507,
      "archon": 0.508,
      "legend": 0.515,
      "ancient": 0.513,
      "divine": 0.519
    },
    "pickByBracket": {
      "herald": 3231,
      "guardian": 12700,
      "crusader": 30128,
      "archon": 57876,
      "legend": 68261,
      "ancient": 43438,
      "divine": 36404
    },
    "counters": [
      "rubick",
      "clockwerk",
      "ember-spirit",
      "hoodwink"
    ],
    "weakAgainst": [
      "pangolier"
    ],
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
    "overallWin": 0.511,
    "winByBracket": {
      "herald": 0.509,
      "guardian": 0.494,
      "crusader": 0.496,
      "archon": 0.505,
      "legend": 0.511,
      "ancient": 0.521,
      "divine": 0.518
    },
    "pickByBracket": {
      "herald": 2934,
      "guardian": 12679,
      "crusader": 36904,
      "archon": 90261,
      "legend": 133020,
      "ancient": 91147,
      "divine": 66175
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.511,
    "winByBracket": {
      "herald": 0.487,
      "guardian": 0.497,
      "crusader": 0.504,
      "archon": 0.511,
      "legend": 0.516,
      "ancient": 0.518,
      "divine": 0.519
    },
    "pickByBracket": {
      "herald": 4252,
      "guardian": 12816,
      "crusader": 23224,
      "archon": 36385,
      "legend": 37808,
      "ancient": 23462,
      "divine": 18230
    },
    "counters": [
      "slardar",
      "snapfire",
      "dragon-knight",
      "templar-assassin",
      "spirit-breaker",
      "skywrath-mage"
    ],
    "weakAgainst": [
      "phoenix",
      "tusk",
      "puck",
      "razor",
      "invoker",
      "shadow-demon"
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
      "herald": 0.496,
      "guardian": 0.482,
      "crusader": 0.49,
      "archon": 0.49,
      "legend": 0.493,
      "ancient": 0.491,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 1842,
      "guardian": 6611,
      "crusader": 15081,
      "archon": 32035,
      "legend": 45123,
      "ancient": 34401,
      "divine": 27517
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
    "overallWin": 0.51,
    "winByBracket": {
      "herald": 0.507,
      "guardian": 0.52,
      "crusader": 0.517,
      "archon": 0.508,
      "legend": 0.516,
      "ancient": 0.497,
      "divine": 0.492
    },
    "pickByBracket": {
      "herald": 2127,
      "guardian": 7399,
      "crusader": 14735,
      "archon": 25861,
      "legend": 27211,
      "ancient": 12887,
      "divine": 7153
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.546,
    "winByBracket": {
      "herald": 0.546,
      "guardian": 0.539,
      "crusader": 0.541,
      "archon": 0.543,
      "legend": 0.549,
      "ancient": 0.549,
      "divine": 0.555
    },
    "pickByBracket": {
      "herald": 2362,
      "guardian": 7420,
      "crusader": 13431,
      "archon": 20152,
      "legend": 21379,
      "ancient": 12489,
      "divine": 9657
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.503,
    "winByBracket": {
      "herald": 0.512,
      "guardian": 0.508,
      "crusader": 0.504,
      "archon": 0.508,
      "legend": 0.501,
      "ancient": 0.5,
      "divine": 0.495
    },
    "pickByBracket": {
      "herald": 4063,
      "guardian": 15224,
      "crusader": 35004,
      "archon": 66795,
      "legend": 77047,
      "ancient": 43910,
      "divine": 29688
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
      "tidehunter",
      "ember-spirit",
      "slark",
      "beastmaster"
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
    "overallWin": 0.512,
    "winByBracket": {
      "herald": 0.496,
      "guardian": 0.498,
      "crusader": 0.497,
      "archon": 0.504,
      "legend": 0.514,
      "ancient": 0.519,
      "divine": 0.526
    },
    "pickByBracket": {
      "herald": 6668,
      "guardian": 23487,
      "crusader": 52260,
      "archon": 99849,
      "legend": 130863,
      "ancient": 90128,
      "divine": 74097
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
    "overallWin": 0.468,
    "winByBracket": {
      "herald": 0.496,
      "guardian": 0.479,
      "crusader": 0.472,
      "archon": 0.468,
      "legend": 0.467,
      "ancient": 0.464,
      "divine": 0.466
    },
    "pickByBracket": {
      "herald": 2558,
      "guardian": 8638,
      "crusader": 19513,
      "archon": 36583,
      "legend": 42653,
      "ancient": 26386,
      "divine": 19931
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
      "sniper",
      "pudge",
      "treant-protector",
      "lion",
      "ursa",
      "spirit-breaker"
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
      "herald": 0.501,
      "guardian": 0.512,
      "crusader": 0.51,
      "archon": 0.511,
      "legend": 0.51,
      "ancient": 0.506,
      "divine": 0.499
    },
    "pickByBracket": {
      "herald": 2914,
      "guardian": 8185,
      "crusader": 14999,
      "archon": 23640,
      "legend": 26044,
      "ancient": 15336,
      "divine": 10834
    },
    "counters": [
      "bristleback",
      "tusk",
      "techies",
      "dark-willow",
      "lich",
      "morphling"
    ],
    "weakAgainst": [
      "lifestealer",
      "treant-protector",
      "shadow-demon",
      "ursa",
      "doom",
      "dawnbreaker"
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
    "overallWin": 0.477,
    "winByBracket": {
      "herald": 0.511,
      "guardian": 0.487,
      "crusader": 0.475,
      "archon": 0.471,
      "legend": 0.468,
      "ancient": 0.482,
      "divine": 0.493
    },
    "pickByBracket": {
      "herald": 2444,
      "guardian": 7142,
      "crusader": 11794,
      "archon": 16003,
      "legend": 13317,
      "ancient": 6830,
      "divine": 4725
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.414,
    "winByBracket": {
      "herald": 0.46,
      "guardian": 0.433,
      "crusader": 0.419,
      "archon": 0.405,
      "legend": 0.405,
      "ancient": 0.414,
      "divine": 0.43
    },
    "pickByBracket": {
      "herald": 6533,
      "guardian": 21811,
      "crusader": 41755,
      "archon": 64997,
      "legend": 62033,
      "ancient": 31626,
      "divine": 20269
    },
    "counters": [
      "pangolier",
      "clockwerk",
      "queen-of-pain",
      "undying",
      "slardar",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "timbersaw",
      "jakiro",
      "pudge",
      "kez",
      "ember-spirit",
      "shadow-shaman"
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
    "overallWin": 0.473,
    "winByBracket": {
      "herald": 0.501,
      "guardian": 0.492,
      "crusader": 0.482,
      "archon": 0.475,
      "legend": 0.467,
      "ancient": 0.462,
      "divine": 0.457
    },
    "pickByBracket": {
      "herald": 7995,
      "guardian": 28653,
      "crusader": 57534,
      "archon": 97254,
      "legend": 103297,
      "ancient": 53704,
      "divine": 30843
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.51,
    "winByBracket": {
      "herald": 0.478,
      "guardian": 0.487,
      "crusader": 0.495,
      "archon": 0.506,
      "legend": 0.518,
      "ancient": 0.518,
      "divine": 0.515
    },
    "pickByBracket": {
      "herald": 2761,
      "guardian": 10656,
      "crusader": 24446,
      "archon": 48890,
      "legend": 63991,
      "ancient": 41267,
      "divine": 31215
    },
    "counters": [
      "puck",
      "snapfire",
      "axe",
      "luna"
    ],
    "weakAgainst": [
      "shadow-fiend",
      "disruptor",
      "hoodwink",
      "rubick",
      "windranger",
      "tidehunter"
    ],
    "startItems": [
      "Gauntlets of Strength",
      "Iron Branch",
      "Tango",
      "Circlet",
      "Magic Stick",
      "Quelling Blade"
    ],
    "coreItems": [
      "Blink Dagger",
      "Ogre Axe",
      "Mithril Hammer",
      "Aghanim's Shard",
      "Drum of Endurance"
    ]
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
    "overallWin": 0.523,
    "winByBracket": {
      "herald": 0.528,
      "guardian": 0.517,
      "crusader": 0.52,
      "archon": 0.518,
      "legend": 0.522,
      "ancient": 0.523,
      "divine": 0.534
    },
    "pickByBracket": {
      "herald": 3906,
      "guardian": 15112,
      "crusader": 34982,
      "archon": 67077,
      "legend": 86745,
      "ancient": 57416,
      "divine": 45505
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.526,
      "guardian": 0.516,
      "crusader": 0.506,
      "archon": 0.502,
      "legend": 0.499,
      "ancient": 0.493,
      "divine": 0.487
    },
    "pickByBracket": {
      "herald": 11277,
      "guardian": 42646,
      "crusader": 88104,
      "archon": 147803,
      "legend": 145631,
      "ancient": 70657,
      "divine": 34582
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.543,
    "winByBracket": {
      "herald": 0.513,
      "guardian": 0.516,
      "crusader": 0.529,
      "archon": 0.54,
      "legend": 0.544,
      "ancient": 0.548,
      "divine": 0.553
    },
    "pickByBracket": {
      "herald": 2269,
      "guardian": 9039,
      "crusader": 21733,
      "archon": 47617,
      "legend": 70600,
      "ancient": 51052,
      "divine": 42569
    },
    "counters": [
      "shadow-fiend"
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
    "overallWin": 0.509,
    "winByBracket": {
      "herald": 0.463,
      "guardian": 0.484,
      "crusader": 0.483,
      "archon": 0.502,
      "legend": 0.508,
      "ancient": 0.522,
      "divine": 0.532
    },
    "pickByBracket": {
      "herald": 1640,
      "guardian": 6243,
      "crusader": 14745,
      "archon": 28230,
      "legend": 36387,
      "ancient": 24615,
      "divine": 20245
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.477,
    "winByBracket": {
      "herald": 0.443,
      "guardian": 0.451,
      "crusader": 0.466,
      "archon": 0.474,
      "legend": 0.484,
      "ancient": 0.485,
      "divine": 0.488
    },
    "pickByBracket": {
      "herald": 4051,
      "guardian": 13293,
      "crusader": 27917,
      "archon": 52122,
      "legend": 64589,
      "ancient": 37678,
      "divine": 24857
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Mantle of Intelligence"
    ],
    "coreItems": [
      "Staff of Wizardry",
      "Blink Dagger",
      "Blade of Alacrity",
      "Force Staff",
      "Witch Blade"
    ]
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
    "overallWin": 0.457,
    "winByBracket": {
      "herald": 0.44,
      "guardian": 0.443,
      "crusader": 0.444,
      "archon": 0.445,
      "legend": 0.463,
      "ancient": 0.468,
      "divine": 0.464
    },
    "pickByBracket": {
      "herald": 1324,
      "guardian": 4046,
      "crusader": 8935,
      "archon": 17136,
      "legend": 22733,
      "ancient": 16671,
      "divine": 15833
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
    "overallWin": 0.511,
    "winByBracket": {
      "herald": 0.517,
      "guardian": 0.511,
      "crusader": 0.514,
      "archon": 0.514,
      "legend": 0.511,
      "ancient": 0.506,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 14884,
      "guardian": 50837,
      "crusader": 101252,
      "archon": 169315,
      "legend": 182444,
      "ancient": 102896,
      "divine": 69530
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.503,
    "winByBracket": {
      "herald": 0.522,
      "guardian": 0.512,
      "crusader": 0.507,
      "archon": 0.502,
      "legend": 0.501,
      "ancient": 0.499,
      "divine": 0.5
    },
    "pickByBracket": {
      "herald": 9391,
      "guardian": 33199,
      "crusader": 68120,
      "archon": 112077,
      "legend": 114193,
      "ancient": 61064,
      "divine": 41745
    },
    "counters": [
      "mars",
      "invoker"
    ],
    "weakAgainst": [
      "snapfire",
      "rubick",
      "hoodwink",
      "tusk",
      "shadow-fiend"
    ],
    "startItems": [
      "Iron Branch",
      "Circlet",
      "Tango",
      "Quelling Blade",
      "Faerie Fire",
      "Magic Stick"
    ],
    "coreItems": [
      "Blade of Alacrity",
      "Ogre Axe",
      "Diadem",
      "Staff of Wizardry",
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
    "overallWin": 0.498,
    "winByBracket": {
      "herald": 0.474,
      "guardian": 0.491,
      "crusader": 0.49,
      "archon": 0.493,
      "legend": 0.498,
      "ancient": 0.506,
      "divine": 0.507
    },
    "pickByBracket": {
      "herald": 1354,
      "guardian": 5160,
      "crusader": 11838,
      "archon": 23141,
      "legend": 29275,
      "ancient": 19452,
      "divine": 15471
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.497,
    "winByBracket": {
      "herald": 0.495,
      "guardian": 0.485,
      "crusader": 0.489,
      "archon": 0.491,
      "legend": 0.491,
      "ancient": 0.505,
      "divine": 0.51
    },
    "pickByBracket": {
      "herald": 2827,
      "guardian": 10395,
      "crusader": 24489,
      "archon": 46945,
      "legend": 63008,
      "ancient": 46633,
      "divine": 43359
    },
    "counters": [
      "shadow-shaman",
      "queen-of-pain",
      "techies",
      "centaur-warrunner",
      "warlock",
      "bristleback"
    ],
    "weakAgainst": [
      "shadow-demon",
      "largo",
      "clockwerk",
      "kez",
      "razor",
      "invoker"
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
    "overallWin": 0.482,
    "winByBracket": {
      "herald": 0.451,
      "guardian": 0.458,
      "crusader": 0.461,
      "archon": 0.471,
      "legend": 0.487,
      "ancient": 0.492,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 1572,
      "guardian": 4982,
      "crusader": 10419,
      "archon": 19850,
      "legend": 26189,
      "ancient": 18257,
      "divine": 15915
    },
    "counters": [
      "silencer",
      "marci",
      "weaver",
      "ursa",
      "skywrath-mage",
      "razor"
    ],
    "weakAgainst": [
      "bane",
      "nyx-assassin",
      "night-stalker",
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
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.51,
      "guardian": 0.504,
      "crusader": 0.503,
      "archon": 0.492,
      "legend": 0.484,
      "ancient": 0.481,
      "divine": 0.477
    },
    "pickByBracket": {
      "herald": 14532,
      "guardian": 56106,
      "crusader": 129187,
      "archon": 240299,
      "legend": 263082,
      "ancient": 150412,
      "divine": 107170
    },
    "counters": [
      "morphling",
      "gyrocopter",
      "dark-willow",
      "lina",
      "clinkz",
      "nature-s-prophet"
    ],
    "weakAgainst": [
      "drow-ranger",
      "terrorblade",
      "earth-spirit",
      "phoenix",
      "largo",
      "doom"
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
    "overallWin": 0.467,
    "winByBracket": {
      "herald": 0.448,
      "guardian": 0.454,
      "crusader": 0.451,
      "archon": 0.466,
      "legend": 0.473,
      "ancient": 0.475,
      "divine": 0.478
    },
    "pickByBracket": {
      "herald": 3993,
      "guardian": 13842,
      "crusader": 27859,
      "archon": 48840,
      "legend": 54914,
      "ancient": 32078,
      "divine": 20542
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.485,
    "winByBracket": {
      "herald": 0.488,
      "guardian": 0.487,
      "crusader": 0.481,
      "archon": 0.481,
      "legend": 0.485,
      "ancient": 0.487,
      "divine": 0.493
    },
    "pickByBracket": {
      "herald": 4937,
      "guardian": 18103,
      "crusader": 40393,
      "archon": 80115,
      "legend": 101861,
      "ancient": 63072,
      "divine": 44878
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.495,
    "winByBracket": {
      "herald": 0.487,
      "guardian": 0.492,
      "crusader": 0.498,
      "archon": 0.5,
      "legend": 0.498,
      "ancient": 0.488,
      "divine": 0.483
    },
    "pickByBracket": {
      "herald": 5574,
      "guardian": 16239,
      "crusader": 28470,
      "archon": 47373,
      "legend": 51704,
      "ancient": 28495,
      "divine": 16464
    },
    "counters": [
      "gyrocopter",
      "skywrath-mage",
      "marci",
      "primal-beast",
      "ancient-apparition",
      "warlock"
    ],
    "weakAgainst": [
      "treant-protector",
      "phoenix",
      "doom",
      "shadow-shaman",
      "hoodwink",
      "lion"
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
    "overallWin": 0.542,
    "winByBracket": {
      "herald": 0.539,
      "guardian": 0.546,
      "crusader": 0.547,
      "archon": 0.55,
      "legend": 0.541,
      "ancient": 0.539,
      "divine": 0.524
    },
    "pickByBracket": {
      "herald": 8979,
      "guardian": 32669,
      "crusader": 70641,
      "archon": 129405,
      "legend": 153288,
      "ancient": 92420,
      "divine": 64987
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
    "overallWin": 0.49,
    "winByBracket": {
      "herald": 0.467,
      "guardian": 0.479,
      "crusader": 0.481,
      "archon": 0.485,
      "legend": 0.492,
      "ancient": 0.493,
      "divine": 0.5
    },
    "pickByBracket": {
      "herald": 2013,
      "guardian": 8330,
      "crusader": 19264,
      "archon": 37756,
      "legend": 49618,
      "ancient": 35023,
      "divine": 32022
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
      "chen",
      "keeper-of-the-light",
      "shadow-demon",
      "treant-protector",
      "invoker"
    ],
    "startItems": [
      "Iron Branch",
      "Faerie Fire",
      "Observer and Sentry Wards",
      "Tango",
      "Blood Grenade",
      "Smoke of Deceit"
    ],
    "coreItems": [
      "Arcane Boots",
      "Blink Dagger",
      "Essence Distiller",
      "Staff of Wizardry",
      "Eul's Scepter of Divinity"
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
    "overallWin": 0.488,
    "winByBracket": {
      "herald": 0.492,
      "guardian": 0.484,
      "crusader": 0.484,
      "archon": 0.485,
      "legend": 0.486,
      "ancient": 0.491,
      "divine": 0.496
    },
    "pickByBracket": {
      "herald": 6577,
      "guardian": 27147,
      "crusader": 66490,
      "archon": 142319,
      "legend": 199494,
      "ancient": 133219,
      "divine": 96682
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
      "herald": 0.52,
      "guardian": 0.531,
      "crusader": 0.531,
      "archon": 0.526,
      "legend": 0.521,
      "ancient": 0.514,
      "divine": 0.512
    },
    "pickByBracket": {
      "herald": 5362,
      "guardian": 20470,
      "crusader": 48301,
      "archon": 100667,
      "legend": 140808,
      "ancient": 98595,
      "divine": 79041
    },
    "counters": [
      "disruptor",
      "lion",
      "jakiro",
      "void-spirit",
      "centaur-warrunner",
      "underlord"
    ],
    "weakAgainst": [
      "dragon-knight",
      "phoenix",
      "queen-of-pain",
      "invoker",
      "bristleback",
      "doom"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Observer Ward",
      "Sentry Ward",
      "Faerie Fire",
      "Quelling Blade"
    ],
    "coreItems": [
      "Ogre Axe",
      "Staff of Wizardry",
      "Point Booster",
      "Blade of Alacrity",
      "Aghanim's Scepter"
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
    "overallWin": 0.476,
    "winByBracket": {
      "herald": 0.428,
      "guardian": 0.436,
      "crusader": 0.45,
      "archon": 0.469,
      "legend": 0.485,
      "ancient": 0.485,
      "divine": 0.489
    },
    "pickByBracket": {
      "herald": 2016,
      "guardian": 7283,
      "crusader": 17039,
      "archon": 33543,
      "legend": 45137,
      "ancient": 31619,
      "divine": 28651
    },
    "counters": [],
    "weakAgainst": [],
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
      "Arcane Boots",
      "Aghanim's Shard",
      "Essence Distiller",
      "Vitality Booster"
    ]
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
    "overallWin": 0.477,
    "winByBracket": {
      "herald": 0.471,
      "guardian": 0.476,
      "crusader": 0.479,
      "archon": 0.481,
      "legend": 0.478,
      "ancient": 0.47,
      "divine": 0.465
    },
    "pickByBracket": {
      "herald": 8522,
      "guardian": 26571,
      "crusader": 52766,
      "archon": 87100,
      "legend": 86665,
      "ancient": 43356,
      "divine": 24096
    },
    "counters": [
      "medusa",
      "earthshaker",
      "night-stalker",
      "undying",
      "pugna",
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
      "herald": 0.527,
      "guardian": 0.53,
      "crusader": 0.531,
      "archon": 0.53,
      "legend": 0.53,
      "ancient": 0.526,
      "divine": 0.521
    },
    "pickByBracket": {
      "herald": 11174,
      "guardian": 40727,
      "crusader": 81600,
      "archon": 136969,
      "legend": 140273,
      "ancient": 74875,
      "divine": 41948
    },
    "counters": [
      "razor",
      "kunkka",
      "ring-master",
      "nature-s-prophet",
      "dark-willow",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "batrider",
      "dawnbreaker",
      "hoodwink",
      "primal-beast",
      "beastmaster",
      "juggernaut"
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
    "overallWin": 0.525,
    "winByBracket": {
      "herald": 0.551,
      "guardian": 0.542,
      "crusader": 0.534,
      "archon": 0.526,
      "legend": 0.522,
      "ancient": 0.516,
      "divine": 0.518
    },
    "pickByBracket": {
      "herald": 6280,
      "guardian": 25277,
      "crusader": 56662,
      "archon": 104760,
      "legend": 114246,
      "ancient": 61141,
      "divine": 35609
    },
    "counters": [
      "ursa",
      "lina",
      "slardar",
      "jakiro",
      "tidehunter",
      "timbersaw"
    ],
    "weakAgainst": [
      "largo",
      "puck",
      "spirit-breaker",
      "keeper-of-the-light",
      "doom",
      "faceless-void"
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
      "Force Staff",
      "Glimmer Cape",
      "Pavise"
    ]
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
    "overallWin": 0.498,
    "winByBracket": {
      "herald": 0.5,
      "guardian": 0.5,
      "crusader": 0.503,
      "archon": 0.499,
      "legend": 0.496,
      "ancient": 0.495,
      "divine": 0.494
    },
    "pickByBracket": {
      "herald": 8585,
      "guardian": 30460,
      "crusader": 60602,
      "archon": 99842,
      "legend": 103480,
      "ancient": 56690,
      "divine": 36019
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.503,
    "winByBracket": {
      "herald": 0.524,
      "guardian": 0.511,
      "crusader": 0.506,
      "archon": 0.505,
      "legend": 0.501,
      "ancient": 0.498,
      "divine": 0.491
    },
    "pickByBracket": {
      "herald": 4442,
      "guardian": 15350,
      "crusader": 29765,
      "archon": 49110,
      "legend": 50264,
      "ancient": 27320,
      "divine": 15488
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
    "overallWin": 0.494,
    "winByBracket": {
      "herald": 0.532,
      "guardian": 0.523,
      "crusader": 0.506,
      "archon": 0.491,
      "legend": 0.488,
      "ancient": 0.487,
      "divine": 0.492
    },
    "pickByBracket": {
      "herald": 6406,
      "guardian": 23139,
      "crusader": 51873,
      "archon": 98928,
      "legend": 122156,
      "ancient": 73646,
      "divine": 52547
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.453,
    "winByBracket": {
      "herald": 0.449,
      "guardian": 0.459,
      "crusader": 0.459,
      "archon": 0.459,
      "legend": 0.453,
      "ancient": 0.448,
      "divine": 0.445
    },
    "pickByBracket": {
      "herald": 2962,
      "guardian": 10351,
      "crusader": 23533,
      "archon": 46021,
      "legend": 59487,
      "ancient": 38402,
      "divine": 23687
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
    "overallWin": 0.505,
    "winByBracket": {
      "herald": 0.516,
      "guardian": 0.511,
      "crusader": 0.51,
      "archon": 0.509,
      "legend": 0.502,
      "ancient": 0.499,
      "divine": 0.489
    },
    "pickByBracket": {
      "herald": 16931,
      "guardian": 56617,
      "crusader": 113668,
      "archon": 192718,
      "legend": 192645,
      "ancient": 92003,
      "divine": 43649
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.542,
    "winByBracket": {
      "herald": 0.558,
      "guardian": 0.547,
      "crusader": 0.544,
      "archon": 0.542,
      "legend": 0.543,
      "ancient": 0.541,
      "divine": 0.531
    },
    "pickByBracket": {
      "herald": 5028,
      "guardian": 20246,
      "crusader": 45084,
      "archon": 77946,
      "legend": 77988,
      "ancient": 39383,
      "divine": 22256
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [
      "Iron Branch",
      "Quelling Blade",
      "Magic Stick",
      "Tango",
      "Circlet",
      "Faerie Fire"
    ],
    "coreItems": [
      "Sacred Relic",
      "Talisman of Evasion",
      "Radiance",
      "Blade of Alacrity",
      "Yasha"
    ]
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
      "herald": 0.498,
      "guardian": 0.491,
      "crusader": 0.488,
      "archon": 0.482,
      "legend": 0.477,
      "ancient": 0.474,
      "divine": 0.475
    },
    "pickByBracket": {
      "herald": 10024,
      "guardian": 34492,
      "crusader": 71166,
      "archon": 122362,
      "legend": 135568,
      "ancient": 76293,
      "divine": 48996
    },
    "counters": [
      "clinkz",
      "dawnbreaker",
      "silencer",
      "undying",
      "terrorblade",
      "morphling"
    ],
    "weakAgainst": [
      "treant-protector",
      "keeper-of-the-light",
      "sniper",
      "monkey-king",
      "marci",
      "tidehunter"
    ],
    "startItems": [
      "Boots of Speed",
      "Tango",
      "Observer and Sentry Wards",
      "Blood Grenade",
      "Iron Branch",
      "Sentry Ward"
    ],
    "coreItems": [
      "Phase Boots",
      "Blitz Knuckles",
      "Drum of Endurance",
      "Claymore",
      "Shadow Blade"
    ]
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
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.479,
      "guardian": 0.482,
      "crusader": 0.485,
      "archon": 0.481,
      "legend": 0.489,
      "ancient": 0.497,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 3623,
      "guardian": 12277,
      "crusader": 25606,
      "archon": 46301,
      "legend": 56236,
      "ancient": 37254,
      "divine": 29860
    },
    "counters": [
      "templar-assassin",
      "dark-seer",
      "void-spirit",
      "queen-of-pain",
      "alchemist",
      "warlock"
    ],
    "weakAgainst": [
      "mirana",
      "treant-protector",
      "huskar",
      "sniper",
      "dawnbreaker",
      "marci"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Observer Ward",
      "Circlet",
      "Magic Stick"
    ],
    "coreItems": [
      "Ogre Axe",
      "Staff of Wizardry",
      "Kaya",
      "Oblivion Staff",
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
    "overallWin": 0.519,
    "winByBracket": {
      "herald": 0.504,
      "guardian": 0.502,
      "crusader": 0.508,
      "archon": 0.519,
      "legend": 0.522,
      "ancient": 0.524,
      "divine": 0.524
    },
    "pickByBracket": {
      "herald": 7225,
      "guardian": 25556,
      "crusader": 53805,
      "archon": 98455,
      "legend": 118617,
      "ancient": 76490,
      "divine": 58956
    },
    "counters": [
      "dark-seer",
      "skywrath-mage",
      "ursa",
      "centaur-warrunner",
      "lina",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "sniper",
      "lion",
      "brewmaster",
      "invoker",
      "ring-master",
      "tiny"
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
      "herald": 0.498,
      "guardian": 0.509,
      "crusader": 0.508,
      "archon": 0.508,
      "legend": 0.503,
      "ancient": 0.507,
      "divine": 0.512
    },
    "pickByBracket": {
      "herald": 6767,
      "guardian": 23818,
      "crusader": 49148,
      "archon": 84332,
      "legend": 90446,
      "ancient": 52698,
      "divine": 37245
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.461,
    "winByBracket": {
      "herald": 0.464,
      "guardian": 0.457,
      "crusader": 0.454,
      "archon": 0.456,
      "legend": 0.461,
      "ancient": 0.475,
      "divine": 0.469
    },
    "pickByBracket": {
      "herald": 3291,
      "guardian": 10942,
      "crusader": 21286,
      "archon": 32634,
      "legend": 31132,
      "ancient": 17334,
      "divine": 11454
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.462,
    "winByBracket": {
      "herald": 0.455,
      "guardian": 0.461,
      "crusader": 0.458,
      "archon": 0.455,
      "legend": 0.463,
      "ancient": 0.462,
      "divine": 0.481
    },
    "pickByBracket": {
      "herald": 2792,
      "guardian": 8578,
      "crusader": 16423,
      "archon": 24354,
      "legend": 24630,
      "ancient": 14233,
      "divine": 12418
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.5,
    "winByBracket": {
      "herald": 0.492,
      "guardian": 0.503,
      "crusader": 0.508,
      "archon": 0.505,
      "legend": 0.501,
      "ancient": 0.492,
      "divine": 0.488
    },
    "pickByBracket": {
      "herald": 4545,
      "guardian": 17109,
      "crusader": 39041,
      "archon": 73468,
      "legend": 85060,
      "ancient": 47548,
      "divine": 26837
    },
    "counters": [
      "sniper",
      "spirit-breaker",
      "kez",
      "morphling",
      "weaver",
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
      "Quelling Blade",
      "Circlet"
    ],
    "coreItems": [
      "Blink Dagger",
      "Staff of Wizardry",
      "Ogre Axe",
      "Point Booster",
      "Aghanim's Shard"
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
      "herald": 0.471,
      "guardian": 0.458,
      "crusader": 0.448,
      "archon": 0.445,
      "legend": 0.446,
      "ancient": 0.44,
      "divine": 0.444
    },
    "pickByBracket": {
      "herald": 2629,
      "guardian": 9346,
      "crusader": 19748,
      "archon": 34785,
      "legend": 41518,
      "ancient": 27327,
      "divine": 21006
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.461,
    "winByBracket": {
      "herald": 0.439,
      "guardian": 0.448,
      "crusader": 0.448,
      "archon": 0.456,
      "legend": 0.463,
      "ancient": 0.476,
      "divine": 0.482
    },
    "pickByBracket": {
      "herald": 2705,
      "guardian": 9427,
      "crusader": 19431,
      "archon": 31509,
      "legend": 34419,
      "ancient": 20300,
      "divine": 14368
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.464,
    "winByBracket": {
      "herald": 0.473,
      "guardian": 0.449,
      "crusader": 0.456,
      "archon": 0.455,
      "legend": 0.463,
      "ancient": 0.47,
      "divine": 0.485
    },
    "pickByBracket": {
      "herald": 3301,
      "guardian": 9700,
      "crusader": 17849,
      "archon": 27986,
      "legend": 32412,
      "ancient": 21585,
      "divine": 19488
    },
    "counters": [
      "weaver",
      "bristleback",
      "leshrac",
      "void-spirit",
      "mars",
      "enchantress"
    ],
    "weakAgainst": [
      "enigma",
      "bane",
      "keeper-of-the-light",
      "sniper",
      "treant-protector",
      "kez"
    ],
    "startItems": [
      "Iron Branch",
      "Gauntlets of Strength",
      "Tango",
      "Magic Stick",
      "Faerie Fire",
      "Circlet"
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
      "herald": 0.495,
      "guardian": 0.47,
      "crusader": 0.465,
      "archon": 0.464,
      "legend": 0.459,
      "ancient": 0.461,
      "divine": 0.47
    },
    "pickByBracket": {
      "herald": 1738,
      "guardian": 5571,
      "crusader": 10466,
      "archon": 15952,
      "legend": 15720,
      "ancient": 8441,
      "divine": 5392
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.536,
    "winByBracket": {
      "herald": 0.54,
      "guardian": 0.529,
      "crusader": 0.543,
      "archon": 0.541,
      "legend": 0.534,
      "ancient": 0.535,
      "divine": 0.53
    },
    "pickByBracket": {
      "herald": 4679,
      "guardian": 13509,
      "crusader": 23429,
      "archon": 35888,
      "legend": 38334,
      "ancient": 23125,
      "divine": 16904
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.489,
    "winByBracket": {
      "herald": 0.442,
      "guardian": 0.461,
      "crusader": 0.476,
      "archon": 0.48,
      "legend": 0.49,
      "ancient": 0.498,
      "divine": 0.507
    },
    "pickByBracket": {
      "herald": 1867,
      "guardian": 6753,
      "crusader": 15149,
      "archon": 29792,
      "legend": 40315,
      "ancient": 30880,
      "divine": 25783
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.496,
    "winByBracket": {
      "herald": 0.519,
      "guardian": 0.513,
      "crusader": 0.511,
      "archon": 0.501,
      "legend": 0.497,
      "ancient": 0.474,
      "divine": 0.481
    },
    "pickByBracket": {
      "herald": 2076,
      "guardian": 7917,
      "crusader": 18335,
      "archon": 34826,
      "legend": 38735,
      "ancient": 19896,
      "divine": 10702
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.496,
    "winByBracket": {
      "herald": 0.487,
      "guardian": 0.498,
      "crusader": 0.497,
      "archon": 0.5,
      "legend": 0.496,
      "ancient": 0.491,
      "divine": 0.495
    },
    "pickByBracket": {
      "herald": 6612,
      "guardian": 25301,
      "crusader": 54599,
      "archon": 97767,
      "legend": 106070,
      "ancient": 57290,
      "divine": 36672
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.486,
    "winByBracket": {
      "herald": 0.458,
      "guardian": 0.452,
      "crusader": 0.464,
      "archon": 0.485,
      "legend": 0.496,
      "ancient": 0.502,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 4900,
      "guardian": 15111,
      "crusader": 28967,
      "archon": 48048,
      "legend": 54174,
      "ancient": 32599,
      "divine": 21497
    },
    "counters": [
      "underlord",
      "timbersaw",
      "morphling",
      "dark-willow",
      "muerta",
      "gyrocopter"
    ],
    "weakAgainst": [
      "treant-protector",
      "silencer",
      "faceless-void",
      "sniper",
      "lich",
      "doom"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Quelling Blade",
      "Faerie Fire",
      "Magic Stick",
      "Circlet"
    ],
    "coreItems": [
      "Broadsword",
      "Mithril Hammer",
      "Blink Dagger",
      "Battle Fury",
      "Ogre Axe"
    ]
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
    "overallWin": 0.531,
    "winByBracket": {
      "herald": 0.526,
      "guardian": 0.53,
      "crusader": 0.536,
      "archon": 0.533,
      "legend": 0.534,
      "ancient": 0.527,
      "divine": 0.519
    },
    "pickByBracket": {
      "herald": 5685,
      "guardian": 20153,
      "crusader": 41991,
      "archon": 74500,
      "legend": 81243,
      "ancient": 44256,
      "divine": 22927
    },
    "counters": [
      "lich",
      "ursa",
      "shadow-shaman",
      "disruptor",
      "lina",
      "queen-of-pain"
    ],
    "weakAgainst": [
      "rubick",
      "crystal-maiden",
      "doom",
      "ogre-magi",
      "luna",
      "windranger"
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
    "overallWin": 0.491,
    "winByBracket": {
      "herald": 0.492,
      "guardian": 0.489,
      "crusader": 0.494,
      "archon": 0.493,
      "legend": 0.492,
      "ancient": 0.49,
      "divine": 0.483
    },
    "pickByBracket": {
      "herald": 6160,
      "guardian": 21217,
      "crusader": 44803,
      "archon": 79461,
      "legend": 86830,
      "ancient": 48435,
      "divine": 29545
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.483,
    "winByBracket": {
      "herald": 0.484,
      "guardian": 0.482,
      "crusader": 0.479,
      "archon": 0.482,
      "legend": 0.485,
      "ancient": 0.487,
      "divine": 0.486
    },
    "pickByBracket": {
      "herald": 10116,
      "guardian": 28251,
      "crusader": 46275,
      "archon": 66261,
      "legend": 61801,
      "ancient": 30579,
      "divine": 18247
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.529,
    "winByBracket": {
      "herald": 0.536,
      "guardian": 0.516,
      "crusader": 0.518,
      "archon": 0.518,
      "legend": 0.529,
      "ancient": 0.537,
      "divine": 0.553
    },
    "pickByBracket": {
      "herald": 1353,
      "guardian": 4517,
      "crusader": 9111,
      "archon": 14751,
      "legend": 16292,
      "ancient": 10575,
      "divine": 10111
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.479,
      "guardian": 0.486,
      "crusader": 0.488,
      "archon": 0.502,
      "legend": 0.504,
      "ancient": 0.507,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 2549,
      "guardian": 8510,
      "crusader": 17929,
      "archon": 34873,
      "legend": 48505,
      "ancient": 35875,
      "divine": 33835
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
    "overallWin": 0.498,
    "winByBracket": {
      "herald": 0.497,
      "guardian": 0.513,
      "crusader": 0.512,
      "archon": 0.503,
      "legend": 0.492,
      "ancient": 0.491,
      "divine": 0.482
    },
    "pickByBracket": {
      "herald": 3845,
      "guardian": 14314,
      "crusader": 30278,
      "archon": 54745,
      "legend": 58319,
      "ancient": 30304,
      "divine": 21933
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.501,
    "winByBracket": {
      "herald": 0.505,
      "guardian": 0.505,
      "crusader": 0.496,
      "archon": 0.499,
      "legend": 0.501,
      "ancient": 0.504,
      "divine": 0.502
    },
    "pickByBracket": {
      "herald": 6465,
      "guardian": 19330,
      "crusader": 33762,
      "archon": 54195,
      "legend": 57546,
      "ancient": 32601,
      "divine": 24587
    },
    "counters": [
      "ancient-apparition",
      "brewmaster",
      "lion",
      "queen-of-pain",
      "snapfire"
    ],
    "weakAgainst": [
      "morphling",
      "tiny",
      "centaur-warrunner",
      "batrider",
      "shadow-demon",
      "rubick"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Faerie Fire",
      "Circlet",
      "Magic Stick",
      "Magic Wand"
    ],
    "coreItems": [
      "Mithril Hammer",
      "Aghanim's Shard",
      "Blade of Alacrity",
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
    "overallWin": 0.498,
    "winByBracket": {
      "herald": 0.497,
      "guardian": 0.497,
      "crusader": 0.494,
      "archon": 0.494,
      "legend": 0.496,
      "ancient": 0.502,
      "divine": 0.508
    },
    "pickByBracket": {
      "herald": 10824,
      "guardian": 36516,
      "crusader": 73320,
      "archon": 130191,
      "legend": 153999,
      "ancient": 96514,
      "divine": 73381
    },
    "counters": [
      "zeus",
      "grimstroke",
      "weaver",
      "lifestealer",
      "underlord",
      "crystal-maiden"
    ],
    "weakAgainst": [
      "treant-protector",
      "enigma",
      "lone-druid",
      "ember-spirit",
      "bane",
      "io"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Circlet",
      "Observer and Sentry Wards",
      "Faerie Fire",
      "Blood Grenade"
    ],
    "coreItems": [
      "Essence Distiller",
      "Mithril Hammer",
      "Vitality Booster",
      "Maelstrom",
      "Blade of Alacrity"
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
    "overallWin": 0.503,
    "winByBracket": {
      "herald": 0.479,
      "guardian": 0.487,
      "crusader": 0.49,
      "archon": 0.495,
      "legend": 0.508,
      "ancient": 0.508,
      "divine": 0.522
    },
    "pickByBracket": {
      "herald": 2703,
      "guardian": 10005,
      "crusader": 21147,
      "archon": 36017,
      "legend": 41148,
      "ancient": 26870,
      "divine": 25987
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
    "overallWin": 0.515,
    "winByBracket": {
      "herald": 0.514,
      "guardian": 0.521,
      "crusader": 0.522,
      "archon": 0.521,
      "legend": 0.515,
      "ancient": 0.506,
      "divine": 0.498
    },
    "pickByBracket": {
      "herald": 10556,
      "guardian": 40293,
      "crusader": 86863,
      "archon": 154648,
      "legend": 165826,
      "ancient": 86918,
      "divine": 51784
    },
    "counters": [
      "dazzle",
      "outworld-devourer",
      "kez",
      "slark",
      "centaur-warrunner",
      "pudge"
    ],
    "weakAgainst": [
      "ember-spirit",
      "snapfire",
      "largo",
      "earthshaker",
      "clockwerk",
      "mirana"
    ],
    "startItems": [
      "Iron Branch",
      "Tango",
      "Blood Grenade",
      "Observer and Sentry Wards",
      "Smoke of Deceit",
      "Enchanted Mango"
    ],
    "coreItems": [
      "Arcane Boots",
      "Pavise",
      "Blink Dagger",
      "Aghanim's Shard",
      "Staff of Wizardry"
    ]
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
    "overallWin": 0.547,
    "winByBracket": {
      "herald": 0.557,
      "guardian": 0.56,
      "crusader": 0.56,
      "archon": 0.552,
      "legend": 0.544,
      "ancient": 0.538,
      "divine": 0.526
    },
    "pickByBracket": {
      "herald": 7901,
      "guardian": 29567,
      "crusader": 64615,
      "archon": 118130,
      "legend": 132542,
      "ancient": 70147,
      "divine": 37169
    },
    "counters": [],
    "weakAgainst": [],
    "startItems": [],
    "coreItems": []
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
      "herald": 0.481,
      "guardian": 0.488,
      "crusader": 0.497,
      "archon": 0.495,
      "legend": 0.496,
      "ancient": 0.492,
      "divine": 0.485
    },
    "pickByBracket": {
      "herald": 8672,
      "guardian": 28537,
      "crusader": 57696,
      "archon": 101126,
      "legend": 109943,
      "ancient": 59264,
      "divine": 35221
    },
    "counters": [
      "dawnbreaker",
      "invoker",
      "necrophos",
      "ursa",
      "axe",
      "lion"
    ],
    "weakAgainst": [
      "juggernaut",
      "windranger",
      "grimstroke",
      "sniper",
      "centaur-warrunner",
      "ember-spirit"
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
