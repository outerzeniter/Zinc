import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';
import styles from './SiteBackground.module.css';

const GLYPHS = '01<>/\\{}[]=+*:;#$&|~ABCDEF23456789';
const CELL = 14;
const FRAME_MS = 70;
const TRAIL = 22;
/** Share of columns that carry a trail. Low, so text on top stays readable. */
const DENSITY = 0.22;

type Drop = { x: number; head: number; speed: number; length: number; glyphs: string[] };

const randomGlyph = (): string => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

const createDrop = (x: number, rows: number, anywhere: boolean): Drop => {
  const length = Math.round(TRAIL * (0.5 + Math.random()));
  return {
    x,
    head: anywhere ? Math.random() * (rows + length) : -Math.random() * rows * 0.5,
    speed: 0.15 + Math.random() * 0.45,
    length,
    glyphs: Array.from({ length }, randomGlyph),
  };
};

/** Falling code. Holds one still frame when the visitor prefers reduced motion. */
export const FallingCode = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let rows = 0;
    let drops: Drop[] = [];
    let frame = 0;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const drop of drops) {
        const head = Math.floor(drop.head);
        for (let i = 0; i < drop.length; i++) {
          const row = head - i;
          if (row < 0 || row > rows) continue;
          ctx.globalAlpha = i === 0 ? 0.6 : 0.32 * (1 - i / drop.length);
          ctx.fillText(drop.glyphs[row % drop.length], drop.x, row * CELL);
        }
      }
    };

    const resize = () => {
      if (canvas.clientWidth === width && canvas.clientHeight === height) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      rows = Math.ceil(height / CELL);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${CELL - 3}px ui-monospace, Menlo, Consolas, monospace`;
      ctx.textBaseline = 'top';
      ctx.fillStyle = getComputedStyle(canvas).color;
      drops = [];
      for (let x = 0; x < width; x += CELL) {
        if (Math.random() < DENSITY) drops.push(createDrop(x, rows, true));
      }
      draw();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      last = now;
      drops = drops.map((drop) => {
        drop.head += drop.speed;
        if (Math.random() < 0.1) {
          drop.glyphs[Math.floor(Math.random() * drop.length)] = randomGlyph();
        }
        return drop.head - drop.length > rows ? createDrop(drop.x, rows, false) : drop;
      });
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    // Browsers already pause requestAnimationFrame in hidden tabs.
    if (!reducedMotion) frame = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className={styles.code} />;
};
