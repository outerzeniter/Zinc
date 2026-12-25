import { useMemo } from 'react';
import { Animator, FrameBase, type FrameSettings } from '@arwes/react';
import { useReducedMotion } from './useReducedMotion';

const SLOPE = 14;
const DEPTH = 8;

type Edge = 'top' | 'bottom';
type Size = { width: number; height: number };

const notchWidth = (width: number): number => Math.min(180, width * 0.4);

/** The full-width line, stepping towards the bar's content in the middle. */
const linePoints = ({ width, height }: Size, edge: Edge): Array<[number, number]> => {
  // The header line sits on its bottom edge, the footer line on its top edge.
  const outer = edge === 'bottom' ? height - 1 : 1;
  const inner = edge === 'bottom' ? outer - DEPTH : outer + DEPTH;
  const left = (width - notchWidth(width)) / 2;
  const right = width - left;
  return [
    [0, outer],
    [left - SLOPE, outer],
    [left, inner],
    [right, inner],
    [right + SLOPE, outer],
    [width, outer],
  ];
};

const toPath = (points: Array<[number, number]>): string =>
  points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x},${y}`).join(' ');

const createSettings = (edge: Edge): FrameSettings => ({
  elements: [
    {
      name: 'bg',
      style: { fill: 'var(--color-bar)', strokeWidth: 0 },
      animated: ['fade'],
      path: (size) => {
        const y = edge === 'bottom' ? 0 : size.height;
        return `${toPath(linePoints(size, edge))} L ${size.width},${y} L 0,${y} Z`;
      },
    },
    {
      name: 'line',
      style: { fill: 'none', stroke: 'var(--color-line)', strokeWidth: '1' },
      animated: ['draw'],
      path: (size) => toPath(linePoints(size, edge)),
    },
    {
      name: 'accent',
      style: { fill: 'none', stroke: 'var(--color-heading)', strokeWidth: '2' },
      animated: ['draw'],
      path: (size) => {
        const [, , [left, y], [right]] = linePoints(size, edge);
        const inset = (right - left) * 0.3;
        return `M ${left + inset},${y} L ${right - inset},${y}`;
      },
    },
  ],
});

/** Notched line for a full-width bar. `edge` is the side the line runs along. */
export const NotchFrame = ({ edge }: { edge: Edge }) => {
  const reducedMotion = useReducedMotion();
  const settings = useMemo(() => createSettings(edge), [edge]);

  return (
    <Animator root disabled={reducedMotion} duration={{ enter: 0.8 }}>
      <FrameBase settings={settings} />
    </Animator>
  );
};
