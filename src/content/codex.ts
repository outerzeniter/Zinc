import type { TextArt } from '@/components/GameArt';
import { game } from './game';

export interface CodexSection {
  /** Used in links, such as /features/loot/#armor. */
  id: string;
  /** Shown on the section's tab. */
  title: string;
  body: string;
  classes: { title: string; body: string; items: { name: string; text: string; evolved: boolean; art: TextArt }[] }[];
}

/** The words for each class. Its items come from the game. */
const sections: { id: string; title: string; body: string; classes: Record<string, string> }[] = [
  {
    id: 'weapons',
    title: 'Weapons',
    body: 'Your weapon decides which cards you draw and how close you have to get. Melee hits next to you, spears, flails and whips reach 2 tiles, and ranged weapons shoot as far as you can see.',
    classes: {
      Swords: 'Melee. Balanced and quick, and the one you start with.',
      Spears: 'Reach 2 tiles, so you can strike and stay out of a swing.',
      Hammers: 'Melee. Heavy swings that hit hard.',
      Daggers: 'Melee. Quick cuts, many in one turn.',
      Flails: 'Reach 2 tiles and wear enemies down with their effects.',
      Whips: 'Reach 2 tiles, with poison, burn and shock on the tip.',
      Bows: 'Ranged. Strong from across the room when nothing is in the way.',
      Blasters: 'Ranged. Steady shots, from pistols to very big rifles.',
      Staffs: 'Ranged. Block, healing and damage in one stick.',
    },
  },
  {
    id: 'armor',
    title: 'Armor',
    body: 'Armor adds health, cards and effects of its own. You wear four pieces at a time.',
    classes: {
      Helmets: 'Draw more cards and see what is coming.',
      Chestplates: 'Block, thorns and most of your extra health.',
      Gauntlets: 'Small effects each time you hit something.',
      Boots: 'Move, dodge and stay on your feet.',
    },
  },
  {
    id: 'tools',
    title: 'Tools',
    body: 'Your tool brings something new into a room. You carry one at a time.',
    classes: {
      Drones: 'Helpers that fly over everything, so nothing blocks them.',
      Shields: 'Big blocks for the turn when a big hit comes.',
      Scanners: 'Find weak spots and draw the card you need.',
      Traps: 'Put one on a tile, then let the enemies walk into it.',
      Clocks: 'Change who acts first, or make an enemy wait.',
    },
  },
];

/** Every item in the game, by section and class. */
export const codex: CodexSection[] = sections.map(({ classes, ...section }) => ({
  ...section,
  classes: Object.entries(classes).map(([title, body]) => ({
    title,
    body,
    items: game.items
      .filter(({ itemClass }) => itemClass === title)
      .map(({ name, text, evolved, art }) => ({ name, text, evolved, art })),
  })),
}));
