import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { NotchFrame } from './NotchFrame';
import styles from './SiteHeader.module.css';

export type NavLink = { label: string; href: string };

export type SiteHeaderProps = {
  /** Site name or logo. Links to the home page. */
  brand: ReactNode;
  links?: NavLink[];
  /** `href` of the page being shown, to highlight its link. */
  current?: string;
  /** Extra controls on the right, such as social links. */
  actions?: ReactNode;
};

export const SiteHeader = ({ brand, links = [], current, actions }: SiteHeaderProps) => {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.root}>
      <NotchFrame edge="bottom" />
      <div className={styles.bar}>
        <Link className={styles.brand} href="/">
          {brand}
        </Link>
        {links.length > 0 && (
          <>
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? 'Close' : 'Menu'}
            </button>
            <nav id="site-nav" className={styles.nav} data-open={open} aria-label="Main">
              {links.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={href === current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </>
        )}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </header>
  );
};
