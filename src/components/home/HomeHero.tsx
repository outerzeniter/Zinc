import { CutButton, GlowHeading } from '@/ui';
import { homeContent } from './content';
import { Emblem } from './Emblem';
import styles from './HomeHero.module.css';

/** The opening section of the home page. Its text comes from content.ts. */
export function HomeHero() {
  const { gameName, tagline, pitch, downloads, note, installing } = homeContent;

  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <GlowHeading as="h1">{gameName}</GlowHeading>
        <p className={styles.tagline}>{tagline}</p>
        <p className={styles.pitch}>{pitch}</p>
        <div className={styles.actions}>
          {downloads.map(({ label, href }) =>
            href ? (
              <CutButton key={label} href={href}>
                {label}
              </CutButton>
            ) : (
              <CutButton key={label} disabled>
                {label}
              </CutButton>
            ),
          )}
        </div>
        <p className={styles.note}>{note}</p>
        <details className={styles.installing}>
          <summary>{installing.label}</summary>
          <ul>
            {installing.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </details>
      </div>
      <div className={styles.art}>
        <Emblem />
      </div>
    </section>
  );
}
