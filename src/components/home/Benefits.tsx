import { Fragment } from 'react';
import Link from 'next/link';
import { GlowHeading, Panel } from '@/ui';
import { benefitsContent } from './content';
import styles from './Benefits.module.css';

/** Explains why a study game helps, with a source for each claim. */
export function Benefits() {
  const { headline, intro, benefits } = benefitsContent;

  return (
    <section id="benefits" className={styles.section}>
      <GlowHeading as="h2">{headline}</GlowHeading>
      <p className={styles.intro}>{intro}</p>
      <ul className={styles.list}>
        {benefits.map(({ title, text, sources, more }) => (
          <li key={title}>
            <Panel>
              <GlowHeading as="h3">{title}</GlowHeading>
              <p>{text}</p>
              <p className={styles.more}>
                <Link href={more.href}>{more.label}</Link>
              </p>
              <p className={styles.source}>
                {sources.length > 1 ? 'Sources: ' : 'Source: '}
                {sources.map(({ label, href }, index) => (
                  <Fragment key={href}>
                    {index > 0 && '; '}
                    <a href={href}>{label}</a>
                  </Fragment>
                ))}
              </p>
            </Panel>
          </li>
        ))}
      </ul>
    </section>
  );
}
