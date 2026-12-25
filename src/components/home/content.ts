/**
 * All home page copy lives here.
 *
 * The game is not made yet, so nothing here should suggest that it is out.
 */
export const homeContent = {
  gameName: 'Zincintic',
  tagline: 'Turn study time into a dungeon run',
  pitch:
    'A sci-fi dungeon study game in the making, for high school and college students. The idea: put your phone down, focus on your work, and go deeper with every session.',
  download: {
    label: 'Download coming soon',
    // PLACEHOLDER: set this to the download link once the game is out, and
    // change the label. The button stays disabled while it is empty.
    href: '',
  },
  secondaryAction: { label: 'See the benefits', href: '#benefits' },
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
