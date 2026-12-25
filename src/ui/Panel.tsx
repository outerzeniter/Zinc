import { Animator, FrameCorners } from '@arwes/react';
import type { ReactNode } from 'react';
import styles from './Panel.module.css';

export interface PanelProps {
  children: ReactNode;
}

/** A content box with an animated sci-fi frame drawn behind it. */
export function Panel({ children }: PanelProps) {
  return (
    <div className={styles.root}>
      <Animator>
        <FrameCorners className={styles.frame} strokeWidth={2} />
      </Animator>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
