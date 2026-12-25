import type { ReactNode } from 'react';
import styles from './GlowHeading.module.css';

export type GlowHeadingProps = {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  children: ReactNode;
};

/** Glowing display headline. Sizes follow the heading level. */
export const GlowHeading = ({ as: Tag = 'h1', className = '', children }: GlowHeadingProps) => (
  <Tag className={`${styles.root} ${className}`.trim()}>{children}</Tag>
);
