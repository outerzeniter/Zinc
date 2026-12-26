import { useId, useState, type CSSProperties } from 'react';
import type { SessionClass } from '@/content/features';
import { Panel } from '@/ui';
import styles from './SessionClasses.module.css';

const SHORTEST = 5;
const LONGEST = 120;

const range = (classes: SessionClass[], index: number): string => {
  const { from } = classes[index];
  const next = classes[index + 1];
  if (!next) return `${from} min or more`;
  return index === 0 ? `Under ${next.from} min` : `${from} to ${next.from - 1} min`;
};

/** A slider for the session length, and the class that length falls into. */
export function SessionClasses({ classes }: { classes: SessionClass[] }) {
  const id = useId();
  const [minutes, setMinutes] = useState(30);
  const current = classes.reduce((found, { from }, index) => (minutes >= from ? index : found), 0);

  return (
    <Panel>
      <div className={styles.dial}>
        <label htmlFor={id}>Session length</label>
        <output htmlFor={id} className={styles.minutes}>
          {minutes} min
        </output>
        <input
          id={id}
          type="range"
          min={SHORTEST}
          max={LONGEST}
          value={minutes}
          aria-valuetext={`${minutes} minutes, ${classes[current].name}`}
          onChange={(event) => setMinutes(Number(event.target.value))}
        />
      </div>
      <ol className={styles.classes}>
        {classes.map(({ name, body }, index) => (
          <li key={name} data-current={index === current}>
            <div className={styles.cells} aria-hidden="true">
              {classes.map((_, cell) => (
                <span
                  key={cell}
                  data-lit={cell <= index}
                  style={{ '--delay': `${cell * 0.2}s` } as CSSProperties}
                />
              ))}
            </div>
            <h3>{name}</h3>
            <p className={styles.range}>{range(classes, index)}</p>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
