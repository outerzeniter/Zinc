import Link from 'next/link';
import { illustrations } from '@/components/features/illustrations';
import { CutButton, GlowHeading, Panel } from '@/ui';
import { gameFeaturesContent } from './content';
import styles from './GameFeatures.module.css';

/** The planned game features, each linked to the section that explains it. */
export function GameFeatures() {
  const { headline, intro, items, roadmap } = gameFeaturesContent;

  return (
    <section id="features" className={styles.section}>
      <GlowHeading as="h2">{headline}</GlowHeading>
      <p className={styles.intro}>{intro}</p>
      <ul className={styles.list}>
        {items.map(({ title, text, illustration, more }) => {
          const Illustration = illustrations[illustration];
          return (
            <li key={title}>
              <Panel>
                <div className={styles.art} aria-hidden="true">
                  <Illustration />
                </div>
                <GlowHeading as="h3" className={styles.title}>
                  {title}
                </GlowHeading>
                <p>{text}</p>
                <p className={styles.more}>
                  <Link href={more.href}>{more.label}</Link>
                </p>
              </Panel>
            </li>
          );
        })}
      </ul>
      <p className={styles.roadmap}>
        <CutButton variant="secondary" href={roadmap.href}>
          {roadmap.label}
        </CutButton>
      </p>
    </section>
  );
}
