import type { ItemName } from '@/components/features/items';

export interface CodexSection {
  /** Used in links, such as /features/loot/#armor. */
  id: string;
  /** Shown on the section's tab. */
  title: string;
  body: string;
  classes: { title: string; body: string; items: { name: string; art: ItemName }[] }[];
}

/**
 * Every item planned for the first release. Items for later ones are in
 * roadmap.ts. The game is not made yet, so these are ideas.
 */
export const codex: CodexSection[] = [
  {
    id: 'weapons',
    title: 'Weapons',
    body: 'Your weapon sets how you fight. Upgrades add damage and unlock a second attack.',
    classes: [
      {
        title: 'Swords',
        body: 'Balanced and quick. A good first pick.',
        items: [
          { name: 'Arc Blade', art: 'arcBlade' },
          { name: 'Fuse Saber', art: 'fuseSaber' },
          { name: 'Splitwire', art: 'splitwire' },
        ],
      },
      {
        title: 'Spears',
        body: 'Long reach, so you can strike and stay safe.',
        items: [
          { name: 'Live Wire', art: 'liveWire' },
          { name: 'Long Probe', art: 'longProbe' },
          { name: 'Trident Node', art: 'tridentNode' },
        ],
      },
      {
        title: 'Bows',
        body: 'Slow to draw, strong from across the room.',
        items: [
          { name: 'Volt Bow', art: 'voltBow' },
          { name: 'Coil Crossbow', art: 'coilCrossbow' },
          { name: 'Relay Bow', art: 'relayBow' },
        ],
      },
      {
        title: 'Hammers',
        body: 'Heavy swings that break through armor.',
        items: [
          { name: 'Ground Hammer', art: 'groundHammer' },
          { name: 'Piston Maul', art: 'pistonMaul' },
          { name: 'Breaker', art: 'breaker' },
        ],
      },
      {
        title: 'Daggers',
        body: 'Short and very fast, for getting in close.',
        items: [
          { name: 'Short Pin', art: 'shortPin' },
          { name: 'Twin Shards', art: 'twinShards' },
          { name: 'Solder Knife', art: 'solderKnife' },
        ],
      },
      {
        title: 'Blasters',
        body: 'Steady shots that need time to recharge.',
        items: [
          { name: 'Spark Pistol', art: 'sparkPistol' },
          { name: 'Rail Rifle', art: 'railRifle' },
          { name: 'Capacitor Cannon', art: 'capacitorCannon' },
        ],
      },
    ],
  },
  {
    id: 'armor',
    title: 'Armor',
    body: 'Armor keeps you in the fight. Upgrades let you take more hits before you have to retreat.',
    classes: [
      {
        title: 'Helmets',
        body: 'See threats sooner and shake off stuns.',
        items: [
          { name: 'Visor Helm', art: 'visorHelm' },
          { name: 'Antenna Helm', art: 'antennaHelm' },
          { name: 'Scout Hood', art: 'scoutHood' },
        ],
      },
      {
        title: 'Chestplates',
        body: 'Your main protection. Heavier means slower.',
        items: [
          { name: 'Plated Vest', art: 'platedVest' },
          { name: 'Coil Harness', art: 'coilHarness' },
          { name: 'Fiber Cloak', art: 'fiberCloak' },
        ],
      },
      {
        title: 'Gauntlets',
        body: 'Hold on tighter and hit a little harder.',
        items: [
          { name: 'Grip Glove', art: 'gripGlove' },
          { name: 'Knuckle Guard', art: 'knuckleGuard' },
          { name: 'Wrist Coil', art: 'wristCoil' },
        ],
      },
      {
        title: 'Boots',
        body: 'Dodge faster, or stand your ground.',
        items: [
          { name: 'Ground Boots', art: 'groundBoots' },
          { name: 'Spring Boots', art: 'springBoots' },
          { name: 'Quiet Boots', art: 'quietBoots' },
        ],
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    body: 'Tools change what you can do in a room. Upgrades make them last longer and recharge faster.',
    classes: [
      {
        title: 'Drones',
        body: 'Small helpers that follow you into a room.',
        items: [
          { name: 'Scout Drone', art: 'scoutDrone' },
          { name: 'Repair Drone', art: 'repairDrone' },
          { name: 'Decoy Drone', art: 'decoyDrone' },
        ],
      },
      {
        title: 'Shields',
        body: 'Block one big hit, then wait for a recharge.',
        items: [
          { name: 'Pulse Shield', art: 'pulseShield' },
          { name: 'Wall Panel', art: 'wallPanel' },
          { name: 'Bubble Field', art: 'bubbleField' },
        ],
      },
      {
        title: 'Scanners',
        body: 'Find weak spots, hidden loot and safe paths.',
        items: [
          { name: 'Wall Scanner', art: 'wallScanner' },
          { name: 'Loot Finder', art: 'lootFinder' },
          { name: 'Key Reader', art: 'keyReader' },
        ],
      },
      {
        title: 'Traps',
        body: 'Set one before the fight and lead the guard to it.',
        items: [
          { name: 'Snare Mine', art: 'snareMine' },
          { name: 'Shock Tile', art: 'shockTile' },
          { name: 'Foam Canister', art: 'foamCanister' },
        ],
      },
    ],
  },
];
