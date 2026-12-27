import { Shots } from '@/components/Shots';
import { GlowHeading } from '@/ui';
import { shotsContent } from './content';
import styles from './GameShots.module.css';

/** What the game looks like. */
export function GameShots() {
  const { headline, intro, shots } = shotsContent;

  return (
    <section className={styles.section}>
      <GlowHeading as="h2">{headline}</GlowHeading>
      <p className={styles.intro}>{intro}</p>
      <Shots shots={shots} />
    </section>
  );
}
