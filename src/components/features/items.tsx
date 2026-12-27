import art from './art.module.css';

// Original line art for the roadmap, drawn in a 100 by 100 box.
const accent = 'var(--color-accent)';
const GRIP = 'M46 68h8v20h-8z';

// Weapons

/** Drawn point up, then tilted. */
const tilted = {
  arcBlade: (
    <>
      <path d="M43 60V22l7-16 7 16v38z" />
      <path d="M33 60h34v7H33z" />
      <path d={GRIP} />
      <path d="M50 18v36" stroke={accent} />
    </>
  ),
  lanternStaff: (
    <>
      <path d="M48 36h4v58h-4z" />
      <path d="M38 8h24v28H38z" />
      <path className={art.pulse} d="M50 13l7 9-7 9-7-9z" fill={accent} stroke={accent} />
    </>
  ),
};

// Armor and tools

const armor = {
  platedVest: (
    <>
      <path d="M26 18l14 6h20l14-6 12 18-12 10v40H26V46L14 36z" />
      <path d="M26 74h48" fill="none" />
      <path d="M50 42l9 12-9 12-9-12z" stroke={accent} fill="none" />
    </>
  ),
};

const tools = {
  scoutDrone: (
    <>
      <path d="M36 40h28l10 13-10 13H36L26 53z" />
      <path d="M30 45L16 32M70 45l14-13M6 32h20M74 32h20" fill="none" />
      <path d="M50 47a6 6 0 100 12 6 6 0 100-12" stroke={accent} fill="none" />
    </>
  ),
};

// Items of the other Circuits

const later = {
  frostFlail: (
    <>
      <path d="M12 82l36-44 8 6-36 44z" />
      <path d="M54 40c2-18 12-24 18-14" fill="none" strokeDasharray="4 3" />
      <path d="M74 24l5 7 9 1-3 9 5 7-9 2-3 9-7-6-9 2 1-9-6-7 9-3z" />
      <path d="M74 42v-6M74 42l5 4M74 42l-5 4" stroke={accent} fill="none" />
    </>
  ),
  coolantTank: (
    <>
      <path d="M26 24h20v58H26zM54 24h20v58H54z" />
      <path d="M36 24V12h28v12" fill="none" />
      <path d="M30 54h12M30 62h12M30 70h12M58 42h12M58 52h12M58 62h12M58 70h12" stroke={accent} fill="none" />
    </>
  ),
  iceDrone: (
    <>
      <path d="M50 22l26 28-26 28-26-28z" />
      <path d="M34 38L20 24M66 38l14-14M10 24h20M70 24h20" fill="none" />
      <path d="M50 36v28M38 43l24 14M62 43L38 57" stroke={accent} fill="none" />
    </>
  ),
  linkBanner: (
    <>
      <path d="M32 12h48L68 29l12 17H32z" />
      <path d="M30 8v84" fill="none" strokeWidth="4" />
      <path d="M42 29h18" stroke={accent} fill="none" />
    </>
  ),
  relayShield: (
    <>
      <path d="M50 10l35 20v40L50 90 15 70V30z" />
      <circle cx="50" cy="28" r="3" fill={accent} stroke={accent} />
      <circle cx="69" cy="61" r="3" fill={accent} stroke={accent} />
      <circle cx="31" cy="61" r="3" fill={accent} stroke={accent} />
      <path d="M50 50V28M50 50l19 11M50 50L31 61" stroke={accent} fill="none" />
    </>
  ),
  signalHorn: (
    <>
      <path d="M12 42h20l36-20v56L32 58H12z" />
      <path d="M76 38c5 7 5 17 0 24M84 30c10 12 10 28 0 40" stroke={accent} fill="none" />
    </>
  ),
  thornWhip: (
    <>
      <path d="M12 76l12-6 8 14-12 6z" />
      <path d="M28 76c40 0 48-24 28-32S28 24 72 12" fill="none" strokeWidth="4" />
      <path d="M44 72l2-9M60 66l9 4M66 48l9-3M52 36l-6-7M40 24l-9-1M56 16l2-8" stroke={accent} fill="none" />
    </>
  ),
  barkPlate: (
    <>
      <path d="M26 18l14 6h20l14-6 12 18-12 10v40H26V46L14 36z" />
      <path d="M50 80V42M50 66L37 54M50 58l13-12M50 48l-8-8" stroke={accent} fill="none" />
    </>
  ),
  seedTrap: (
    <>
      <path d="M50 16c20 14 24 42 0 62-24-20-20-48 0-62z" />
      <path d="M16 88h68M32 88c0-8 8-10 18-10s18 2 18 10" fill="none" />
      <path d="M50 78V40M50 60l-9-9M50 54l9-9" stroke={accent} fill="none" />
    </>
  ),
  shadowBoots: (
    <>
      <path d="M40 14h22v42l24 12v18H36V58z" />
      <path d="M30 20h-8M26 36H14M28 52H10M26 68H16M28 84H12" fill="none" strokeDasharray="3 4" />
      <path d="M46 26h10M46 34h10" stroke={accent} fill="none" />
    </>
  ),
  echoScanner: (
    <>
      <path d="M32 42h36v46H32z" />
      <path d="M40 54h20v14H40zM42 78h4M54 78h4" fill="none" />
      <path d="M36 32c8-7 20-7 28 0M28 22c13-11 31-11 44 0" stroke={accent} fill="none" />
    </>
  ),
};

const upright = { ...armor, ...tools, ...later };

type TiltedName = keyof typeof tilted;
export type ItemName = TiltedName | keyof typeof upright;

const isTilted = (name: ItemName): name is TiltedName => name in tilted;

/** One item of the roadmap. Decorative: name it in text beside it. */
export function Item({ name }: { name: ItemName }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      fillOpacity=".14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {isTilted(name) ? <g transform="rotate(45 50 50)">{tilted[name]}</g> : upright[name]}
    </svg>
  );
}
