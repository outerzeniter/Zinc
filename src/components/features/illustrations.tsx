import type { ReactElement } from 'react';

// Original line art. Colours come from `currentColor` and the accent variable,
// so the illustrations follow the theme.
const accent = 'var(--color-accent)';

const Orbit = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor">
    <circle cx="200" cy="160" r="140" strokeOpacity=".25" strokeDasharray="2 8" />
    <circle cx="200" cy="160" r="104" strokeOpacity=".5" />
    <circle cx="200" cy="160" r="66" strokeOpacity=".35" strokeDasharray="24 6" />
    <path d="M200 8v40M200 272v40M48 160h40M312 160h40" strokeOpacity=".6" />
    <path d="M200 128l28 16v32l-28 16-28-16v-32z" fill="currentColor" fillOpacity=".18" strokeWidth="2" />
    <path d="M172 144l28 16 28-16M200 160v32" strokeWidth="1.5" />
    <g fill="currentColor" stroke="none">
      <circle cx="274" cy="87" r="7" />
      <circle cx="126" cy="233" r="7" />
      <circle cx="101" cy="126" r="4" />
      <circle cx="299" cy="194" r="4" />
    </g>
    <circle cx="257" cy="193" r="6" fill={accent} stroke="none" />
    <circle cx="257" cy="193" r="13" stroke={accent} strokeOpacity=".6" />
  </svg>
);

const Layers = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeLinejoin="round">
    {[210, 150, 90].map((y, index) => (
      <g key={y}>
        <path
          d={`M200 ${y - 60}l130 60-130 60-130-60z`}
          fill="currentColor"
          fillOpacity={0.08 + index * 0.07}
          strokeWidth="1.5"
        />
        <path d={`M70 ${y}v12l130 60 130-60v-12`} strokeOpacity=".45" />
      </g>
    ))}
    <path d="M200 60l65 30-65 30-65-30z" stroke={accent} strokeWidth="2" />
    <path d="M200 90v190" stroke={accent} strokeDasharray="4 6" />
    <path d="M30 90h30M30 150h30M30 210h30M340 90h30M340 150h30M340 210h30" strokeOpacity=".5" />
  </svg>
);

const Signal = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor">
    <path d="M30 40v240h340" strokeOpacity=".5" />
    <path d="M30 100h340M30 160h340M30 220h340" strokeOpacity=".18" strokeDasharray="2 6" />
    <g fill="currentColor" stroke="none" fillOpacity=".25">
      {[40, 78, 54, 120, 92, 150, 110, 176, 138, 190].map((height, index) => (
        <rect key={index} x={46 + index * 32} y={280 - height} width="18" height={height} />
      ))}
    </g>
    <path d="M55 232l32-36 32 22 32-62 32 26 32-56 32 38 32-64 32 36 32-50" strokeWidth="2.5" />
    <circle cx="343" cy="86" r="6" fill={accent} stroke="none" />
    <path d="M343 60v-24M343 112v168" stroke={accent} strokeOpacity=".6" strokeDasharray="3 5" />
  </svg>
);

/** Add an illustration here and its key can be used in src/content/features.ts. */
export const illustrations = { orbit: Orbit, layers: Layers, signal: Signal };

export type IllustrationName = keyof typeof illustrations;
