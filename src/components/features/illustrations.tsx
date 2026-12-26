import type { CSSProperties, ReactElement } from 'react';
import { CircuitMap } from '@/components/circuit/CircuitMap';
import { FocusTimer } from './FocusTimer';
import art from './art.module.css';

// Original line art. Colours come from `currentColor` and the accent variable,
// so the illustrations follow the theme.
const accent = 'var(--color-accent)';

/** Puts an animated element out of step with its neighbours. */
const delay = (seconds: number) => ({ '--delay': `${-seconds}s` }) as CSSProperties;

const Orbit = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor">
    <circle className={art.spin} cx="200" cy="160" r="140" strokeOpacity=".25" strokeDasharray="2 8" />
    <circle cx="200" cy="160" r="104" strokeOpacity=".5" />
    <circle className={art.tick} cx="200" cy="160" r="66" strokeOpacity=".35" strokeDasharray="24 6" />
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
    <circle className={art.pulse} cx="257" cy="193" r="13" stroke={accent} strokeOpacity=".6" />
  </svg>
);

const Layers = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeLinejoin="round">
    {[210, 150, 90].map((y, index) => (
      <g key={y} className={art.float} style={delay(index * 0.5)}>
        <path
          d={`M200 ${y - 60}l130 60-130 60-130-60z`}
          fill="currentColor"
          fillOpacity={0.08 + index * 0.07}
          strokeWidth="1.5"
        />
        <path d={`M70 ${y}v12l130 60 130-60v-12`} strokeOpacity=".45" />
      </g>
    ))}
    <path className={art.float} style={delay(1)} d="M200 60l65 30-65 30-65-30z" stroke={accent} strokeWidth="2" />
    <path className={art.flow} d="M200 90v190" stroke={accent} strokeDasharray="4 6" />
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
    <path className={art.flow} d="M85 78h145v110H85v77h175" stroke={accent} strokeDasharray="3 7" />
    <path d="M320 150l30 20v40l-30 20-30-20v-40z" stroke={accent} strokeWidth="2" />
    <path className={art.pulse} d="M320 176l12 14-12 14-12-14z" fill={accent} stroke="none" />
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
          {studied && <circle className={art.pulse} style={delay(-day * 0.1)} cx={x + 20} cy={y + 21} r="6" fill={accent} stroke="none" />}
        </g>
      );
    })}
    <path d="M32 40h230l12-12h94" strokeOpacity=".6" />
  </svg>
);

const Circuit = (): ReactElement => <CircuitMap room={2} step="study" />;

const Duel = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="var(--color-bg)" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
    <path d="M24 276h352M54 288h292M104 300h192" strokeOpacity=".4" />

    {/* Health bars */}
    <path d="M36 28h110l8 8v8H36zM364 28H254l-8 8v8h118z" strokeOpacity=".6" />
    <path d="M42 36h84" stroke="currentColor" strokeWidth="7" />
    <path className={art.damage} d="M254 36h104" stroke={accent} strokeWidth="7" />

    {/* The guard machine */}
    <g className={art.recoil}>
      <path d="M278 196l-34 26 6 52h14l-2-46 28-20zM330 196l34 26-6 52h-14l2-46-28-20z" />
      <path d="M296 204h16l6 70h-28z" />
      <path d="M278 88l-14-26M330 88l14-26" />
      <circle className={art.blink} cx="264" cy="60" r="4" fill={accent} stroke={accent} />
      <circle className={art.blink} cx="344" cy="60" r="4" fill={accent} stroke={accent} />
      <path d="M272 86h64l26 26v62l-26 28h-64l-26-28v-62z" />
      <path d="M272 86h64l26 26v62l-26 28h-64l-26-28v-62z" fill="currentColor" fillOpacity=".14" stroke="none" />
      <path d="M258 116l28 10M350 116l-28 10" strokeWidth="5" />
      <circle cx="300" cy="146" r="22" />
      <circle className={art.eyes} cx="296" cy="146" r="9" fill={accent} stroke="none" />
      <path d="M278 184h52M290 178v12M304 178v12M318 178v12" />
      <path d="M362 132h18l8 14-8 14h-18" />
    </g>

    {/* The explorer */}
    <g className={art.lunge}>
      <path d="M106 122l-44 6-24 22 20-2-14 20 34-14 24-6z" fill="currentColor" fillOpacity=".25" />
      <path d="M100 184h24l-14 40-34 50H50l30-58z" />
      <path d="M112 184h28l26 40-2 50h-26l-2-44z" />
      <path d="M96 118h42l12 14-8 54h-44l-10-50z" />
      <path d="M96 118h42l12 14-8 54h-44l-10-50z" fill="currentColor" fillOpacity=".14" stroke="none" />
      <path d="M94 172h50M118 130l12 12-12 12-12-12z" />
      <path d="M104 66h34l14 14v20l-12 14h-34l-12-14V78z" />
      <path d="M122 88h28" stroke={accent} strokeWidth="6" />
      <g className={art.arm}>
        <path d="M175 140V62l7-16 7 16v78z" fill={accent} fillOpacity=".25" stroke={accent} />
        <path d="M166 140h32v7h-32zM178 147h8v22h-8z" />
        <path d="M128 122h20l38 24-6 16-44-10-14-14z" />
      </g>
    </g>

    {/* The moment of impact */}
    <g className={art.hit} stroke={accent} strokeWidth="4" fill="none">
      <path d="M246 118l-22-6M246 104l-12-22M260 98l2-26M244 134l-20 10" />
    </g>
  </svg>
);

/** Bars of study with gaps for breaks, as [start, length] pairs. */
const rhythm = (blocks: number[][]) =>
  function Rhythm(): ReactElement {
    return (
      <svg viewBox="0 0 400 130" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 96h360M20 90v12M380 90v12" strokeOpacity=".5" />
        {blocks.map(([start, length], index) => (
          <path
            key={start}
            className={art.pulse}
            style={delay(4.8 - index * 0.5)}
            d={`M${start} 40h${length - 6}l6 6v38h-${length}z`}
            fill="currentColor"
            fillOpacity=".25"
          />
        ))}
        <path className={art.travel} d="M20 96h360" stroke={accent} strokeWidth="6" pathLength="100" />
      </svg>
    );
  };

const BetweenClasses = (): ReactElement => (
  <svg viewBox="0 0 400 130" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M30 34h96v62H30zM274 34h96v62h-96z" fill="currentColor" fillOpacity=".06" strokeOpacity=".5" />
    <path d="M46 54h60M46 68h44M290 54h60M290 68h44" strokeOpacity=".5" />
    <path className={art.flow} d="M126 65h42M232 65h42" strokeDasharray="4 6" />
    <circle cx="200" cy="65" r="32" stroke={accent} />
    <g className={art.tick}>
      <circle cx="200" cy="65" r="22" stroke="none" />
      <path d="M200 43v22" stroke={accent} strokeWidth="4" />
    </g>
  </svg>
);

const AfterSchool = (): ReactElement => (
  <svg viewBox="0 0 400 130" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M70 108h260M120 108l-8-10h-24l-8 10M100 98L84 60l40-30" />
    <path d="M118 20l32 24-20 16-26-22z" fill="currentColor" fillOpacity=".2" />
    <path className={art.pulse} d="M146 52l70 56h-90z" fill={accent} fillOpacity=".15" stroke="none" />
    <path d="M176 100l12-8h120l12 8z" fill="currentColor" fillOpacity=".08" />
    <path d="M200 26h96v66h-96z" fill="var(--color-bg)" />
    <path d="M212 42h60M212 54h44M212 66h52" strokeOpacity=".6" />
    <path className={art.blink} d="M212 78h12" stroke={accent} strokeWidth="4" />
  </svg>
);

const BeforeExams = (): ReactElement => (
  <svg viewBox="0 0 400 130" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M30 26h70l8 8v70H30z" fill="currentColor" fillOpacity=".14" />
    <path d="M44 48h48M44 62h40M44 76h48" strokeOpacity=".6" />
    <path className={art.flow} d="M120 65h50M160 57l10 8-10 8" stroke={accent} strokeDasharray="4 6" />
    {[0, 1, 2, 3].map((part) => (
      <path
        key={part}
        className={art.blink}
        style={delay(2.4 - part * 0.5)}
        d={`M${186 + part * 48} 44h32l6 6v36h-38z`}
        stroke={accent}
        fill={accent}
        fillOpacity=".15"
      />
    ))}
  </svg>
);

const TwoCircuits = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M200 20v280" strokeOpacity=".5" strokeDasharray="2 10" />
    {[
      { x: 0, players: 1 },
      { x: 210, players: 3 },
    ].map(({ x, players }) => {
      const loop = `M${x + 40} 50h110v170H${x + 40}z`;
      return (
        <g key={x}>
          <path d={loop} strokeOpacity=".3" strokeWidth="6" />
          {Array.from({ length: players }, (_, player) => (
            <path
              key={player}
              className={art.travel}
              style={delay(player * 0.6)}
              d={loop}
              pathLength="100"
              stroke={player === 0 ? accent : undefined}
              strokeWidth="6"
            />
          ))}
          {[
            [40, 50],
            [150, 50],
            [150, 220],
            [40, 220],
          ].map(([left, top]) => (
            <path
              key={`${left},${top}`}
              d={`M${x + left - 20} ${top - 20}h32l8 8v32h-32l-8-8z`}
              fill="var(--color-bg)"
            />
          ))}
          {Array.from({ length: players }, (_, player) => {
            const centre = x + 95 + (player - (players - 1) / 2) * 30;
            return (
              <g key={player} stroke={player === 0 ? accent : undefined}>
                <circle cx={centre} cy="122" r="9" />
                <path d={`M${centre - 12} 152c0-22 24-22 24 0z`} />
              </g>
            );
          })}
          <text
            x={x + 95}
            y="284"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            style={{ font: '700 20px var(--font-heading)' }}
          >
            {players === 1 ? 'SOLO' : 'PARTY'}
          </text>
        </g>
      );
    })}
  </svg>
);

const Upgrade = (): ReactElement => (
  <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <path d="M200 40l96 32v82c0 60-40 98-96 126-56-28-96-66-96-126V72z" fill="currentColor" fillOpacity=".08" />
    <path d="M200 62l76 25v66c0 47-31 78-76 102-45-24-76-55-76-102V87z" strokeOpacity=".5" />
    {[206, 172, 138].map((y, index) => (
      <path
        key={y}
        className={art.pulse}
        style={delay(2.4 - index * 0.4)}
        d={`M160 ${y}l40-38 40 38`}
        stroke={accent}
        strokeWidth="6"
      />
    ))}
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
    <g className={art.tick}>
      {/* Keeps the hand turning around the middle of the clock */}
      <circle cx="78" cy="152" r="18" stroke="none" />
      <path d="M78 134v18" />
    </g>
    {/* A chain of short ones */}
    <path className={art.pulse} d="M156 152h16l8-26 14 52 14-52 14 52 8-26h16" stroke={accent} strokeWidth="4" strokeLinejoin="round" />
    {/* Friends */}
    <g fill="currentColor" fillOpacity=".2">
      <circle cx="326" cy="136" r="13" />
      <path d="M304 180c0-32 44-32 44 0z" />
    </g>
    <g className={art.blink} stroke={accent}>
      <circle cx="298" cy="146" r="9" />
      <circle cx="354" cy="146" r="9" />
    </g>
    <g fill="currentColor" stroke="none">
      <path d="M54 206h48v6H54z" />
      <path d="M170 206h12v6h-12zM188 206h12v6h-12zM206 206h12v6h-12zM224 206h8v6h-8z" />
      <path d="M302 206h12v6h-12zM320 206h12v6h-12zM338 206h12v6h-12z" />
    </g>
    <path className={art.flow} d="M78 230v28h244v-28M200 230v52" strokeOpacity=".5" strokeDasharray="4 6" />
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
    <path className={art.flow} d="M108 84l44 34M292 84l-44 34M108 236l44-34M292 236l-44-34" stroke={accent} strokeDasharray="4 6" />
    {partyMembers.map(([x, y]) => (
      <g key={`${x},${y}`} transform={`translate(${x} ${y})`} fill="currentColor" fillOpacity=".15">
        <path d="M-20-34h40l12 12v40l-12 14h-40l-12-14v-40z" fillOpacity=".06" strokeOpacity=".5" />
        <path d="M-10-22h20l6 6v12l-6 6h-20l-6-6v-12z" />
        <path d="M-20 24c0-28 40-28 40 0" />
        <path className={art.blink} style={delay((x + y) / 200)} d="M-6-10H14" stroke={accent} strokeWidth="4" />
      </g>
    ))}
    {/* The sector they are powering up */}
    <path d="M200 88l62 36v72l-62 36-62-36v-72z" fill="currentColor" fillOpacity=".08" />
    <path d="M200 112l42 24v48l-42 24-42-24v-48z" strokeOpacity=".5" />
    <path className={art.pulse} d="M208 122l-28 44h18l-6 34 28-44h-18z" fill={accent} stroke="none" />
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
    <path className={art.flow} d="M188 95v43M188 165v43M188 235v35h120" stroke={accent} strokeDasharray="4 6" />
    <path d="M308 262l14 8-14 8" stroke={accent} />
    {/* The navigator, a small floating drone */}
    <g className={art.float}>
    <g fill="currentColor" fillOpacity=".12">
      <path d="M58 118h52l16 20v32l-16 20H58l-16-20v-32z" />
      <path d="M42 146H26l-8 12 8 12h16M126 146h12v24h-12" />
    </g>
    <circle cx="84" cy="154" r="16" />
    <circle className={art.eyes} cx="84" cy="154" r="6" fill={accent} stroke="none" />
    <path d="M84 118V98" />
    <circle className={art.blink} cx="84" cy="92" r="6" />
    </g>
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
          <path className={art.fill} style={delay(-index * 0.4)} d={`M138 ${y + 38}h${160 * done}`} strokeWidth="6" stroke={finished ? accent : undefined} />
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
            className={art.grow}
            style={delay(-index * 0.2)}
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

const Eyes = ({ points, size }: { points: number[][]; size: number }) => (
  <g className={art.eyes} fill={accent} fillOpacity="1" stroke="none">
    {points.map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={size} />
    ))}
  </g>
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
      <g className={art.float}>
        <path d="M92 72l22 14v26l-22 18-22-18V86z" />
      <path d="M92 72v58M70 92l-14-8M70 104H54M72 114l-14 10M114 92l14-8M114 104h16M112 114l14 10M84 72l-6-12M100 72l6-12" />
        <Eyes points={[[85, 84], [99, 84]]} size={3} />
      </g>
      {/* Jellyfish */}
      <g className={art.float} style={delay(1.3)}>
        <path d="M172 100c0-40 56-40 56 0z" />
      <path d="M180 100c0 14 8 14 4 32M196 100c0 14-6 18 0 36M212 100c0 14 8 18 2 32M222 100c4 10 2 14 6 24" fill="none" />
        <Eyes points={[[192, 88], [208, 88]]} size={4} />
      </g>
      {/* Moth */}
      <g className={art.float} style={delay(2.6)}>
        <path d="M308 92l-34-22 2 34 32 8 32-8 2-34zM308 112l-22 6 8 16 14-14 14 14 8-16z" />
        <Eyes points={[[290, 90], [326, 90]]} size={5} />
      </g>
      {/* Worm */}
      <path d="M62 236c0-20 24-20 24 0s24 20 24 0-2-28 12-28" fill="none" strokeWidth="9" strokeOpacity=".5" />
      <Eyes points={[[122, 208]]} size={4} />
    </g>
    {/* Not found yet */}
    <path className={art.pulse} d="M190 206c0-16 22-16 22 0 0 10-11 9-11 22M201 238v4M298 206c0-16 22-16 22 0 0 10-11 9-11 22M309 238v4" strokeWidth="4" strokeOpacity=".4" />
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
  focusTimer: FocusTimer,
  twoCircuits: TwoCircuits,
  fixedBreaks: rhythm([[20, 72], [112, 72], [204, 72], [296, 84]]),
  flexibleBreaks: rhythm([[20, 50], [80, 120], [230, 50], [290, 90]]),
  ownBreaks: rhythm([[20, 104], [164, 56], [246, 134]]),
  betweenClasses: BetweenClasses,
  afterSchool: AfterSchool,
  beforeExams: BeforeExams,
};

export type IllustrationName = keyof typeof illustrations;
