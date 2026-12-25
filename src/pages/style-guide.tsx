import Head from 'next/head';
import { CutButton, GlowHeading, Panel, SiteShell } from '@/ui';
import styles from '@/styles/style-guide.module.css';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Style guide', href: '/style-guide/' },
];

const COLORS = [
  ['--color-bg', 'Page background'],
  ['--color-bar', 'Header and footer'],
  ['--color-surface', 'Panel fill'],
  ['--color-line', 'Frame lines'],
  ['--color-heading', 'Main headline and links'],
  ['--color-heading-pale', 'Section headlines'],
  ['--color-accent', 'Buttons, current page'],
  ['--color-text', 'Body text'],
  ['--color-muted', 'Small text'],
];

export default function StyleGuidePage() {
  return (
    <SiteShell
      header={{ brand: 'Zinc', links: LINKS, current: '/style-guide/' }}
      footer={{ left: 'Zinc', right: 'Built with Arwes' }}
    >
      <Head>
        <title>Style guide | Zinc</title>
        <meta name="robots" content="noindex" />
      </Head>

      <section className={styles.intro}>
        <GlowHeading>Zinc style guide</GlowHeading>
        <p>
          Every shared piece of the site on one page: colors, type, buttons, panels, and the framed
          header, footer and background around them.
        </p>
        <div className={styles.row}>
          <CutButton href="#colors" icon="»">
            See the colors
          </CutButton>
          <CutButton href="#buttons" variant="secondary">
            See the buttons
          </CutButton>
        </div>
      </section>

      <section id="colors" className={styles.section}>
        <GlowHeading as="h2">Colors</GlowHeading>
        <ul className={styles.colors}>
          {COLORS.map(([name, use]) => (
            <li key={name}>
              <span className={styles.swatch} style={{ background: `var(${name})` }} />
              <span>{use}</span>
              <code>{name}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <GlowHeading as="h2">Type</GlowHeading>
        <GlowHeading as="h3">Headlines are set in Oxanium</GlowHeading>
        <p>
          Body text is set in Chakra Petch. It stays light on near black so longer passages are easy
          to read, and <a href="#buttons">links look like this</a>.
        </p>
      </section>

      <section id="buttons" className={styles.section}>
        <GlowHeading as="h2">Buttons</GlowHeading>
        <div className={styles.row}>
          <CutButton>Primary</CutButton>
          <CutButton variant="secondary">Secondary</CutButton>
          <CutButton icon="»">With icon</CutButton>
          <CutButton disabled>Disabled</CutButton>
        </div>
      </section>

      <section className={styles.section}>
        <GlowHeading as="h2">Panel</GlowHeading>
        <Panel>
          <p>A framed box for grouping content.</p>
        </Panel>
      </section>
    </SiteShell>
  );
}
