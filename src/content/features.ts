import type { IllustrationName } from '@/components/features/illustrations';

interface SectionBase {
  /** Anchor id. Keep it unique within a feature. */
  id: string;
  heading: string;
  illustration: IllustrationName;
  /** Research behind the section, linked under it. Add one for any claim about studying. */
  source?: { label: string; href: string };
}

/** Illustration on one side, paragraphs on the other. */
export interface SplitSection extends SectionBase {
  layout: 'split';
  /** One string per paragraph. */
  body: string[];
  /** Side the illustration sits on for wide screens. Defaults to "left". */
  illustrationSide?: 'left' | 'right';
}

/** Illustration centred above two to four short text columns. */
export interface ColumnsSection extends SectionBase {
  layout: 'columns';
  columns: { title: string; body: string[] }[];
}

export type FeatureSection = SplitSection | ColumnsSection;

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

/**
 * Every entry becomes a page at /features/<slug>/ and a tab in the bar at the
 * bottom of each feature page, in this order.
 *
 * The game has not been made yet. Sentences marked [Idea] suggest how it could
 * work: confirm or replace them, and never describe it as already available.
 */
export const features: Feature[] = [
  {
    slug: 'focus-sessions',
    title: 'Focus Sessions',
    intro: 'Pick one thing to study, start a timer and put the phone down. Zincintic is a planned study game built around that habit.',
    sections: [
      {
        id: 'one-task',
        layout: 'split',
        heading: 'One task, one run',
        illustration: 'orbit',
        body: [
          'Homework can be easier to start when it has a clear beginning and end. A session gives you both: one task and one timer.',
          '[Idea] While the timer runs, your explorer could move deeper into the dungeon, one room per session.',
        ],
      },
      {
        id: 'breaks',
        layout: 'split',
        heading: 'Find the breaks that suit you',
        illustration: 'dungeon',
        illustrationSide: 'right',
        body: [
          'There is no perfect timer. In a 2025 study of 94 university students, fixed Pomodoro breaks, flexible breaks and self-chosen breaks led to similar productivity.',
          '[Idea] You could set the length of each run and each rest stop yourself.',
        ],
        source: breaks,
      },
      {
        id: 'where-it-fits',
        layout: 'columns',
        heading: 'Where a session fits in your week',
        illustration: 'layers',
        columns: [
          { title: 'Between classes', body: ['Use a short session to go over notes while they are fresh.'] },
          { title: 'After school or work', body: ['Finish one assignment before you open anything else.'] },
          { title: 'Before exams', body: ['Split a big subject into sessions, one topic at a time.'] },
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
          '[Idea] The dungeon could change each day, giving you a reason to come back tomorrow.',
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
          '[Idea] Finished sessions could unlock rooms, gear and creatures to collect.',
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
