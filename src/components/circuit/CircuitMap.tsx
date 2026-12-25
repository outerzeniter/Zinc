import type { ReactElement } from 'react';
import styles from './CircuitMap.module.css';

/** What happens in each room, in order. */
export const CIRCUIT_STEPS = ['study', 'open', 'fight', 'upgrade'] as const;
export type CircuitStep = (typeof CIRCUIT_STEPS)[number];

/** Centre of each room. The last one closes the loop and holds the boss. */
const ROOMS = [
  [80, 60],
  [200, 60],
  [320, 60],
  [320, 260],
  [200, 260],
  [80, 260],
];
export const ROOM_COUNT = ROOMS.length;

/** Wiring that leads out of each room to the next. */
const WIRES = [
  'M108 60h64',
  'M228 60h64',
  'M320 88v32l14 14v52l-14 14v32',
  'M292 260h-64',
  'M172 260h-64',
  'M80 232v-32l-14-14v-52l14-14V88',
];

/** Drawn in the chip at the centre of the map, around 0,0. */
const STEP_ICONS: Record<CircuitStep, ReactElement> = {
  study: <path d="M0-14v34M0-14c-8-7-20-8-30-6v34c10-2 22-1 30 6 8-7 20-8 30-6v-34c-10-2-22-1-30 6z" />,
  open: <path d="M-22 24v-38l10-10h24l10 10v38M-30 24h60M-22 24l14-8v-30l-14-8M10 2v6" />,
  fight: <path d="M-24-24l34 34M24-24l-34 34M-18 18l-8 8M18 18l8 8M-20 6l14 14M20 6L6 20" />,
  upgrade: <path d="M-22 4L0-18 22 4M-22 24L0 2l22 22" />,
};

interface CircuitMapProps {
  /** Index of the room being played, from 0. ROOM_COUNT shows every room cleared. */
  room: number;
  step: CircuitStep;
}

/** The loop of rooms, with everything before `room` cleared. Decorative: describe it in text beside it. */
export function CircuitMap({ room, step }: CircuitMapProps) {
  return (
    <svg className={styles.map} viewBox="0 0 400 320" aria-hidden="true" focusable="false">
      {WIRES.map((d, index) => (
        <path key={d} className={styles.wire} data-live={index < room} d={d} />
      ))}

      <g className={styles.chip}>
        <path d="M150 112h108l10 10v76l-10 10H142l-10-10v-68z" />
        {[150, 175, 200, 225, 250].map((x) => (
          <path key={x} className={styles.pin} d={`M${x} 112v-9M${x} 208v9`} />
        ))}
        {[135, 160, 185].map((y) => (
          <path key={y} className={styles.pin} d={`M132 ${y}h-9M268 ${y}h9`} />
        ))}
      </g>
      <g key={step} className={styles.icon} transform="translate(200 160)">
        {STEP_ICONS[step]}
      </g>

      {ROOMS.map(([x, y], index) => {
        const state =
          index < room ? 'cleared' : index > room ? 'locked' : step === 'study' ? 'charging' : 'open';
        return (
          <g key={index} className={styles.room} data-state={state} transform={`translate(${x} ${y})`}>
            <path className={styles.walls} d="M-18-28h46v46l-10 10h-46v-46z" />
            {state === 'cleared' && <path className={styles.mark} d="M-10 0l7 8 14-16" />}
            {state === 'locked' && index < ROOM_COUNT - 1 && (
              <path className={styles.mark} d="M-9-2H9v13H-9zM-5-2v-5a5 5 0 0110 0v5" />
            )}
            {state === 'locked' && index === ROOM_COUNT - 1 && (
              <path className={styles.mark} d="M-13 9l-2-18 8 7 7-11 7 11 8-7-2 18z" />
            )}
            {(state === 'charging' || state === 'open') && (
              <text className={styles.number} y="8" textAnchor="middle">
                {index + 1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
