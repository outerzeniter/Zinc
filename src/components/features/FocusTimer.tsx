import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/ui';
import art from './art.module.css';

const accent = 'var(--color-accent)';
const SESSION = 25 * 60;
/** A whole session plays in ten seconds, then the door stays open for three. */
const PLAY_MS = 10_000;
const OPEN_MS = 3_000;
/** What shows on first load, and all the time with reduced motion. */
const STILL = 0.6;

/** A sped-up session: the clock runs down while the door behind it charges, then opens. */
export function FocusTimer() {
  const ref = useRef<SVGSVGElement>(null);
  const [progress, setProgress] = useState(STILL);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) {
      setProgress(STILL);
      return;
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    let elapsed = STILL * PLAY_MS;
    // Only runs while it is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        elapsed = (elapsed + 100) % (PLAY_MS + OPEN_MS);
        setProgress(Math.min(elapsed / PLAY_MS, 1));
      }, 100);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [reducedMotion]);

  const open = progress === 1;
  const left = Math.round(SESSION * (1 - progress));
  const clock = [Math.floor(left / 60), left % 60].map((part) => String(part).padStart(2, '0')).join(':');
  const doorHeight = 116 * progress;

  return (
    <svg
      ref={ref}
      viewBox="0 0 400 320"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      focusable="false"
    >
      <circle className={art.spin} cx="200" cy="146" r="138" strokeOpacity=".4" strokeWidth="8" strokeDasharray="2 12.45" />
      <circle cx="200" cy="146" r="120" strokeOpacity=".2" strokeWidth="8" />
      <circle
        cx="200"
        cy="146"
        r="120"
        pathLength="100"
        stroke={accent}
        strokeWidth="8"
        strokeDasharray={`${progress * 100} 100`}
        transform="rotate(-90 200 146)"
      />

      {/* The door, filling with charge from the floor up */}
      <path d="M156 204V108l20-20h48l20 20v96z" fill={open ? accent : 'currentColor'} fillOpacity={open ? 0.25 : 0.06} />
      {open ? (
        <path className={art.pulse} d="M182 204v-82l10-10h16l10 10v82z" fill={accent} stroke={accent} fillOpacity=".7" />
      ) : (
        <>
          <clipPath id="focus-timer-door">
            <path d="M156 204V108l20-20h48l20 20v96z" />
          </clipPath>
          <path
            d={`M156 204v-${doorHeight}h88v${doorHeight}z`}
            fill="currentColor"
            fillOpacity=".3"
            stroke="none"
            clipPath="url(#focus-timer-door)"
          />
          <path d="M200 88v116" strokeOpacity=".6" />
          <path d="M186 146h28v22h-28zM191 146v-8a9 9 0 0118 0v8" fill="var(--color-bg)" />
        </>
      )}

      <text
        x="200"
        y="238"
        textAnchor="middle"
        fill={accent}
        stroke="none"
        style={{ font: '700 26px var(--font-heading)', fontVariantNumeric: 'tabular-nums' }}
      >
        {open ? 'OPEN' : clock}
      </text>
    </svg>
  );
}
