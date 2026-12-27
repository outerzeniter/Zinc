import type { TextArt } from '@/components/GameArt';
import data from './game.json';

/** What is in the game. scripts/import-game.mjs writes it, so change it there and not by hand. */
interface Game {
  counts: Record<
    'items' | 'weapons' | 'evolved' | 'enemies' | 'bosses' | 'creatures' | 'dailyBounties' | 'weeklyBounties' | 'synthesis',
    number
  >;
  circuits: {
    id: string;
    name: string;
    /** Room centres in a 240 by 160 box. The last one is the boss. */
    rooms: [number, number][];
    /** Pairs of rooms that are wired together, by index. */
    wires: [number, number][];
    bosses: Pictured[];
  }[];
  creatures: (Pictured & { note: string; circuit: string })[];
  items: (Pictured & { slot: string; itemClass: string; text: string; evolved: boolean })[];
}

interface Pictured {
  name: string;
  art: TextArt;
}

export const game = data as unknown as Game;

export function gameItem(name: string): TextArt {
  const item = game.items.find((other) => other.name === name);
  if (!item) throw new Error(`There is no item called ${name} in game.json`);
  return item.art;
}

export function gameCircuit(id: string) {
  const circuit = game.circuits.find((other) => other.id === id);
  if (!circuit) throw new Error(`There is no Circuit called ${id} in game.json`);
  return circuit;
}
