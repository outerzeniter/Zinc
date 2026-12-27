// Copies what is in the game into src/content/game.json, so the site shows the real items, bosses and maps.
// Run it after the game changes: node scripts/import-game.mjs <folder of the Zincintic repository>
// It needs Node.js 22.18 or newer, which can read the game's TypeScript.
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const game = process.argv[2];
if (!game) throw new Error('Usage: node scripts/import-game.mjs <folder of the Zincintic repository>');
const load = (file) => import(pathToFileURL(resolve(game, 'src', file)).href);

const { ITEMS } = await load('game/items/items.ts');
const { ITEM_ART, CLASS_ART } = await load('art/items/index.ts');
const { TINTS } = await load('art/art.ts');
const { CIRCUITS } = await load('game/world/circuits.ts');
const { BOSSES } = await load('game/fight/enemyList/bosses.ts');
const { ENEMIES } = await load('game/fight/enemies.ts');
const { ENEMY_ART } = await load('art/enemies/index.ts');
const { CREATURES } = await load('game/world/creatures.ts');
const { CREATURE_ART } = await load('art/creatures.ts');
const { DAILY, WEEKLY } = await load('game/study/bounties.ts');
const { REACTIONS } = await load('game/fight/synthesis.ts');

/** The first frame without empty edges, and the characters that have a color of their own. */
function pictureOf(art) {
  const { picture, tints = {} } = typeof art === 'string' ? { picture: art } : { picture: art.picture ?? art.frames[0], tints: art.tints };
  const lines = picture.replace(/^\n|\n\s*$/g, '').split('\n').map((line) => line.trimEnd());
  const margin = Math.min(...lines.filter(Boolean).map((line) => line.search(/\S/)));
  const colors = Object.fromEntries(Object.entries(tints ?? {}).map(([name, characters]) => [TINTS[name], characters]));
  return { picture: lines.map((line) => line.slice(margin)).join('\n'), ...(Object.keys(colors).length > 0 && { colors }) };
}

const items = Object.values(ITEMS).map(({ id, name, slot, itemClass, text, from }) => ({
  name, slot, itemClass, text, evolved: Boolean(from), art: pictureOf(ITEM_ART[id] ?? CLASS_ART[itemClass]),
}));

/** The maps are 400 wide and 320 high in the game, and get the 240 by 160 box of the roadmap here. */
const circuits = CIRCUITS.map(({ id, name, rooms, wires }) => ({
  id,
  name,
  rooms: rooms.map(({ x, y }) => [Math.round(x * 0.6), Math.round(y * 0.5)]),
  wires: wires.map(({ from, to }) => [from, to]),
  bosses: BOSSES[id].map((boss) => ({ name: boss.name, art: pictureOf(ENEMY_ART[boss.id]) })),
}));

const creatures = CREATURES.map(({ id, name, note, circuit }) => ({ name, note, circuit, art: pictureOf(CREATURE_ART[id]) }));

const counts = {
  items: items.length,
  weapons: items.filter(({ slot }) => slot === 'weapon').length,
  evolved: items.filter(({ evolved }) => evolved).length,
  enemies: Object.keys(ENEMIES).length,
  bosses: Object.values(BOSSES).flat().length,
  creatures: creatures.length,
  dailyBounties: DAILY.length,
  weeklyBounties: WEEKLY.length,
  synthesis: REACTIONS.length,
};

await writeFile(new URL('../src/content/game.json', import.meta.url), `${JSON.stringify({ counts, circuits, creatures, items }, null, 1)}\n`);
console.log(counts);
