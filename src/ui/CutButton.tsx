import type { ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';
import { Animator, FrameOctagon } from '@arwes/react';
import { useReducedMotion } from './useReducedMotion';
import styles from './CutButton.module.css';

type CommonProps = {
  /** `primary` is filled, `secondary` is outline only. */
  variant?: 'primary' | 'secondary';
  /** Shown after the label. Decorative. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps & { href: string };
type ActionProps = CommonProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    keyof CommonProps
  >;

export type CutButtonProps = LinkProps | ActionProps;

/** Cut-corner button. Renders a link when given `href`, a button otherwise. */
export const CutButton = ({
  variant = 'primary',
  icon,
  className = '',
  children,
  ...rest
}: CutButtonProps) => {
  const reducedMotion = useReducedMotion();
  const classes = `${styles.root} ${styles[variant]} ${className}`.trim();

  const content = (
    <>
      <Animator root disabled={reducedMotion} duration={{ enter: 0.6 }}>
        <FrameOctagon leftBottom={false} rightTop={false} squareSize={10} />
      </Animator>
      <span className={styles.content}>
        {children}
        {icon && <span aria-hidden="true">{icon}</span>}
      </span>
    </>
  );

  if (rest.href !== undefined) {
    return (
      <Link href={rest.href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" {...rest} className={classes}>
      {content}
    </button>
  );
};
