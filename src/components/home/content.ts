import type { CircuitStep } from '@/components/circuit/CircuitMap';
import type { IllustrationName } from '@/components/features/illustrations';
import type { Shot } from '@/components/Shots';
import { game } from '@/content/game';
import { downloads, version } from '@/content/site';
import circuitShot from '@/images/circuit.webp';
import codexShot from '@/images/codex.webp';
import fightShot from '@/images/fight-garden.webp';
import missionsShot from '@/images/missions.webp';

/** All home page copy lives here. */
export const homeContent = {
  gameName: 'Zincintic',
  tagline: 'Turn study time into a dungeon run',
  pitch:
    'A sci-fi study game for high school and college students. Put your phone down, focus on your work, and go deeper with every session. Study charges the next door. Behind it waits a short fight, and loot to upgrade.',
  downloads: [
    // Without a link, the button is disabled. Give it one once the game is out.
    { label: 'Android: coming soon', href: '' },
    { label: 'Get the Windows timer', href: downloads.windows },
  ],
  note: `The timer (version ${version}) follows the timer in the game, so it needs the game on your phone. The game isn’t out yet.`,
  installing: {
    label: 'How to install the timer',
    steps: [
      'Open the downloaded file. It isn’t signed yet, so Windows may warn you. Choose More info, then Run anyway.',
      'Type the code it shows into Settings in the game.',
    ],
  },
};

type StepContent = {
  /** Short name in the row of steps. */
  label: string;
  /** How long the step takes. */
  time: string;
  title: string;
  text: string;
  /** Button that moves on to the next step. */
  action: string;
};

export const circuitContent = {
  headline: 'Study opens the door',
  intro:
    'The dungeon is a Circuit: a loop of locked rooms. Studying is the only way to open one. What waits inside is your break.',
  steps: {
    study: {
      label: 'Study',
      time: 'You set the timer',
      title: 'Charge the door',
      text: 'Pick one task, start the timer and put your phone down. Your focus sends power to the locked room.',
      action: 'Finish studying',
    },
    open: {
      label: 'Open',
      time: 'Break starts',
      title: 'The lock gives way',
      text: 'Session done, room open. No charge, no entry, so there is no skipping ahead to the fun part.',
      action: 'Enter the room',
    },
    fight: {
      label: 'Fight',
      time: 'A few minutes',
      title: 'Clear the room',
      text: 'Step across the grid, play the cards from your gear and beat every machine in the room. A fight is short enough for one break.',
      action: 'Win the fight',
    },
    upgrade: {
      label: 'Upgrade',
      time: 'Same break',
      title: 'Spend your loot',
      text: 'Improve your weapon, armor or tools with the cogs and parts you found. Then the next door is waiting, and it needs power.',
      action: 'Study for the next room',
    },
  } satisfies Record<CircuitStep, StepContent>,
  /** Replaces the last step once the boss room is cleared. */
  finish: {
    title: 'Circuit complete',
    text: 'The boss is down and every room has power. Spend your loot, then take your stronger explorer into the next Circuit.',
    action: 'Start a new Circuit',
  },
  note: 'This is a short preview. In the game, you do the studying yourself.',
  more: { label: 'More about the Circuit', href: '/features/the-circuit/' },
};

export const shotsContent = {
  headline: 'What it looks like',
  intro: 'Everything in the game is drawn with text characters: your explorer, the enemies and every item.',
  shots: [
    {
      image: circuitShot,
      alt: 'The map of the Garden Circuit with a locked room, and the study time below it',
      title: 'Pick a room',
      text: 'Choose your Circuit, your room and your time.',
    },
    {
      image: fightShot,
      alt: 'A fight on a grid of tiles against a Rust Mite and a Seed Launcher, with your cards below',
      title: 'Fight',
      text: 'Tap a tile to step, and a card to play it.',
    },
    {
      image: codexShot,
      alt: 'The codex, open at its nine swords',
      title: 'Collect',
      text: 'Every item, enemy and creature gets a page.',
    },
    {
      image: missionsShot,
      alt: 'The navigator, with a cell quiz at the top and an essay draft below it',
      title: 'Plan',
      text: 'Your homework, in the order that makes sense.',
    },
  ] satisfies Shot[],
};

type GameFeature = {
  title: string;
  text: string;
  illustration: IllustrationName;
  more: { label: string; href: string };
};

export const gameFeaturesContent = {
  headline: 'Made for your explorer',
  intro: 'Study tools you may know from other apps, rebuilt as parts of a role-playing game.',
  items: [
    {
      title: 'Run modes',
      text: 'Study for 5 minutes or 5 hours. Longer sessions move up a class and open tougher rooms.',
      illustration: 'modes',
      more: { label: 'Compare run modes', href: '/features/run-modes/' },
    },
    {
      title: 'Card fights on a grid',
      text: `Move, block and strike against ${game.counts.enemies} enemies and ${game.counts.bosses} bosses across four Circuits.`,
      illustration: 'duel',
      more: { label: 'See how fights work', href: '/features/fights/' },
    },
    {
      title: 'Navigator',
      text: 'Tell it what is due, or link your school calendar. It suggests what to study first.',
      illustration: 'route',
      more: { label: 'Meet the navigator', href: '/features/mission-board/#navigator' },
    },
    {
      title: 'Fewer distractions',
      text: 'Block other apps on Android while you study, and see the timer in the corner of your Windows screen.',
      illustration: 'focusTimer',
      more: { label: 'More about focus', href: '/features/focus-sessions/#blocking' },
    },
    {
      title: 'Bounties',
      text: 'Daily and weekly study goals that pay out in cogs, and a log of every run.',
      illustration: 'bounties',
      more: { label: 'Read the bounties', href: '/features/mission-board/#bounties' },
    },
    {
      title: 'Loot and creatures',
      text: `Collect ${game.counts.items} weapons, pieces of armor and tools, and scan the ${game.counts.creatures} creatures that live there.`,
      illustration: 'creatures',
      more: { label: 'Browse the loot', href: '/features/loot/' },
    },
  ] satisfies GameFeature[],
  roadmap: { label: 'See the roadmap', href: '/roadmap/' },
};

export type Benefit = {
  title: string;
  text: string;
  sources: { label: string; href: string }[];
  /** The feature page that says more. */
  more: { label: string; href: string };
};

/** Each claim is worded to match its source. Check the source before editing. */
export const benefitsContent = {
  headline: 'Why study with a game?',
  intro:
    'A game will not learn the material for you. It can make it easier to sit down, stay with it and come back tomorrow. Here is what the research says.',
  benefits: [
    {
      title: 'Game elements can help you learn',
      text: 'A review that combined many studies found that adding game elements to learning had small positive effects on results and motivation. The effect on motivation was less certain.',
      sources: [
        {
          label: 'Sailer and Homner, 2020',
          href: 'https://link.springer.com/article/10.1007/s10648-019-09498-w',
        },
      ],
      more: { label: 'More about Motivation', href: '/features/motivation/' },
    },
    {
      title: 'Planned breaks can keep you fresher',
      text: 'In a study of 87 university students, those who took breaks on a timer felt less tired and more focused, and got through similar work in less time. A 2025 study did not find the same advantage, so try it and see what suits you.',
      sources: [
        {
          label: 'Biwer and others, 2023',
          href: 'https://cris.maastrichtuniversity.nl/en/publications/understanding-effort-regulation-comparing-pomodoro-breaks-and-sel',
        },
        {
          label: 'Smits and others, 2025',
          href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12292963/',
        },
      ],
      more: { label: 'More about Focus Sessions', href: '/features/focus-sessions/' },
    },
    {
      title: 'Regular sessions beat cramming',
      text: 'Spreading study over several days helps you remember more than one long session. A review of 317 experiments looked at how the spacing affects memory. A game gives you a reason to return.',
      sources: [
        {
          label: 'Cepeda and others, 2006',
          href: 'https://pubmed.ncbi.nlm.nih.gov/16719566/',
        },
      ],
      more: { label: 'More about Spaced Study', href: '/features/spaced-study/' },
    },
  ] satisfies Benefit[],
};
