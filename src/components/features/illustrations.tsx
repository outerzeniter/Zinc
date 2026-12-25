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

const Dungeon = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor">
    <path d="M120 80h60M230 105v55M180 185h-60M280 185h40M95 210v30M120 265h140" strokeWidth="10" strokeOpacity=".3" />
    <g fill="currentColor" fillOpacity=".12" strokeWidth="2">
      <path d="M50 45h60l10 10v50H60l-10-10z" />
      <path d="M190 45h80v50l-10 10h-80V55z" />
      <path d="M190 160h90v50l-10 10h-90v-50z" />
      <path d="M60 160h60v40l-10 10H50v-40z" />
      <path d="M50 240h70v40l-10 10H50z" />
    </g>
    <g strokeOpacity=".5">
      <path d="M65 60h15v15M255 90h-15M205 205v-15h15M65 195v-15h15M65 275v-15h15" />
      <circle cx="225" cy="75" r="12" />
    </g>
    <path d="M85 78h145v110H85v77h175" stroke={accent} strokeDasharray="3 7" />
    <path d="M320 150l30 20v40l-30 20-30-20v-40z" stroke={accent} strokeWidth="2" />
    <path d="M320 176l12 14-12 14-12-14z" fill={accent} stroke="none" />
    <path d="M260 240l22 14v24l-22 14-22-14v-24z" fill="currentColor" fillOpacity=".12" strokeWidth="2" />
    <circle cx="85" cy="78" r="6" fill={accent} stroke="none" />
  </svg>
);

const studyDays = [0, 2, 6, 13, 24];

const Calendar = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor">
    {Array.from({ length: 28 }, (_, day) => {
      const x = 32 + (day % 7) * 49;
      const y = 62 + Math.floor(day / 7) * 52;
      const studied = studyDays.includes(day);
      return (
        <g key={day}>
          <path
            d={`M${x} ${y}h32l8 8v34h-32l-8-8z`}
            fill="currentColor"
            fillOpacity={studied ? 0.35 : 0.06}
            strokeOpacity={studied ? 1 : 0.35}
          />
          {studied && <circle cx={x + 20} cy={y + 21} r="6" fill={accent} stroke="none" />}
        </g>
      );
    })}
    <path d="M32 40h230l12-12h94" strokeOpacity=".6" />
  </svg>
);

/** Add an illustration here and its key can be used in src/content/features.ts. */
export const illustrations = { orbit: Orbit, layers: Layers, dungeon: Dungeon, calendar: Calendar };

export type IllustrationName = keyof typeof illustrations;
