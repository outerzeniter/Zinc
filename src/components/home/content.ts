import type { CircuitStep } from '@/components/circuit/CircuitMap';
import type { IllustrationName } from '@/components/features/illustrations';

/**
 * All home page copy lives here.
 *
 * The game is not made yet, so nothing here should suggest that it is out.
 */
export const homeContent = {
  gameName: 'Zincintic',
  tagline: 'Turn study time into a dungeon run',
  pitch:
    'A sci-fi dungeon study game in the making, for high school and college students. The idea: put your phone down, focus on your work, and go deeper with every session. Study opens the next room. Then you get about 10 minutes to fight and upgrade.',
  download: {
    label: 'Download coming soon',
    // PLACEHOLDER: set this to the download link once the game is out, and
    // change the label. The button stays disabled while it is empty.
    href: '',
  },
  secondaryAction: { label: 'Walk the Circuit', href: '#circuit' },
};

type StepContent = {
  /** Short name in the row of steps. */
  label: string;
  /** How long the step takes in the planned game. */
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
      time: 'About 10 minutes',
      title: 'Clear the room',
      text: 'Take on the machine guarding this part of the Circuit. A fight is short enough to finish in one break.',
      action: 'Win the fight',
    },
    upgrade: {
      label: 'Upgrade',
      time: 'Same break',
      title: 'Spend your loot',
      text: 'Improve your weapon, armor or tools with what you found. Then the next door is waiting, and it needs power.',
      action: 'Study for the next room',
    },
  } satisfies Record<CircuitStep, StepContent>,
  /** Replaces the last step once the boss room is cleared. */
  finish: {
    title: 'Circuit complete',
    text: 'The boss is down and every room has power. Spend your loot, then take your stronger explorer into a new Circuit.',
    action: 'Start a new Circuit',
  },
  note: 'This is a preview of the plan, not the game itself.',
  more: { label: 'More about the Circuit', href: '/features/the-circuit/' },
};

type GameFeature = {
  title: string;
  text: string;
  illustration: IllustrationName;
  more: { label: string; href: string };
};

export const gameFeaturesContent = {
  headline: 'Planned for your explorer',
  intro: 'Study tools you may know from other apps, rebuilt as parts of a role-playing game.',
  items: [
    {
      title: 'Run modes',
      text: 'Study for any length of time. Longer sessions move up a class and open tougher rooms.',
      illustration: 'modes',
      more: { label: 'Compare run modes', href: '/features/run-modes/' },
    },
    {
      title: 'Party Circuit',
      text: 'Team up on a separate Party Circuit. It never touches your solo one, so you can skip it and miss nothing.',
      illustration: 'party',
      more: { label: 'See how it works', href: '/features/run-modes/#party' },
    },
    {
      title: 'AI navigator',
      text: 'Tell it what is due. It suggests what to study first and plots your route through the rooms.',
      illustration: 'route',
      more: { label: 'Meet the navigator', href: '/features/mission-board/#navigator' },
    },
    {
      title: 'Bounties',
      text: 'Daily and weekly study goals that pay out in loot.',
      illustration: 'bounties',
      more: { label: 'Read the bounties', href: '/features/mission-board/#bounties' },
    },
    {
      title: 'Run log',
      text: 'See when you studied, for how long and on which subject.',
      illustration: 'log',
      more: { label: 'Open the run log', href: '/features/mission-board/#run-log' },
    },
    {
      title: 'Loot and creatures',
      text: 'Collect weapons, armor and tools, and fill a codex with everything you find.',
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
