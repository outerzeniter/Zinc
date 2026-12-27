import type { CSSProperties } from 'react';
import { Item } from '@/components/features/items';
import art from '@/components/features/art.module.css';
import type { Release } from '@/content/roadmap';
import { GlowHeading, Panel, Reveal, RevealItem, useReducedMotion } from '@/ui';
import { ReleaseMap } from './ReleaseMap';
import styles from './Roadmap.module.css';

/** What is made and what is planned down a powered line, each with its Circuit and its items. */
export function Roadmap({ releases }: { releases: Release[] }) {
  const still = useReducedMotion();

  return (
    <ol className={styles.releases}>
      {releases.map(({ name, stage, made, summary, circuit, items, itemsNote }, index) => (
        <li key={name} className={styles.release} data-made={made}>
          <span className={styles.marker} aria-hidden="true">
            {index + 1}
          </span>
          <Reveal disabled={still}>
            <RevealItem disabled={still}>
              <Panel>
                <p className={styles.stage}>{stage}</p>
                <GlowHeading as="h2" className={styles.name}>
                  {name}
                </GlowHeading>
                <p>{summary}</p>

                <div className={styles.details}>
                  <div>
                    <div className={styles.map}>
                      <ReleaseMap rooms={circuit.rooms} wires={circuit.wires} />
                    </div>
                    <h3>{circuit.name}</h3>
                    <p>{circuit.twist}</p>
                    <p className={styles.boss}>
                      {circuit.bosses.length > 1 ? 'Bosses' : 'Boss'}: {circuit.bosses.join(', ')}
                    </p>
                  </div>
                  <div>
                    <ul className={styles.items}>
                      {items.map((item, itemIndex) => (
                        <li key={item.name}>
                          <div
                            className={`${styles.cell} ${art.blink}`}
                            style={{ '--delay': `${-(index * 0.5 + itemIndex * 0.8)}s` } as CSSProperties}
                          >
                            <Item name={item.art} />
                          </div>
                          {item.name}
                        </li>
                      ))}
                    </ul>
                    <h3>{made ? 'Some of its items' : 'Ideas for items'}</h3>
                    <p>{itemsNote}</p>
                  </div>
                </div>
              </Panel>
            </RevealItem>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
