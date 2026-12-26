import art from './art.module.css';

// Original line art for the codex and the roadmap, drawn in a 100 by 100 box.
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
  fuseSaber: (
    <>
      <path d="M43 60c-3-20 2-42 18-54 3 22-2 40-7 54z" />
      <path d="M37 60h23l5 7H37z" />
      <path d={GRIP} />
      <path d="M49 54c0-14 3-26 8-36" stroke={accent} />
    </>
  ),
  splitwire: (
    <>
      <path d="M38 60V14l8 9v37zM62 60V14l-8 9v37z" />
      <path d="M34 60h32v7H34z" />
      <path d={GRIP} />
      <path d="M50 20l-2 8 4 6-4 6 4 6-2 9" stroke={accent} />
    </>
  ),
  liveWire: (
    <>
      <path d="M48 36h4v58h-4z" />
      <path d="M50 4l10 17-10 17-10-17z" />
      <path d="M50 13v16M44 46h12M44 52h12" stroke={accent} />
    </>
  ),
  longProbe: (
    <>
      <path d="M48 34h4v60h-4z" />
      <path d="M50 2l5 34H45z" />
      <path d="M40 42h20M42 49h16M44 56h12" stroke={accent} />
    </>
  ),
  tridentNode: (
    <>
      <path d="M48 36h4v58h-4z" />
      <path d="M32 14v12c0 8 8 10 18 10s18-2 18-10V14M50 10v26" fill="none" />
      <path d="M32 6l4 5-4 5-4-5zM50 2l4 5-4 5-4-5zM68 6l4 5-4 5-4-5z" fill={accent} stroke={accent} />
    </>
  ),
  groundHammer: (
    <>
      <path d="M47 36h6v56h-6z" />
      <path d="M30 12h40l6 6v18H24V18z" />
      <path d="M34 24h32M34 30h32" stroke={accent} />
    </>
  ),
  pistonMaul: (
    <>
      <path d="M47 28h6v64h-6z" />
      <path d="M18 12h20v24H18zM38 18h20v12H38zM58 8h24v32H58z" />
      <path d="M66 15v18M74 15v18" stroke={accent} />
    </>
  ),
  lanternStaff: (
    <>
      <path d="M48 36h4v58h-4z" />
      <path d="M38 8h24v28H38z" />
      <path className={art.pulse} d="M50 13l7 9-7 9-7-9z" fill={accent} stroke={accent} />
    </>
  ),
  breaker: (
    <>
      <path d="M47 8h6v84h-6z" />
      <path d="M53 14c12-6 24-4 32 4-4 8-4 16 0 24-10 6-22 6-32 0z" />
      <path d="M78 18c-4 8-4 14 0 22" stroke={accent} />
    </>
  ),
  shortPin: (
    <>
      <path d="M50 16l6 40H44z" />
      <path d="M38 56h24v6H38zM46 62h8v20h-8z" />
      <path d="M50 30v20" stroke={accent} />
    </>
  ),
  twinShards: (
    <>
      <path d="M32 14l8 14-3 30h-10l-3-30zM27 58h10v24H27z" />
      <path d="M68 14l8 14-3 30H63l-3-30zM63 58h10v24H63z" />
      <path d="M32 26v26M68 26v26" stroke={accent} />
    </>
  ),
  solderKnife: (
    <>
      <path d="M43 58V32l14-16v42z" />
      <path d="M40 58h20v28H40z" />
      <path d="M57 16V6M40 66h20M40 74h20" stroke={accent} />
    </>
  ),
};

const ranged = {
  voltBow: (
    <>
      <path d="M58 8C22 24 22 76 58 92" fill="none" strokeWidth="5" />
      <path d="M58 8v84" stroke={accent} strokeWidth="1.5" />
      <path d="M12 50h74M12 50l10-6M12 50l10 6M78 50l8-6M78 50l8 6" />
    </>
  ),
  coilCrossbow: (
    <>
      <path d="M12 45h70l8 8v10H74l-6-8H12z" />
      <path d="M32 14c-16 12-16 60 0 72" fill="none" strokeWidth="4" />
      <path d="M32 14l30 36-30 36" stroke={accent} strokeWidth="1.5" fill="none" />
    </>
  ),
  relayBow: (
    <>
      <path d="M68 6L54 14 30 42v16l24 28 14 8" fill="none" strokeWidth="4" />
      <path d="M68 6v88" stroke={accent} strokeWidth="1.5" />
      <path d="M68 2l5 5-5 5-5-5zM68 88l5 5-5 5-5-5z" fill={accent} stroke={accent} />
      <path d="M24 42h10v16H24z" />
    </>
  ),
  sparkPistol: (
    <>
      <path d="M12 32h66l6 6v12H12z" />
      <path d="M56 50h18l6 30H62z" />
      <path d="M42 50c0 12 14 12 16 6" fill="none" />
      <path d="M20 41h36" stroke={accent} />
    </>
  ),
  railRifle: (
    <>
      <path d="M4 38h66v7H4zM4 53h44v6H4z" />
      <path d="M48 36h26l20 6v20l-20-8H48zM56 56h12l4 20H60z" />
      <path d="M12 49h32" stroke={accent} strokeDasharray="4 4" />
    </>
  ),
  capacitorCannon: (
    <>
      <path d="M8 28h46v36H8zM54 36h26l10 8v14H54zM60 58h12l4 20H64z" />
      <path d="M20 28v36M31 28v36M42 28v36" stroke={accent} />
    </>
  ),
};

// Armor and tools

const armor = {
  visorHelm: (
    <>
      <path d="M26 84V36l14-18h24l14 18v28L66 84z" />
      <path d="M44 46h34M44 52h34" stroke={accent} fill="none" />
    </>
  ),
  antennaHelm: (
    <>
      <path d="M30 84V44l12-14h16l12 14v40z" />
      <path d="M38 34L24 12M62 34l14-22" fill="none" />
      <path d="M40 54h20M24 10v2M76 10v2" stroke={accent} fill="none" />
    </>
  ),
  scoutHood: (
    <>
      <path d="M50 10c-26 8-32 38-32 74h64c0-36-6-66-32-74z" />
      <path d="M50 32c-14 4-18 20-16 40h32c2-20-2-36-16-40z" />
      <path d="M41 56h6M53 56h6" stroke={accent} fill="none" />
    </>
  ),
  platedVest: (
    <>
      <path d="M26 18l14 6h20l14-6 12 18-12 10v40H26V46L14 36z" />
      <path d="M26 74h48" fill="none" />
      <path d="M50 42l9 12-9 12-9-12z" stroke={accent} fill="none" />
    </>
  ),
  coilHarness: (
    <>
      <path d="M22 42h56v28H22z" />
      <path d="M34 42V14M66 42V14M34 70v16M66 70v16" fill="none" strokeWidth="5" />
      <path d="M28 56h8l5-8 8 16 8-16 5 8h10" stroke={accent} fill="none" />
    </>
  ),
  fiberCloak: (
    <>
      <path d="M38 14h24l22 74-17-7-17 7-17-7-17 7z" />
      <path d="M44 40l-8 36M56 40l8 36M50 40v42" fill="none" />
      <path d="M38 14l12 14 12-14" stroke={accent} fill="none" />
    </>
  ),
  gripGlove: (
    <>
      <path d="M34 88V56L22 42l8-7 10 9V20h9v20h3V14h9v26h3V20h9v40l-6 14v14z" />
      <path d="M34 78h33" stroke={accent} fill="none" />
    </>
  ),
  knuckleGuard: (
    <>
      <path d="M20 42h60v26l-9 12H29l-9-12z" />
      <path d="M22 42V28h12v14zM37 42V22h12v20zM52 42V22h12v20zM67 42V28h12v14z" />
      <path d="M30 58h40" stroke={accent} fill="none" />
    </>
  ),
  wristCoil: (
    <>
      <path d="M32 20h36l6 60H26z" />
      <path d="M31 34h38M30 46h40M29 58h42M28 70h44" stroke={accent} fill="none" />
    </>
  ),
  groundBoots: (
    <>
      <path d="M34 12h26v44l24 12v20H30V58z" />
      <path d="M30 78h54M36 26h22" stroke={accent} fill="none" />
    </>
  ),
  springBoots: (
    <>
      <path d="M36 10h24v34l22 10v12H32V46z" />
      <path d="M40 66l14 5-14 5 14 5-14 6M64 66l14 5-14 5 14 5-14 6" stroke={accent} fill="none" />
    </>
  ),
  quietBoots: (
    <>
      <path d="M42 22h20v36l24 12v14H36V60z" />
      <path d="M12 44h16M18 58h10M10 72h18" stroke={accent} fill="none" />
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
  repairDrone: (
    <>
      <path d="M50 22l24 14v28L50 78 26 64V36z" />
      <path d="M28 66L16 82M72 66l12 16" fill="none" />
      <path d="M50 38v24M38 50h24" stroke={accent} fill="none" />
    </>
  ),
  decoyDrone: (
    <>
      <path d="M34 32h32v28H34z" />
      <path d="M42 60v12M58 60v12M34 72h32" fill="none" />
      <path d="M22 20h56v62H22z" fill="none" strokeDasharray="4 6" />
      <path d="M42 46h4M54 46h4" stroke={accent} fill="none" />
    </>
  ),
  pulseShield: (
    <>
      <path d="M50 10l32 12v26c0 20-14 32-32 42-18-10-32-22-32-42V22z" />
      <path d="M28 48h12l5-14 10 28 5-14h12" stroke={accent} fill="none" />
    </>
  ),
  wallPanel: (
    <>
      <path d="M20 14h60v72H20z" />
      <path d="M20 38h60M20 62h60" fill="none" />
      <path d="M36 14v24M64 14v24M50 38v24M36 62v24M64 62v24" stroke={accent} fill="none" />
    </>
  ),
  bubbleField: (
    <>
      <path d="M50 12a38 38 0 100 76 38 38 0 100-76" />
      <path d="M50 24a26 26 0 100 52 26 26 0 100-52" fill="none" strokeDasharray="4 6" />
      <path d="M50 38l10 12-10 12-10-12z" stroke={accent} fill="none" />
    </>
  ),
  wallScanner: (
    <>
      <path d="M14 24h72v42H14z" />
      <path d="M40 66h20l4 20H36z" />
      <path d="M22 46h12l6-13 10 25 7-12h21" stroke={accent} fill="none" />
    </>
  ),
  lootFinder: (
    <>
      <path d="M50 14a36 36 0 100 72 36 36 0 100-72" />
      <path d="M50 32a18 18 0 100 36 18 18 0 100-36" fill="none" />
      <circle cx="36" cy="38" r="3" fill={accent} stroke={accent} />
      <path d="M50 50l24-24" stroke={accent} fill="none" />
    </>
  ),
  keyReader: (
    <>
      <path d="M26 10h48v80H26z" />
      <path d="M36 56h6M47 56h6M58 56h6M36 68h6M47 68h6M58 68h6M36 80h6M47 80h6M58 80h6" fill="none" />
      <path d="M34 20h32v24H34z" stroke={accent} fill="none" />
    </>
  ),
  snareMine: (
    <>
      <path d="M24 64l10-20h32l10 20zM14 64h72v14H14z" />
      <path d="M50 30v14M38 34l4 8M62 34l-4 8" stroke={accent} fill="none" />
    </>
  ),
  shockTile: (
    <>
      <path d="M50 22l40 22-40 22-40-22z" />
      <path d="M10 44v12l40 22 40-22V44" fill="none" />
      <path d="M56 32L42 46h14L44 58" stroke={accent} fill="none" />
    </>
  ),
  foamCanister: (
    <>
      <path d="M34 30h32v58H34z" />
      <path d="M42 16h16v14H42z" />
      <path d="M58 20h16v8" fill="none" />
      <path d="M34 48h32M34 66h32" stroke={accent} fill="none" />
    </>
  ),
};

// Items that arrive with later releases, on the roadmap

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

const upright = { ...ranged, ...armor, ...tools, ...later };

type TiltedName = keyof typeof tilted;
export type ItemName = TiltedName | keyof typeof upright;

const isTilted = (name: ItemName): name is TiltedName => name in tilted;

/** One item from the codex or the roadmap. Decorative: name it in text beside it. */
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
