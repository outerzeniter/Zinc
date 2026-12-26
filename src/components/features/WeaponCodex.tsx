import type { CSSProperties } from 'react';
import type { WeaponClass } from '@/content/features';
import { GlowHeading, Panel } from '@/ui';
import { Weapon } from './weapons';
import art from './art.module.css';
import styles from './WeaponCodex.module.css';

/** One framed page of the codex per weapon class. Items blink out of step. */
export function WeaponCodex({ classes }: { classes: WeaponClass[] }) {
  return (
    <ul className={styles.classes}>
      {classes.map(({ title, body, weapons }, classIndex) => (
        <li key={title}>
          <Panel>
            <GlowHeading as="h3" className={styles.title}>
              {title}
            </GlowHeading>
            <p>{body}</p>
            <ul className={styles.weapons}>
              {weapons.map(({ name, art: drawing }, index) => (
                <li key={name}>
                  <div
                    className={`${styles.cell} ${art.blink}`}
                    style={{ '--delay': `${-(classIndex * 0.7 + index * 0.8)}s` } as CSSProperties}
                  >
                    <Weapon name={drawing} />
                  </div>
                  {name}
                </li>
              ))}
              <li className={styles.unknown}>
                <div className={styles.cell} aria-hidden="true">
                  <span className={art.pulse}>?</span>
                </div>
                Not found
              </li>
            </ul>
          </Panel>
        </li>
      ))}
    </ul>
  );
}
