import type { ReactNode } from 'react';
import { SiteBackground } from './SiteBackground';
import { SiteFooter, type SiteFooterProps } from './SiteFooter';
import { SiteHeader, type SiteHeaderProps } from './SiteHeader';
import styles from './SiteShell.module.css';

export type SiteShellProps = {
  header: SiteHeaderProps;
  footer?: SiteFooterProps;
  children: ReactNode;
};

/** Background, header, page content and footer in one wrapper. */
export const SiteShell = ({ header, footer, children }: SiteShellProps) => (
  <div className={styles.root}>
    <SiteBackground />
    <SiteHeader {...header} />
    <main className={styles.main}>{children}</main>
    <SiteFooter {...footer} />
  </div>
);
