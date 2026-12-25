import { CutButton, GlowHeading } from '@/ui';
import { homeContent } from './content';
import { Emblem } from './Emblem';
import styles from './HomeHero.module.css';

/** The opening section of the home page. Its text comes from content.ts. */
export function HomeHero() {
  const { gameName, tagline, pitch, download, secondaryAction } = homeContent;

  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <GlowHeading as="h1">{gameName}</GlowHeading>
        <p className={styles.tagline}>{tagline}</p>
        <p className={styles.pitch}>{pitch}</p>
        <div className={styles.actions}>
          {download.href ? (
            <CutButton href={download.href}>{download.label}</CutButton>
          ) : (
            <CutButton disabled>{download.label}</CutButton>
          )}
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
