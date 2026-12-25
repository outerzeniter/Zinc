import styles from './Emblem.module.css';

/** Size of each doorway, from the nearest to the farthest. */
const DEPTHS = [1, 0.72, 0.5, 0.33];

/** One cut-corner doorway, as [x, y] points around the vanishing point. */
const DOORWAY = [
  [-88, 92],
  [-88, -62],
  [-48, -108],
  [48, -108],
  [88, -62],
  [88, 92],
];

const doorwayPoints = (scale: number): string =>
  DOORWAY.map(([x, y]) => `${(x * scale).toFixed(1)},${(y * scale).toFixed(1)}`).join(' ');

const NEAREST = DEPTHS[0];
const FARTHEST = DEPTHS[DEPTHS.length - 1];

/** Original decorative emblem: a dungeon corridor inside a focus timer. */
export function Emblem() {
  return (
    <svg
      className={styles.emblem}
      viewBox="-200 -200 400 400"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={styles.halo} r="150" />
      <circle className={styles.ticks} r="184" pathLength="60" />
      <circle className={styles.track} r="164" />
      <circle className={styles.progress} r="164" pathLength="100" />

      {DOORWAY.map(([x, y]) => (
        <line
          key={`${x},${y}`}
          className={styles.edge}
          x1={x * NEAREST}
          y1={y * NEAREST}
          x2={x * FARTHEST}
          y2={y * FARTHEST}
        />
      ))}
      {DEPTHS.map((depth, index) => (
        <polygon
          key={depth}
          className={styles.doorway}
          points={doorwayPoints(depth)}
          style={{ animationDelay: `${index * 0.4}s` }}
        />
      ))}
      <polygon className={styles.exit} points={doorwayPoints(0.2)} />
    </svg>
  );
}
