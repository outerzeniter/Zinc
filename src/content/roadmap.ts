import type { ItemName } from '@/components/features/items';

export interface Release {
  name: string;
  /** Where it falls in the order. Leave dates out until they are certain. */
  stage: string;
  summary: string;
  circuit: {
    name: string;
    /** What makes this Circuit different to play. */
    twist: string;
    boss: string;
    /** Room centres in a 240 by 160 box. The last one is the boss. */
    rooms: [number, number][];
    /** Pairs of rooms that are wired together, by index. */
    wires: [number, number][];
  };
  items: { name: string; art: ItemName }[];
  /** Said beside the items. */
  itemsNote: string;
}

/**
 * Planned releases, first to last. Each one adds a Circuit with its own layout
 * and the items found there. All of it is ideas until the game is made.
 */
export const releases: Release[] = [
  {
    name: 'Power On',
    stage: 'First release',
    summary: 'The base game. Study, open a room, fight, upgrade and do it again.',
    circuit: {
      name: 'The Starter Circuit',
      twist: 'One clean loop of six rooms that teaches you the rhythm.',
      boss: 'The Gatekeeper',
      rooms: [[40, 40], [120, 40], [200, 40], [200, 120], [120, 120], [40, 120]],
      wires: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
    },
    items: [
      { name: 'Arc Blade', art: 'arcBlade' },
      { name: 'Plated Vest', art: 'platedVest' },
      { name: 'Scout Drone', art: 'scoutDrone' },
    ],
    itemsNote: 'The full starting codex: weapons, armor and tools.',
  },
  {
    name: 'Deep Freeze',
    stage: 'Second release',
    summary: 'The cooling system has failed, and the ice has started to spread.',
    circuit: {
      name: 'The Coolant Circuit',
      twist: 'A spiral that winds inward. Floors are slick, so where you stand matters.',
      boss: 'Absolute Zero',
      rooms: [[30, 30], [120, 30], [210, 30], [210, 130], [120, 130], [30, 130], [30, 80], [120, 80]],
      wires: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]],
    },
    items: [
      { name: 'Frost Flail', art: 'frostFlail' },
      { name: 'Coolant Tank', art: 'coolantTank' },
      { name: 'Ice Drone', art: 'iceDrone' },
    ],
    itemsNote: 'A new weapon class, Flails, and gear that slows enemies down.',
  },
  {
    name: 'Party Line',
    stage: 'Third release',
    summary: 'The first Circuit for friends. It stays separate, so solo players miss nothing.',
    circuit: {
      name: 'The Party Circuit',
      twist: 'Four arms around one core. Each friend powers an arm, and the core opens when all are lit.',
      boss: 'The Switchboard',
      rooms: [[40, 30], [200, 30], [40, 130], [200, 130], [120, 80]],
      wires: [[0, 4], [1, 4], [2, 4], [3, 4]],
    },
    items: [
      { name: 'Link Banner', art: 'linkBanner' },
      { name: 'Relay Shield', art: 'relayShield' },
      { name: 'Signal Horn', art: 'signalHorn' },
    ],
    itemsNote: 'Team gear that is found and used only on the Party Circuit.',
  },
  {
    name: 'Overgrowth',
    stage: 'Fourth release',
    summary: 'Something green has taken root in the old server halls.',
    circuit: {
      name: 'The Garden Circuit',
      twist: 'The path branches, and you choose which way to grow. Every branch leads to the boss.',
      boss: 'The Root Process',
      rooms: [[30, 80], [90, 40], [90, 120], [150, 20], [150, 80], [150, 140], [210, 80]],
      wires: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [5, 6]],
    },
    items: [
      { name: 'Thorn Whip', art: 'thornWhip' },
      { name: 'Bark Plate', art: 'barkPlate' },
      { name: 'Seed Trap', art: 'seedTrap' },
    ],
    itemsNote: 'A new weapon class, Whips, plus the first plant creatures for your codex.',
  },
  {
    name: 'Blackout',
    stage: 'Fifth release',
    summary: 'The lights go out, and the map goes with them.',
    circuit: {
      name: 'The Dark Circuit',
      twist: 'Rooms stay hidden until you study next to them. Some paths are dead ends with extra loot.',
      boss: 'Null',
      rooms: [[30, 130], [30, 60], [90, 60], [90, 130], [150, 130], [150, 30], [90, 15], [210, 130], [210, 60]],
      wires: [[0, 1], [1, 2], [2, 3], [2, 6], [3, 4], [4, 5], [4, 7], [7, 8]],
    },
    items: [
      { name: 'Lantern Staff', art: 'lanternStaff' },
      { name: 'Shadow Boots', art: 'shadowBoots' },
      { name: 'Echo Scanner', art: 'echoScanner' },
    ],
    itemsNote: 'A new weapon class, Staffs, and tools for finding your way in the dark.',
  },
];
