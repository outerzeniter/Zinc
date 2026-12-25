import { Animator, Dots } from '@arwes/react';
import { FallingCode } from './FallingCode';
import { useReducedMotion } from './useReducedMotion';
import styles from './SiteBackground.module.css';

/** Fixed, full-page backdrop: soft glow, dot grid and falling code. */
export const SiteBackground = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className={styles.root} aria-hidden="true">
      <FallingCode />
      <Animator root disabled={reducedMotion} duration={{ enter: 1.2 }}>
        <Dots color="hsl(125 80% 45% / 0.28)" type="circle" size={1} distance={44} origin="top" />
      </Animator>
    </div>
  );
};
