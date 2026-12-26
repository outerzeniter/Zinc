import type { IllustrationName } from '@/components/features/illustrations';
import type { WeaponName } from '@/components/features/weapons';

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

export interface WeaponClass {
  title: string;
  body: string;
  weapons: { name: string; art: WeaponName }[];
}

/** Codex pages, one for each kind of weapon. */
export interface WeaponsSection extends SectionBase {
  layout: 'weapons';
  classes: WeaponClass[];
}

export type FeatureSection =
  | SplitSection
  | ColumnsSection
  | CardsSection
  | SessionClassesSection
  | WeaponsSection;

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
  { name: 'Spark', from: 0, body: 'A quick burst. Enough to review notes and open a small room.' },
  { name: 'Charge', from: 25, body: 'The standard session. Opens a regular room on the Circuit.' },
  { name: 'Surge', from: 50, body: 'A deep stretch of work. Opens a tougher room with better loot.' },
  { name: 'Overload', from: 90, body: 'The longest class, for big projects. Opens an elite room.' },
];

/**
 * Every entry becomes a page at /features/<slug>/ and a tab in the bar at the
 * bottom of each feature page, in this order.
 *
 * The game has not been made yet, so describe what it will do as planned, never
 * as already available.
 */
export const features: Feature[] = [
  {
    slug: 'the-circuit',
    title: 'The Circuit',
    intro: 'A loop of locked rooms that only studying can open. Each room you open is a break of about 10 minutes, with a fight and an upgrade inside.',
    sections: [
      {
        id: 'locked-rooms',
        layout: 'split',
        heading: 'Every door runs on focus',
        illustration: 'circuit',
        body: [
          'The plan for Zincintic is a dungeon wired like a circuit board. Every room starts locked and without power.',
          'Finish a study session and the next room gets its charge. There will be no other way in, so the study always comes before the game.',
        ],
      },
      {
        id: 'the-break',
        layout: 'split',
        heading: 'A fight that fits in a break',
        illustration: 'duel',
        illustrationSide: 'right',
        body: [
          'Behind each door is one short fight against a machine that guards the Circuit.',
          'A room is meant to take about 10 minutes from door to upgrade. Then the next door is locked, which is your cue to go back to work.',
        ],
      },
      {
        id: 'upgrade',
        layout: 'columns',
        heading: 'Leave stronger than you came in',
        illustration: 'upgrade',
        columns: [
          { title: 'Weapon', body: ['Hit harder, so the next room is easier to clear.'] },
          { title: 'Armor', body: ['Take more hits before you have to retreat.'] },
          { title: 'Tools', body: ['Bring something new to try, such as a drone or a shield.'] },
        ],
      },
    ],
  },
  {
    slug: 'run-modes',
    title: 'Run Modes',
    intro: 'Some work needs one long stretch and some goes better in short bursts. Set any time you like, and play alone or with friends.',
    sections: [
      {
        id: 'any-time',
        layout: 'sessionClasses',
        heading: 'Pick any time. It sets your class.',
        lead: 'You will be able to study for as long as you choose. Pass a mark and the session moves up a class, which changes the kind of room it opens. Move the slider to try it.',
        classes: sessionClasses,
      },
      {
        id: 'modes',
        layout: 'columns',
        heading: 'Three ways to charge a door',
        illustration: 'modes',
        columns: [
          { title: 'Deep run', body: ['One timer, one long session, one room. Good for an essay or a problem set.'] },
          { title: 'Pulse run', body: ['Shorter sessions in a row, Pomodoro style. Each pulse opens a room for your break.'] },
          { title: 'Party run', body: ['Start a timer with friends on the Party Circuit. Everyone’s focus counts.'] },
        ],
      },
      {
        id: 'party',
        layout: 'columns',
        heading: 'Solo and party are separate Circuits',
        lead: 'Playing with friends will happen on a Circuit of its own. It never connects to the solo one, so studying alone doesn’t mean missing part of your game.',
        illustration: 'twoCircuits',
        columns: [
          { title: 'Solo Circuit', body: ['The complete game for one explorer. Every room, boss and upgrade on it can be reached alone.'] },
          { title: 'Party Circuit', body: ['A different map with its own rooms and bosses. Friends pool their study sessions to power it up.'] },
          { title: 'No pressure to switch', body: ['Progress on one never unlocks or blocks the other. Play either, or both.'] },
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
          'The navigator is a planned AI companion. Give it your assignments and due dates, and it will suggest what to tackle first.',
          'Each task becomes a room on your route. You can change the order whenever you like.',
        ],
      },
      {
        id: 'bounties',
        layout: 'split',
        heading: 'Study goals that pay in loot',
        illustration: 'bounties',
        illustrationSide: 'right',
        body: [
          'Daily bounties will be small, such as finishing two sessions today. Weekly ones will ask for more, such as studying on four different days.',
          'Complete one and collect parts for your next upgrade.',
        ],
      },
      {
        id: 'run-log',
        layout: 'columns',
        heading: 'A log of every run',
        illustration: 'log',
        columns: [
          { title: 'Time', body: ['See how long you studied each day and each week.'] },
          { title: 'Subjects', body: ['Tag your runs and find the class you have been avoiding.'] },
          { title: 'Rooms', body: ['Look back at the doors you opened and what you beat behind them.'] },
        ],
      },
    ],
  },
  {
    slug: 'loot',
    title: 'Loot & Creatures',
    intro: 'Every room you open can hold something to keep, from swords and bows to creatures that have made the Circuit their home.',
    sections: [
      {
        id: 'weapons',
        layout: 'weapons',
        heading: 'A codex page for every weapon',
        lead: 'Each weapon you find will be added to your codex under its class. These are the first ideas for what to collect.',
        classes: [
          {
            title: 'Swords',
            body: 'Balanced and quick. A good first pick.',
            weapons: [
              { name: 'Arc Blade', art: 'arcBlade' },
              { name: 'Fuse Saber', art: 'fuseSaber' },
              { name: 'Splitwire', art: 'splitwire' },
            ],
          },
          {
            title: 'Spears',
            body: 'Long reach, so you can strike and stay safe.',
            weapons: [
              { name: 'Live Wire', art: 'liveWire' },
              { name: 'Long Probe', art: 'longProbe' },
              { name: 'Trident Node', art: 'tridentNode' },
            ],
          },
          {
            title: 'Bows',
            body: 'Slow to draw, strong from across the room.',
            weapons: [
              { name: 'Volt Bow', art: 'voltBow' },
              { name: 'Coil Crossbow', art: 'coilCrossbow' },
              { name: 'Relay Bow', art: 'relayBow' },
            ],
          },
          {
            title: 'Hammers',
            body: 'Heavy swings that break through armor.',
            weapons: [
              { name: 'Ground Hammer', art: 'groundHammer' },
              { name: 'Piston Maul', art: 'pistonMaul' },
              { name: 'Breaker', art: 'breaker' },
            ],
          },
          {
            title: 'Daggers',
            body: 'Short and very fast, for getting in close.',
            weapons: [
              { name: 'Short Pin', art: 'shortPin' },
              { name: 'Twin Shards', art: 'twinShards' },
              { name: 'Solder Knife', art: 'solderKnife' },
            ],
          },
          {
            title: 'Blasters',
            body: 'Steady shots that need time to recharge.',
            weapons: [
              { name: 'Spark Pistol', art: 'sparkPistol' },
              { name: 'Rail Rifle', art: 'railRifle' },
              { name: 'Capacitor Cannon', art: 'capacitorCannon' },
            ],
          },
        ],
      },
      {
        id: 'codex',
        layout: 'split',
        heading: 'Fill the creature codex',
        illustration: 'creatures',
        body: [
          'Not everything in the dungeon wants a fight. Some creatures can be found, scanned and added to your codex.',
          'Each sector will have its own, so there is a reason to explore more of the Circuit.',
        ],
      },
      {
        id: 'loadout',
        layout: 'split',
        heading: 'Build your loadout',
        illustration: 'upgrade',
        illustrationSide: 'right',
        body: [
          'Fights will drop gear and parts. Equip what suits you and use the rest for upgrades.',
          'All of it traces back to time you spent studying. The gear is a record of the work.',
        ],
      },
    ],
  },
  {
    slug: 'focus-sessions',
    title: 'Focus Sessions',
    intro: 'Pick one thing to study, start a timer and put the phone down. Zincintic is a planned study game built around that habit.',
    sections: [
      {
        id: 'one-task',
        layout: 'split',
        heading: 'One task, one run',
        illustration: 'focusTimer',
        body: ['Homework can be easier to start when it has a clear beginning and end. A session gives you both.'],
        steps: [
          { title: 'Pick one task', body: 'One chapter, one problem set, one page of notes.' },
          { title: 'Set your time', body: 'Any length works.' },
          { title: 'Put the phone face down', body: 'Your focus charges the next door while the timer runs.' },
          { title: 'Open the room', body: 'Your break starts, planned to last about 10 minutes.' },
        ],
      },
      {
        id: 'breaks',
        layout: 'cards',
        heading: 'Find the breaks that suit you',
        lead: 'There is no perfect timer. In a 2025 study of 94 university students, these three ways of taking breaks led to similar productivity. In Zincintic, you will set the length of each run and each rest stop yourself.',
        cards: [
          {
            title: 'Fixed breaks',
            illustration: 'fixedBreaks',
            body: 'Pomodoro style. The timer decides when you stop, so you don’t have to.',
          },
          {
            title: 'Flexible breaks',
            illustration: 'flexibleBreaks',
            body: 'The length of your break depends on how long you worked before it.',
          },
          {
            title: 'Your own breaks',
            illustration: 'ownBreaks',
            body: 'No rule at all. Stop when you feel you need to.',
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
          'The Zincintic dungeon will change each day, giving you a reason to come back tomorrow.',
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
          'In Zincintic, finished sessions will unlock rooms, gear and creatures to collect.',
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
