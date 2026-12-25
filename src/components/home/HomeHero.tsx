import { CutButton, GlowHeading } from '@/ui';
import { homeContent } from './content';
import { Emblem } from './Emblem';
import styles from './HomeHero.module.css';

/** The opening section of the home page. Its text comes from content.ts. */
export function HomeHero() {
  const { isPlaceholder, headline, pitch, primaryAction, secondaryAction } = homeContent;

  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        {isPlaceholder && <p className={styles.notice}>Placeholder text</p>}
        <GlowHeading as="h1">{headline}</GlowHeading>
        <p className={styles.pitch}>{pitch}</p>
        <div className={styles.actions}>
          <CutButton variant="primary" href={primaryAction.href}>
            {primaryAction.label}
          </CutButton>
          <CutButton variant="secondary" href={secondaryAction.href}>
            {secondaryAction.label}
          </CutButton>
        </div>
      </div>
      <div className={styles.art}>
        <Emblem />
      </div>
    </section>
  );
}
