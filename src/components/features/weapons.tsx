import type { ReactElement } from 'react';

// Original line art, drawn in a 100 by 100 box. Accent parts glow.
const accent = 'var(--color-accent)';
const GRIP = 'M46 68h8v20h-8z';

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

const upright = {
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

type TiltedName = keyof typeof tilted;
export type WeaponName = TiltedName | keyof typeof upright;

const isTilted = (name: WeaponName): name is TiltedName => name in tilted;

export function Weapon({ name }: { name: WeaponName }) {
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
