import type { IllustrationName } from '@/components/features/illustrations';
import type { StaticImageData } from 'next/image';
import type { TextArt } from '@/components/GameArt';
import type { Shot } from '@/components/Shots';
import bountiesShot from '@/images/bounties.webp';
import coolantShot from '@/images/fight-coolant.webp';
import darkShot from '@/images/fight-dark.webp';
import gardenShot from '@/images/fight-garden.webp';
import gearShot from '@/images/gear.webp';
import logShot from '@/images/log.webp';
import missionsShot from '@/images/missions.webp';
import readyShot from '@/images/ready.webp';
import starterShot from '@/images/fight-starter.webp';
import timerShot from '@/images/timer.webp';
import computerShot from '@/images/computer.webp';
import { codex, type CodexSection } from './codex';
import { game, gameCircuit, gameItem } from './game';

interface SectionBase {
  /** Anchor id. Keep it unique within a feature. */
  id: string;
  heading: string;
  /** Short introduction, centred under the heading. */
  lead?: string;
  /** Research behind the section, linked under it. Add one for any claim about studying. */
  source?: { label: string; href: string };
}

/** Illustration on one side, paragraphs on the other. */
export interface SplitSection extends SectionBase {
  layout: 'split';
  illustration: IllustrationName;
  /** One string per paragraph. */
  body: string[];
  /** Numbered steps, shown under the paragraphs. */
  steps?: { title: string; body: string }[];
  /** Side the illustration sits on for wide screens. Defaults to "left". */
  illustrationSide?: 'left' | 'right';
}

/** Illustration centred above two to four short text columns. */
export interface ColumnsSection extends SectionBase {
  layout: 'columns';
  illustration: IllustrationName;
  columns: { title: string; body: string[] }[];
}

/** Framed cards side by side, each with its own illustration. */
export interface CardsSection extends SectionBase {
  layout: 'cards';
  cards: { title: string; tag?: string; body: string; illustration: IllustrationName }[];
}

export interface SessionClass {
  name: string;
  /** Shortest session in this class, in minutes. It ends where the next one starts. */
  from: number;
  body: string;
}

/** A slider that shows which class a session length falls into. */
export interface SessionClassesSection extends SectionBase {
  layout: 'sessionClasses';
  /** Shortest first. */
  classes: SessionClass[];
}

/** Items or creatures from the game, each with a few words and possibly a link. */
export interface GearSection extends SectionBase {
  layout: 'gear';
  gear: {
    title: string;
    body: string;
    item: { name: string; art: TextArt };
    more?: { label: string; href: string };
  }[];
}

/** The item codex, with a tab for each of its sections. */
export interface ItemCodexSection extends SectionBase {
  layout: 'codex';
  sections: CodexSection[];
}

/** One wide picture. */
export interface PictureSection extends SectionBase {
  layout: 'picture';
  image: StaticImageData;
  /** What it shows, for people who can't see it. */
  alt: string;
}

/** Pictures of the game itself. */
export interface ShotsSection extends SectionBase {
  layout: 'shots';
  shots: Shot[];
}

export type FeatureSection =
  | SplitSection
  | ColumnsSection
  | CardsSection
  | SessionClassesSection
  | GearSection
  | ItemCodexSection
  | ShotsSection
  | PictureSection;

export interface Feature {
  /** URL segment: /features/<slug>/ */
  slug: string;
  /** Short name, shown in the title bar and the tab bar. */
  title: string;
  /** One or two sentences, shown under the title and used as the meta description. */
  intro: string;
  sections: FeatureSection[];
}

const gamification = {
  label: 'Sailer & Homner (2020), The Gamification of Learning: a Meta-analysis',
  href: 'https://link.springer.com/article/10.1007/s10648-019-09498-w',
};
const techniques = {
  label: 'Donoghue & Hattie (2021), A Meta-Analysis of Ten Learning Techniques',
  href: 'https://www.frontiersin.org/articles/10.3389/feduc.2021.581216/full',
};
const breaks = {
  label: 'Smits, Wenzel & de Bruin (2025), break-taking techniques among students',
  href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12292963/',
};

/** Change a class's `from` to move the line between it and the one before. */
const sessionClasses: SessionClass[] = [
  { name: 'Spark', from: 0, body: 'From 5 minutes. Enough to review your notes and open a small room.' },
  { name: 'Charge', from: 25, body: 'The standard session. Opens a regular room.' },
  { name: 'Surge', from: 50, body: 'A deep stretch of work. Opens a big room with fog, more enemies and more cogs.' },
  { name: 'Overload', from: 90, body: 'For big projects, up to 5 hours. Opens a huge room with the most enemies and the best loot.' },
];

/**
 * Every entry becomes a page at /features/<slug>/ and a tab in the bar at the
 * bottom of each feature page, in this order.
 *
 * Describe the game as it is today. Anything that isn't in it yet, such as
 * playing with friends, has to say so.
 */
export const features: Feature[] = [
  {
    slug: 'the-circuit',
    title: 'The Circuit',
    intro: 'Four Circuits of locked rooms that only studying can open. Each room is a break, with a fight and an upgrade inside.',
    sections: [
      {
        id: 'locked-rooms',
        layout: 'split',
        heading: 'Every door runs on focus',
        illustration: 'circuit',
        body: [
          'Zincintic is a dungeon wired like a circuit board. Every room starts locked and without power.',
          'Finish a study session and the next room gets its charge. There is no other way in, so the study always comes before the game.',
        ],
      },
      {
        id: 'the-break',
        layout: 'shots',
        heading: 'From timer to fight',
        lead: 'A fight is short enough for a break. Then the next door is locked, which is your cue to go back to work.',
        shots: [
          {
            image: timerShot,
            alt: 'The timer at 25 minutes, with buttons to pause and to stop early',
            title: 'Study',
            text: 'Pick your time and put your phone face down. It lets you know when the door is charged.',
          },
          {
            image: readyShot,
            alt: 'The words Are you ready to fight? in front of an open door, with a Yeah!! button',
            title: 'Get ready',
            text: 'The door opens and you walk up to it. You go in when you say so.',
          },
          {
            image: starterShot,
            alt: 'A fight on a grid of tiles, with two enemies, your health and your cards',
            title: 'Fight',
            text: 'Beat every enemy in the room with the cards from your own gear.',
          },
          {
            image: gearShot,
            alt: 'The Gear page, with your cogs, special parts and the six items you wear',
            title: 'Upgrade',
            text: 'Spend cogs and special parts to make your gear stronger, then lock in the next session.',
          },
        ],
      },
      {
        id: 'gear',
        layout: 'gear',
        heading: 'Leave stronger than you came in',
        lead: 'Every fight drops loot. Equip it, upgrade it and take it through the next door.',
        gear: [
          {
            title: 'Weapons',
            body: `${game.counts.weapons} of them in 9 classes. Each one brings its own cards.`,
            item: { name: 'Arc Blade', art: gameItem('Arc Blade') },
            more: { label: 'See all weapons', href: '/features/loot/#weapons' },
          },
          {
            title: 'Armor',
            body: 'Helmets, chestplates, gauntlets and boots, for health and block.',
            item: { name: 'Plated Vest', art: gameItem('Plated Vest') },
            more: { label: 'See all armor', href: '/features/loot/#armor' },
          },
          {
            title: 'Tools',
            body: 'Something new to try, such as a drone, a trap or a clock.',
            item: { name: 'Scout Drone', art: gameItem('Scout Drone') },
            more: { label: 'See all tools', href: '/features/loot/#tools' },
          },
        ],
      },
    ],
  },
  {
    slug: 'fights',
    title: 'Fights',
    intro: `Turn-based card fights on a grid, against ${game.counts.enemies} enemies and ${game.counts.bosses} bosses. Take your time: nothing moves until you end your turn.`,
    sections: [
      {
        id: 'your-turn',
        layout: 'split',
        heading: 'Your turn',
        illustration: 'duel',
        body: ['Everything the enemies are about to do is written above them, and the tiles they will hit light up red.'],
        steps: [
          { title: 'Move', body: 'One free step each turn, or two with a melee weapon. More steps cost charge.' },
          { title: 'Play cards', body: 'You get 3 charge a turn. Your gear decides which cards are in your deck.' },
          { title: 'Mind the distance', body: 'Melee weapons hit enemies near you. Ranged ones need a clear line, so a server crate can save them, or you.' },
          { title: 'End your turn', body: 'Enemies act one after another. Step off the red tiles first.' },
        ],
      },
      {
        id: 'circuits',
        layout: 'shots',
        heading: 'Four Circuits, four ways to fight',
        shots: [
          {
            image: starterShot,
            alt: 'A fight in the Starter Circuit against a Frame Skipper and a Voltage Spike',
            title: 'Starter Circuit',
            text: 'Six rooms of loose wires. Learn to use crates, batteries and cards.',
          },
          {
            image: coolantShot,
            alt: 'A fight on the ice of the Coolant Circuit against a Heat Sink',
            title: 'Coolant Circuit',
            text: 'Floors are slick. You slide until something stops you, or until an enemy is in reach.',
          },
          {
            image: gardenShot,
            alt: 'A fight in the Garden Circuit against a Rust Mite and a Seed Launcher',
            title: 'Garden Circuit',
            text: 'Three paths, and you choose. Enemies poison you, plant spore pods and heal.',
          },
          {
            image: darkShot,
            alt: 'A fight in the Dark Circuit against a Dead Pixel and a Ghost Process',
            title: 'Dark Circuit',
            text: 'Rooms stay hidden until you clear the one next to them. Dead ends hold extra loot.',
          },
        ],
      },
      {
        id: 'depth',
        layout: 'columns',
        heading: 'Simple to start, plenty to find',
        illustration: 'layers',
        columns: [
          {
            title: 'Effects that mix',
            body: [`Burn, poison, chill, shock and rust all work on enemies and on you. Two at once can react, in ${game.counts.synthesis} different ways.`],
          },
          {
            title: 'Props that fight along',
            body: ['Batteries blow up, Tesla coils zap whoever stands close and gates send you across the room.'],
          },
          {
            title: 'Enemies with a role',
            body: ['Melee enemies chase you, ranged ones back away and support ones patch up the rest. Bosses change their moves at half health.'],
          },
        ],
      },
    ],
  },
  {
    slug: 'run-modes',
    title: 'Run Modes',
    intro: 'Some work needs one long stretch and some goes better in short bursts. Set any time from 5 minutes to 5 hours.',
    sections: [
      {
        id: 'any-time',
        layout: 'sessionClasses',
        heading: 'Pick any time. It sets your class.',
        lead: 'Pass a mark and the session moves up a class, which changes the kind of room it opens. Longer sessions also pay more cogs for each minute. Move the slider to try it.',
        classes: sessionClasses,
      },
      {
        id: 'modes',
        layout: 'columns',
        heading: 'Two ways to charge a door',
        illustration: 'modes',
        columns: [
          { title: 'Deep run', body: ['One timer, one long session, one room. Good for an essay or a problem set.'] },
          { title: 'Pulse run', body: ['Shorter sessions in a row, Pomodoro style. Each pulse opens a room for your break.'] },
          { title: 'Party run (planned)', body: ['Studying together with friends isn’t in the game yet. It comes with the Party Circuit.'] },
        ],
      },
      {
        id: 'party',
        layout: 'columns',
        heading: 'Planned: a Circuit for friends',
        lead: 'Playing with friends will happen on a Circuit of its own. It will never connect to the solo ones, so studying alone doesn’t mean missing part of your game.',
        illustration: 'twoCircuits',
        columns: [
          { title: 'Solo Circuits', body: ['The complete game for one explorer, and out now. Every room, boss and upgrade can be reached alone.'] },
          { title: 'Party Circuit', body: ['A different map with its own rooms and bosses. Friends will pool their study sessions to power it up.'] },
          { title: 'No pressure to switch', body: ['Progress on one will never unlock or block the other. Play either, or both.'] },
        ],
      },
    ],
  },
  {
    slug: 'mission-board',
    title: 'Mission Board',
    intro: 'The place to plan before a run and look back after it: a navigator, bounties and a log of your study time.',
    sections: [
      {
        id: 'navigator',
        layout: 'split',
        heading: 'A navigator for your to-do list',
        illustration: 'route',
        body: [
          'Give the navigator your assignments, when they are due and how long they will take. It puts what needs the most time per day at the top, and you can move tasks up or down.',
          'It can also read the calendar link of your school, such as the one from Brightspace. That link stays on your phone.',
          'Haven’t touched a subject for a while? It reminds you to come back to it.',
        ],
      },
      {
        id: 'bounties',
        layout: 'split',
        heading: 'Study goals that pay in cogs',
        illustration: 'bounties',
        illustrationSide: 'right',
        body: [
          `Daily bounties are small, such as studying one subject for 30 minutes. Weekly ones ask for more, such as studying on four different days. There are ${game.counts.dailyBounties} daily and ${game.counts.weeklyBounties} weekly kinds that take turns.`,
          'Each bounty has 4 tiers, and every tier pays more cogs for your next upgrade.',
        ],
      },
      {
        id: 'run-log',
        layout: 'shots',
        heading: 'What it looks like',
        shots: [
          {
            image: missionsShot,
            alt: 'The navigator with a cell quiz due tomorrow and an essay draft due on Wednesday',
            title: 'Navigator',
            text: 'What to study first, and how much is left.',
          },
          {
            image: bountiesShot,
            alt: 'Daily and weekly bounties, two of them ready to collect',
            title: 'Bounties',
            text: 'Goals for today and for this week.',
          },
          {
            image: logShot,
            alt: 'The run log, with study time for each day of the week and for each subject',
            title: 'Run log',
            text: 'How long you studied each day, on which subject, and what you beat behind each door.',
          },
        ],
      },
    ],
  },
  {
    slug: 'loot',
    title: 'Loot & Creatures',
    intro: `Every room you open can hold something to keep: ${game.counts.items} items, from swords to rail rifles, and ${game.counts.creatures} creatures that have made the Circuits their home.`,
    sections: [
      {
        id: 'codex',
        layout: 'codex',
        heading: 'A codex page for every item',
        lead: `All ${game.counts.items} items, drawn the way they look in the game. The ${game.counts.evolved} with a yellow name are evolved: you make them by merging two others.`,
        sections: codex,
      },
      {
        id: 'creatures',
        layout: 'gear',
        heading: 'Fill the creature codex',
        lead: 'Not everything in the dungeon wants a fight. Scan a creature after a fight to add it to your codex. Each Circuit has its own.',
        gear: ['Fuse Mouse', 'Vent Penguin', 'Moss Cat', 'Echo Bat'].map((name) => {
          const { note, art, circuit } = game.creatures.find((creature) => creature.name === name)!;
          return { title: name, body: note, item: { name: gameCircuit(circuit).name, art } };
        }),
      },
      {
        id: 'loadout',
        layout: 'split',
        heading: 'Build your loadout',
        illustration: 'upgrade',
        illustrationSide: 'right',
        body: [
          'You wear six items at a time: a weapon, four pieces of armor and a tool. Fights drop more of them, and cogs and special parts to upgrade the ones you like.',
          'Each upgrade is a choice: make the item stronger, or add a new card or effect to it.',
          'All of it traces back to time you spent studying. The gear is a record of the work.',
        ],
      },
    ],
  },
  {
    slug: 'focus-sessions',
    title: 'Focus Sessions',
    intro: 'Pick one thing to study, start the timer and put the phone down. Zincintic is a study game built around that habit.',
    sections: [
      {
        id: 'one-task',
        layout: 'split',
        heading: 'One task, one run',
        illustration: 'focusTimer',
        body: ['Homework can be easier to start when it has a clear beginning and end. A session gives you both.'],
        steps: [
          { title: 'Pick one task', body: 'One chapter, one problem set, one page of notes.' },
          { title: 'Set your time', body: 'From 5 minutes to 5 hours. You can pause if something comes up.' },
          { title: 'Put the phone face down', body: 'Your focus charges the next door while the timer runs.' },
          { title: 'Open the room', body: 'Your break starts, with a fight in it.' },
        ],
      },
      {
        id: 'blocking',
        layout: 'columns',
        heading: 'Help with staying off your phone',
        lead: 'Both of these are optional.',
        illustration: 'orbit',
        columns: [
          {
            title: 'App blocking on Android',
            body: ['Choose which apps to block, or block everything you don’t need with one tap. Opening one during a session shows the timer instead. A phone call is never covered.'],
          },
          {
            title: 'Free again on time',
            body: ['The block ends when the timer does. Nothing about which apps you use leaves your phone.'],
          },
          {
            title: 'Not on iPhone yet',
            body: ['There is no iPhone version of the game yet. Apple also has to approve every app that blocks others.'],
          },
        ],
      },
      {
        id: 'computer',
        layout: 'picture',
        heading: 'The timer on your computer',
        lead: 'Studying on a Windows computer? Zincintic Timer is a small box in the corner of your screen. Type the code it shows into the settings of the game, and it follows the timer on your phone. Move it, make it small, or give it the colors of another Circuit.',
        image: computerShot,
        alt: 'The timer box in green for the Starter Circuit, in blue for the Coolant Circuit and in its small size',
      },
      {
        id: 'breaks',
        layout: 'cards',
        heading: 'Find the breaks that suit you',
        lead: 'There is no perfect timer. In a 2025 study of 94 university students, these three ways of taking breaks led to similar productivity. In Zincintic, you choose between them.',
        cards: [
          {
            title: 'Fixed breaks',
            illustration: 'fixedBreaks',
            body: 'Pomodoro style. You set the length once, up to an hour, and the timer tells you when to stop.',
          },
          {
            title: 'Flexible breaks',
            illustration: 'flexibleBreaks',
            body: 'The longer you worked, the longer your break: 1 minute for every 5 you studied.',
          },
          {
            title: 'Your own breaks',
            illustration: 'ownBreaks',
            body: 'No timer at all. Go back when you are ready.',
          },
        ],
        source: breaks,
      },
      {
        id: 'where-it-fits',
        layout: 'cards',
        heading: 'Where a session fits in your week',
        cards: [
          {
            title: 'Between classes',
            tag: '15 minutes, a Spark',
            illustration: 'betweenClasses',
            body: 'Go over your notes while they are fresh.',
          },
          {
            title: 'After school or work',
            tag: '50 minutes, a Surge',
            illustration: 'afterSchool',
            body: 'Finish one assignment before you open anything else.',
          },
          {
            title: 'Before exams',
            tag: '4 × 25 minutes, four Charges',
            illustration: 'beforeExams',
            body: 'Split a big subject into sessions, one topic at a time.',
          },
        ],
      },
    ],
  },
  {
    slug: 'spaced-study',
    title: 'Spaced Study',
    intro: 'Several short sessions over a few weeks beat one long night before the test.',
    sections: [
      {
        id: 'spread-it-out',
        layout: 'split',
        heading: 'Spread it out, remember more',
        illustration: 'calendar',
        body: [
          'Coming back to a topic on different days is called distributed practice. A 2021 review of ten learning techniques found it had one of the strongest effects on learning.',
          'The Zincintic dungeon changes each day. One day rooms hold more cogs, another day every room has a creature. The navigator also tells you which subject you haven’t studied for a while.',
        ],
        source: techniques,
      },
      {
        id: 'test-yourself',
        layout: 'columns',
        heading: 'Make each session count',
        illustration: 'layers',
        columns: [
          { title: 'Recall first', body: ['Close the book and write down what you remember.'] },
          { title: 'Check the gaps', body: ['Look up only what you missed.'] },
          { title: 'Come back later', body: ['Test yourself again in a few days. Practice tests also did well in the same review.'] },
        ],
        source: techniques,
      },
    ],
  },
  {
    slug: 'motivation',
    title: 'Motivation',
    intro: 'Studying pays off slowly. A study game can give you something to show for it today.',
    sections: [
      {
        id: 'visible-progress',
        layout: 'split',
        heading: 'See your effort add up',
        illustration: 'dungeon',
        body: [
          'A grade can be weeks away. A game can show progress the same day.',
          'In Zincintic, finished sessions unlock rooms, gear and creatures to collect.',
        ],
      },
      {
        id: 'does-it-work',
        layout: 'split',
        heading: 'Do study games work?',
        illustration: 'orbit',
        illustrationSide: 'right',
        body: [
          'They can help. A 2020 review of gamified learning found small positive effects on learning, motivation and behavior. The learning result was the most reliable.',
          'A game will not study for you. It can help you sit down, begin and come back.',
        ],
        source: gamification,
      },
    ],
  },
];
