import type { IllustrationName } from '@/components/features/illustrations';

interface SectionBase {
  /** Anchor id. Keep it unique within a feature. */
  id: string;
  heading: string;
  illustration: IllustrationName;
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

/**
 * Every entry becomes a page at /features/<slug>/ and a tab in the bar at the
 * bottom of each feature page, in this order.
 *
 * All of the copy below is PLACEHOLDER text. Replace it before launch.
 */
export const features: Feature[] = [
  {
    slug: 'example-feature',
    title: 'Example Feature',
    intro: '[Placeholder] One or two sentences that say what this feature does and who it is for.',
    sections: [
      {
        id: 'overview',
        layout: 'split',
        heading: '[Placeholder] The main benefit in one line',
        illustration: 'orbit',
        body: [
          '[Placeholder] Describe the problem this feature solves, in words a first-time visitor would use.',
          '[Placeholder] Then say what changes for them once they have it.',
        ],
      },
      {
        id: 'how-it-works',
        layout: 'split',
        heading: '[Placeholder] How it works',
        illustration: 'layers',
        illustrationSide: 'right',
        body: [
          '[Placeholder] Explain the first step or the main building block.',
          '[Placeholder] Explain what happens next, and why it matters.',
        ],
      },
      {
        id: 'use-cases',
        layout: 'columns',
        heading: '[Placeholder] What you can do with it',
        illustration: 'signal',
        columns: [
          { title: '[Placeholder] First use', body: ['[Placeholder] One or two sentences about it.'] },
          { title: '[Placeholder] Second use', body: ['[Placeholder] One or two sentences about it.'] },
          { title: '[Placeholder] Third use', body: ['[Placeholder] One or two sentences about it.'] },
        ],
      },
    ],
  },
  {
    slug: 'second-example',
    title: 'Second Example',
    intro: '[Placeholder] A shorter feature, here to show that a new page only needs a new entry.',
    sections: [
      {
        id: 'overview',
        layout: 'split',
        heading: '[Placeholder] A single-section feature',
        illustration: 'layers',
        body: ['[Placeholder] Features can have as many or as few sections as they need.'],
      },
    ],
  },
];
