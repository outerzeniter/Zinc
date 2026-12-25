import type { ReactNode } from 'react';
import { NotchFrame } from './NotchFrame';
import styles from './SiteFooter.module.css';

export type SiteFooterProps = { left?: ReactNode; right?: ReactNode };

export const SiteFooter = ({ left, right }: SiteFooterProps) => (
  <footer className={styles.root}>
    <NotchFrame edge="top" />
    <div className={styles.bar}>
      <div>{left}</div>
      <div>{right}</div>
    </div>
  </footer>
);
