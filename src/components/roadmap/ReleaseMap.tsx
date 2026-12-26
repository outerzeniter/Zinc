import type { CSSProperties } from 'react';
import type { Release } from '@/content/roadmap';
import art from '@/components/features/art.module.css';

const accent = 'var(--color-accent)';

/** A release's Circuit, with power running along its wires. Decorative: describe it in text beside it. */
export function ReleaseMap({ rooms, wires }: Pick<Release['circuit'], 'rooms' | 'wires'>) {
  return (
    <svg viewBox="0 0 240 160" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      {wires.map(([from, to], index) => {
        const d = `M${rooms[from]}L${rooms[to]}`;
        return (
          <g key={d}>
            <path d={d} strokeOpacity=".35" strokeWidth="4" />
            <path
              className={art.flow}
              style={{ '--delay': `${-index * 0.3}s` } as CSSProperties}
              d={d}
              stroke={accent}
              strokeDasharray="4 16"
            />
          </g>
        );
      })}
      {rooms.map(([x, y], index) => {
        const boss = index === rooms.length - 1;
        return (
          <g key={`${x},${y}`}>
            <path
              d={`M${x - 13} ${y - 13}h20l6 6v20h-20l-6-6z`}
              fill="var(--color-bg)"
              stroke={boss ? accent : undefined}
            />
            <path
              className={art.pulse}
              style={{ '--delay': `${-index * 0.35}s` } as CSSProperties}
              d={boss ? `M${x - 8} ${y + 5}l-1-11 5 4 4-6 4 6 5-4-1 11z` : `M${x} ${y - 4}l4 4-4 4-4-4z`}
              fill={boss ? accent : 'currentColor'}
              stroke="none"
            />
          </g>
        );
      })}
    </svg>
  );
}
