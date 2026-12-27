import type { ItemName } from '@/components/features/items';
import { gameCircuit } from './game';

export interface Release {
  name: string;
  /** Where it falls in the order. Leave dates out until they are certain. */
  stage: string;
  /** Whether it is made. What isn't gets a dashed marker. */
  made: boolean;
  summary: string;
  circuit: {
    name: string;
    /** What makes this Circuit different to play. */
    twist: string;
    /** One of them waits in the last room, and it isn't always the same one. */
    bosses: string[];
    /** Room centres in a 240 by 160 box. The last one is the boss. */
    rooms: [number, number][];
    /** Pairs of rooms that are wired together, by index. */
    wires: [number, number][];
  };
  items: { name: string; art: ItemName }[];
  /** Said beside the items. */
  itemsNote: string;
}

/** The layout and bosses of a Circuit that is in the game. */
function mapOf(id: string) {
  const { name, rooms, wires, bosses } = gameCircuit(id);
  return { name: `The ${name}`, rooms, wires, bosses: bosses.map((boss) => boss.name) };
}

/**
 * What the first release has, and then what is planned after it. The maps and
 * bosses of what is made come from the game. The game itself isn't out yet.
 */
export const releases: Release[] = [
  {
    name: 'Power On',
    stage: 'First release',
    made: true,
    summary: 'Study, open a room, fight, upgrade and do it again.',
    circuit: {
      twist: 'One clean loop of six rooms that teaches you the rhythm.',
      ...mapOf('starter'),
    },
    items: [
      { name: 'Arc Blade', art: 'arcBlade' },
      { name: 'Plated Vest', art: 'platedVest' },
      { name: 'Scout Drone', art: 'scoutDrone' },
    ],
    itemsNote: 'The gear you start with. There is a lot more to find here.',
  },
  {
    name: 'Deep Freeze',
    stage: 'First release',
    made: true,
    summary: 'The cooling system has failed, and the ice has started to spread.',
    circuit: {
      twist: 'A spiral that winds inward. Floors are slick, so you slide until something stops you.',
      ...mapOf('coolant'),
    },
    items: [
      { name: 'Frost Flail', art: 'frostFlail' },
      { name: 'Coolant Tank', art: 'coolantTank' },
      { name: 'Ice Drone', art: 'iceDrone' },
    ],
    itemsNote: 'Gear that chills enemies, and weapons made of ice.',
  },
  {
    name: 'Overgrowth',
    stage: 'First release',
    made: true,
    summary: 'Something green has taken root in the old server halls.',
    circuit: {
      twist: 'The path branches, and you choose which way to grow. Every branch leads to the boss.',
      ...mapOf('garden'),
    },
    items: [
      { name: 'Thorn Whip', art: 'thornWhip' },
      { name: 'Bark Plate', art: 'barkPlate' },
      { name: 'Seed Trap', art: 'seedTrap' },
    ],
    itemsNote: 'Gear with poison, thorns and healing, and plant creatures for your codex.',
  },
  {
    name: 'Blackout',
    stage: 'First release',
    made: true,
    summary: 'The lights go out, and the map goes with them.',
    circuit: {
      twist: 'Rooms stay hidden until you clear the one next to them. Some paths are dead ends with extra loot.',
      ...mapOf('dark'),
    },
    items: [
      { name: 'Lantern Staff', art: 'lanternStaff' },
      { name: 'Shadow Boots', art: 'shadowBoots' },
      { name: 'Echo Scanner', art: 'echoScanner' },
    ],
    itemsNote: 'The strongest gear in the game, for fights in the fog.',
  },
  {
    name: 'Party Line',
    stage: 'Planned',
    made: false,
    summary: 'The first Circuit for friends, and the next big thing to make. It stays separate, so solo players miss nothing.',
    circuit: {
      name: 'The Party Circuit',
      twist: 'Four arms around one core. Each friend powers an arm, and the core opens when all are lit.',
      bosses: ['The Switchboard'],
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
];
