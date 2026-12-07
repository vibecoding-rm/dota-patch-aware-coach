// Auto-generado por scripts/sync-patch-notes.mjs desde el datafeed público de Valve.
// NO editar a mano. Re-sincroniza con: node scripts/sync-patch-notes.mjs
// Última sync: 2026-12-07
// Fuente: https://www.dota2.com/datafeed/patchnotes (cambios reales del parche).

export type HeroPatchChange = {
  /** slug del héroe (coincide con HERO_DATA y HEROES). */
  id: string;
  name: string;
  numericId: number;
  /** Número real de líneas de cambio (héroe + habilidades + talentos) en este parche. */
  changeCount: number;
  /** Cuántas habilidades distintas recibieron ajustes. */
  abilitiesChanged: number;
  /** Iconos que Valve adjunta a las notas (p. ej. "damage", "agility"): pista del tipo de cambio. */
  icons: string[];
};

export const PATCH_NOTES_META = {
  version: "7.42a",
  releasedAt: "2026-11-24",
  sourceUrl: "https://www.dota2.com/patches/7.42a",
  heroesChanged: 39,
  itemsChanged: 3,
  neutralItemsChanged: 1,
} as const;

export const HERO_PATCH_CHANGES: readonly HeroPatchChange[] = [
  {
    "id": "morphling",
    "name": "Morphling",
    "numericId": 10,
    "changeCount": 9,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "riki",
    "name": "Riki",
    "numericId": 32,
    "changeCount": 5,
    "abilitiesChanged": 2,
    "icons": [
      "agility",
      "damage"
    ]
  },
  {
    "id": "lina",
    "name": "Lina",
    "numericId": 25,
    "changeCount": 4,
    "abilitiesChanged": 1,
    "icons": [
      "strength",
      "agility"
    ]
  },
  {
    "id": "dazzle",
    "name": "Dazzle",
    "numericId": 50,
    "changeCount": 4,
    "abilitiesChanged": 1,
    "icons": [
      "intelligence",
      "damage"
    ]
  },
  {
    "id": "beastmaster",
    "name": "Beastmaster",
    "numericId": 38,
    "changeCount": 3,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "huskar",
    "name": "Huskar",
    "numericId": 59,
    "changeCount": 3,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "lycan",
    "name": "Lycan",
    "numericId": 77,
    "changeCount": 3,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "meepo",
    "name": "Meepo",
    "numericId": 82,
    "changeCount": 3,
    "abilitiesChanged": 1,
    "icons": [
      "movement",
      "agility"
    ]
  },
  {
    "id": "visage",
    "name": "Visage",
    "numericId": 92,
    "changeCount": 3,
    "abilitiesChanged": 1,
    "icons": [
      "intelligence",
      "damage"
    ]
  },
  {
    "id": "abaddon",
    "name": "Abaddon",
    "numericId": 102,
    "changeCount": 3,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "grimstroke",
    "name": "Grimstroke",
    "numericId": 121,
    "changeCount": 3,
    "abilitiesChanged": 3,
    "icons": []
  },
  {
    "id": "kez",
    "name": "Kez",
    "numericId": 145,
    "changeCount": 3,
    "abilitiesChanged": 1,
    "icons": [
      "intelligence"
    ]
  },
  {
    "id": "juggernaut",
    "name": "Juggernaut",
    "numericId": 8,
    "changeCount": 2,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "sven",
    "name": "Sven",
    "numericId": 18,
    "changeCount": 2,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "wraith-king",
    "name": "Wraith King",
    "numericId": 42,
    "changeCount": 2,
    "abilitiesChanged": 1,
    "icons": [
      "agility"
    ]
  },
  {
    "id": "phantom-assassin",
    "name": "Phantom Assassin",
    "numericId": 44,
    "changeCount": 2,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "brewmaster",
    "name": "Brewmaster",
    "numericId": 78,
    "changeCount": 2,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "chaos-knight",
    "name": "Chaos Knight",
    "numericId": 81,
    "changeCount": 2,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "naga-siren",
    "name": "Naga Siren",
    "numericId": 89,
    "changeCount": 2,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "troll-warlord",
    "name": "Troll Warlord",
    "numericId": 95,
    "changeCount": 2,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "centaur-warrunner",
    "name": "Centaur Warrunner",
    "numericId": 96,
    "changeCount": 2,
    "abilitiesChanged": 0,
    "icons": []
  },
  {
    "id": "bristleback",
    "name": "Bristleback",
    "numericId": 99,
    "changeCount": 2,
    "abilitiesChanged": 0,
    "icons": [
      "intelligence"
    ]
  },
  {
    "id": "snapfire",
    "name": "Snapfire",
    "numericId": 128,
    "changeCount": 2,
    "abilitiesChanged": 2,
    "icons": []
  },
  {
    "id": "phantom-lancer",
    "name": "Phantom Lancer",
    "numericId": 12,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "sand-king",
    "name": "Sand King",
    "numericId": 16,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "shadow-shaman",
    "name": "Shadow Shaman",
    "numericId": 27,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "enigma",
    "name": "Enigma",
    "numericId": 33,
    "changeCount": 1,
    "abilitiesChanged": 0,
    "icons": []
  },
  {
    "id": "necrophos",
    "name": "Necrophos",
    "numericId": 36,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "faceless-void",
    "name": "Faceless Void",
    "numericId": 41,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "nature-s-prophet",
    "name": "Nature's Prophet",
    "numericId": 53,
    "changeCount": 1,
    "abilitiesChanged": 0,
    "icons": []
  },
  {
    "id": "omniknight",
    "name": "Omniknight",
    "numericId": 57,
    "changeCount": 1,
    "abilitiesChanged": 0,
    "icons": [
      "agility"
    ]
  },
  {
    "id": "broodmother",
    "name": "Broodmother",
    "numericId": 61,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "gyrocopter",
    "name": "Gyrocopter",
    "numericId": 72,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "shadow-demon",
    "name": "Shadow Demon",
    "numericId": 79,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "lone-druid",
    "name": "Lone Druid",
    "numericId": 80,
    "changeCount": 1,
    "abilitiesChanged": 0,
    "icons": []
  },
  {
    "id": "medusa",
    "name": "Medusa",
    "numericId": 94,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "timbersaw",
    "name": "Timbersaw",
    "numericId": 98,
    "changeCount": 1,
    "abilitiesChanged": 0,
    "icons": [
      "armor"
    ]
  },
  {
    "id": "primal-beast",
    "name": "Primal Beast",
    "numericId": 137,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  },
  {
    "id": "largo",
    "name": "Largo",
    "numericId": 155,
    "changeCount": 1,
    "abilitiesChanged": 1,
    "icons": []
  }
];

export const HERO_PATCH_CHANGES_BY_ID: Record<string, HeroPatchChange> = Object.fromEntries(
  HERO_PATCH_CHANGES.map((h) => [h.id, h]),
);
