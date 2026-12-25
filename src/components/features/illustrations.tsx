import type { ReactElement } from 'react';
import { CircuitMap } from '@/components/circuit/CircuitMap';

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

const Circuit = (): ReactElement => <CircuitMap room={2} step="study" />;

const Duel = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M30 270h340M60 284h280M110 298h180" strokeOpacity=".4" />
    {/* The explorer */}
    <g fill="currentColor" fillOpacity=".12">
      <path d="M92 96h30l10 10v22l-10 10H92l-10-10v-22z" />
      <path d="M84 146h46l8 12v46H76v-46z" />
      <path d="M80 204h22v66H76zM112 204h22l4 66h-26z" />
      <path d="M134 156l34 14-5 13-29-10z" />
    </g>
    <path d="M98 116h34" stroke={accent} strokeWidth="5" />
    <path d="M166 186l60-80 6-2-2 7-56 80zM158 172l22 17" stroke={accent} fill={accent} fillOpacity=".3" />
    {/* The guard machine */}
    <g fill="currentColor" fillOpacity=".12">
      <path d="M262 84h72l20 24v60l-20 24h-72l-20-24v-60z" />
      <path d="M262 192l-22 34 8 44M334 192l22 34-8 44M288 192v40l-10 38M308 192v40l10 38" fill="none" />
      <path d="M278 84l-12-26M318 84l12-26" />
    </g>
    <circle cx="298" cy="136" r="24" />
    <circle cx="298" cy="136" r="9" fill={accent} stroke="none" />
    <path d="M262 100h72M262 174h72" strokeOpacity=".5" />
    <path d="M222 80l-8-18M238 90l12-14M212 96l-18-6" stroke={accent} />
  </svg>
);

const Upgrade = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M200 40l96 32v82c0 60-40 98-96 126-56-28-96-66-96-126V72z" fill="currentColor" fillOpacity=".08" />
    <path d="M200 62l76 25v66c0 47-31 78-76 102-45-24-76-55-76-102V87z" strokeOpacity=".5" />
    <path d="M160 138l40-38 40 38M160 172l40-38 40 38" stroke={accent} strokeWidth="6" />
    <path d="M160 206l40-38 40 38" strokeWidth="6" strokeOpacity=".4" />
    <path d="M104 100H64l-16 16v30M104 160H72M296 100h40l16 16v30M296 160h32" strokeOpacity=".6" />
    <path d="M36 146h24v24H36zM340 146h24v24h-24z" fill="currentColor" fillOpacity=".15" />
  </svg>
);

const Modes = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2">
    {[76, 200, 324].map((x) => (
      <path
        key={x}
        d={`M${x - 40} 90h84l12 12v116l-12 12h-84l-12-12V102z`}
        fill="currentColor"
        fillOpacity=".08"
        strokeOpacity=".7"
      />
    ))}
    {/* One long timer */}
    <circle cx="78" cy="152" r="32" strokeOpacity=".35" strokeWidth="6" />
    <path d="M78 120a32 32 0 11-30 21" stroke={accent} strokeWidth="6" />
    <path d="M78 134v18l12 8" />
    {/* A chain of short ones */}
    <path d="M156 152h16l8-26 14 52 14-52 14 52 8-26h16" stroke={accent} strokeWidth="4" strokeLinejoin="round" />
    {/* Friends */}
    <g fill="currentColor" fillOpacity=".2">
      <circle cx="326" cy="136" r="13" />
      <path d="M304 180c0-32 44-32 44 0z" />
    </g>
    <g stroke={accent}>
      <circle cx="298" cy="146" r="9" />
      <circle cx="354" cy="146" r="9" />
    </g>
    <g fill="currentColor" stroke="none">
      <path d="M54 206h48v6H54z" />
      <path d="M170 206h12v6h-12zM188 206h12v6h-12zM206 206h12v6h-12zM224 206h8v6h-8z" />
      <path d="M302 206h12v6h-12zM320 206h12v6h-12zM338 206h12v6h-12z" />
    </g>
    <path d="M78 230v28h244v-28M200 230v52" strokeOpacity=".5" strokeDasharray="4 6" />
  </svg>
);

const partyMembers = [
  [80, 70],
  [320, 70],
  [80, 250],
  [320, 250],
];

const Party = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M108 84l44 34M292 84l-44 34M108 236l44-34M292 236l-44-34" stroke={accent} strokeDasharray="4 6" />
    {partyMembers.map(([x, y]) => (
      <g key={`${x},${y}`} transform={`translate(${x} ${y})`} fill="currentColor" fillOpacity=".15">
        <path d="M-20-34h40l12 12v40l-12 14h-40l-12-14v-40z" fillOpacity=".06" strokeOpacity=".5" />
        <path d="M-10-22h20l6 6v12l-6 6h-20l-6-6v-12z" />
        <path d="M-20 24c0-28 40-28 40 0" />
        <path d="M-6-10H14" stroke={accent} strokeWidth="4" />
      </g>
    ))}
    {/* The sector they are powering up */}
    <path d="M200 88l62 36v72l-62 36-62-36v-72z" fill="currentColor" fillOpacity=".08" />
    <path d="M200 112l42 24v48l-42 24-42-24v-48z" strokeOpacity=".5" />
    <path d="M208 122l-28 44h18l-6 34 28-44h-18z" fill={accent} stroke="none" />
  </svg>
);

const Route = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    {[60, 130, 200].map((y, index) => (
      <g key={y}>
        <path
          d={`M176 ${y}h178l10 10v40H166V${y + 10}z`}
          fill="currentColor"
          fillOpacity={index === 0 ? 0.18 : 0.06}
          strokeOpacity={index === 0 ? 1 : 0.5}
        />
        <path d={`M210 ${y + 19}h${[110, 84, 98][index]}M210 ${y + 33}h${[60, 48, 40][index]}`} strokeOpacity=".6" />
        <path
          d={`M188 ${y + 17}l9 9-9 9-9-9z`}
          stroke={accent}
          fill={accent}
          fillOpacity={index === 0 ? 1 : 0}
        />
      </g>
    ))}
    <path d="M188 95v43M188 165v43M188 235v35h120" stroke={accent} strokeDasharray="4 6" />
    <path d="M308 262l14 8-14 8" stroke={accent} />
    {/* The navigator, a small floating drone */}
    <g fill="currentColor" fillOpacity=".12">
      <path d="M58 118h52l16 20v32l-16 20H58l-16-20v-32z" />
      <path d="M42 146H26l-8 12 8 12h16M126 146h12v24h-12" />
    </g>
    <circle cx="84" cy="154" r="16" />
    <circle cx="84" cy="154" r="6" fill={accent} stroke="none" />
    <path d="M84 118V98" />
    <circle cx="84" cy="92" r="6" />
    <path d="M66 206h36M74 218h20" strokeOpacity=".5" />
  </svg>
);

const bountyProgress = [1, 0.6, 0.3];

const Bounties = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M60 40h270l14 14v226l-14 14H70l-14-14V44z" fill="currentColor" fillOpacity=".04" strokeOpacity=".5" />
    {bountyProgress.map((done, index) => {
      const y = 64 + index * 72;
      const finished = done === 1;
      return (
        <g key={y}>
          <path d={`M80 ${y}h230l10 10v46H80z`} fill="currentColor" fillOpacity={finished ? 0.2 : 0.07} />
          <path d={`M106 ${y + 12}l16 9v18l-16 9-16-9v-18z`} stroke={accent} />
          {finished && <path d={`M99 ${y + 30}l5 6 10-12`} stroke={accent} strokeWidth="3" />}
          <path d={`M138 ${y + 19}h${[120, 96, 132][index]}`} strokeOpacity=".7" />
          <path d={`M138 ${y + 38}h160`} strokeWidth="6" strokeOpacity=".2" />
          <path d={`M138 ${y + 38}h${160 * done}`} strokeWidth="6" stroke={finished ? accent : undefined} />
        </g>
      );
    })}
  </svg>
);

/** Bar heights for a made-up week. The highest one is picked out. */
const week = [60, 96, 40, 130, 76, 24, 104];

const Log = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M50 40v220h310" />
    <path d="M50 80h310M50 125h310M50 170h310M50 215h310" strokeOpacity=".2" strokeDasharray="3 7" />
    {week.map((height, index) => {
      const x = 70 + index * 41;
      const best = height === Math.max(...week);
      return (
        <g key={x}>
          <path
            d={`M${x} 260v-${height}h20l6 6V260z`}
            fill={best ? accent : 'currentColor'}
            fillOpacity={best ? 0.8 : 0.2}
            stroke={best ? accent : undefined}
          />
          <path d={`M${x + 8} 274h10`} strokeOpacity=".6" />
        </g>
      );
    })}
  </svg>
);

const Creatures = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    {[0, 1, 2, 3, 4, 5].map((cell) => (
      <path
        key={cell}
        d={`M${44 + (cell % 3) * 108} ${46 + Math.floor(cell / 3) * 118}h84l12 12v92h-96z`}
        fill="currentColor"
        fillOpacity=".05"
        strokeOpacity=".45"
      />
    ))}
    <g fill="currentColor" fillOpacity=".18">
      {/* Beetle */}
      <path d="M92 72l22 14v26l-22 18-22-18V86z" />
      <path d="M92 72v58M70 92l-14-8M70 104H54M72 114l-14 10M114 92l14-8M114 104h16M112 114l14 10M84 72l-6-12M100 72l6-12" />
      {/* Jellyfish */}
      <path d="M172 100c0-40 56-40 56 0z" />
      <path d="M180 100c0 14 8 14 4 32M196 100c0 14-6 18 0 36M212 100c0 14 8 18 2 32M222 100c4 10 2 14 6 24" fill="none" />
      {/* Moth */}
      <path d="M308 92l-34-22 2 34 32 8 32-8 2-34zM308 112l-22 6 8 16 14-14 14 14 8-16z" />
      {/* Worm */}
      <path d="M62 236c0-20 24-20 24 0s24 20 24 0-2-28 12-28" fill="none" strokeWidth="9" strokeOpacity=".5" />
    </g>
    <g fill={accent} stroke="none">
      <circle cx="85" cy="84" r="3" />
      <circle cx="99" cy="84" r="3" />
      <circle cx="192" cy="88" r="4" />
      <circle cx="208" cy="88" r="4" />
      <circle cx="290" cy="90" r="5" />
      <circle cx="326" cy="90" r="5" />
      <circle cx="122" cy="208" r="4" />
    </g>
    {/* Not found yet */}
    <path d="M190 206c0-16 22-16 22 0 0 10-11 9-11 22M201 238v4M298 206c0-16 22-16 22 0 0 10-11 9-11 22M309 238v4" strokeWidth="4" strokeOpacity=".4" />
  </svg>
);

/** Add an illustration here and its key can be used in src/content/features.ts. */
export const illustrations = {
  orbit: Orbit,
  layers: Layers,
  dungeon: Dungeon,
  calendar: Calendar,
  circuit: Circuit,
  duel: Duel,
  upgrade: Upgrade,
  modes: Modes,
  party: Party,
  route: Route,
  bounties: Bounties,
  log: Log,
  creatures: Creatures,
};

export type IllustrationName = keyof typeof illustrations;
