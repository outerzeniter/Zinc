import styles from './Emblem.module.css';

/** Electrons in each shell of a zinc atom, from the inside out. */
const SHELLS = [
  { electrons: 2, radius: 62 },
  { electrons: 8, radius: 98 },
  { electrons: 18, radius: 138 },
  { electrons: 2, radius: 176 },
];

// Rounded so the server and the browser print identical markup.
const round = (value: number): number => Math.round(value * 100) / 100;

function pointOn(radius: number, index: number, count: number) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return { x: round(Math.cos(angle) * radius), y: round(Math.sin(angle) * radius) };
}

/** Original decorative emblem: a zinc atom around a cut-corner Z. */
export function Emblem() {
  return (
    <svg
      className={styles.emblem}
      viewBox="-200 -200 400 400"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={styles.halo} r="150" />
      {SHELLS.map(({ electrons, radius }, shell) => (
        <g key={radius} className={`${styles.shell} ${styles[`shell${shell + 1}`]}`}>
          <circle className={styles.orbit} r={radius} />
          {Array.from({ length: electrons }, (_, index) => {
            const { x, y } = pointOn(radius, index, electrons);
            return <circle key={index} className={styles.electron} cx={x} cy={y} r={shell === 3 ? 6 : 4} />;
          })}
        </g>
      ))}
      <path
        className={styles.core}
        d="M-30 -36 H22 L32 -26 V-14 L-6 18 H32 V28 L24 36 H-22 L-32 26 V14 L6 -18 H-32 V-34 Z"
      />
    </svg>
  );
}
