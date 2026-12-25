import { Animator, FrameCorners } from '@arwes/react';
import type { ReactNode } from 'react';
import { useReducedMotion } from './useReducedMotion';
import styles from './Panel.module.css';

export interface PanelProps {
  children: ReactNode;
}

/** A content box with an animated sci-fi frame drawn behind it. */
export function Panel({ children }: PanelProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={styles.root}>
      <Animator disabled={reducedMotion}>
        <FrameCorners className={styles.frame} strokeWidth={2} />
      </Animator>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
