import type { StaticImageData } from 'next/image';
import { GlowHeading } from '@/ui';
import styles from './Shots.module.css';

export interface Shot {
  image: StaticImageData;
  /** What the picture shows, for people who can't see it. */
  alt: string;
  title: string;
  text: string;
}

/** Pictures of the game on a phone, each with a few words under it. */
export function Shots({ shots }: { shots: Shot[] }) {
  return (
    <ul className={styles.shots}>
      {shots.map(({ image, alt, title, text }) => (
        <li key={title}>
          <img src={image.src} width={image.width} height={image.height} alt={alt} loading="lazy" />
          <GlowHeading as="h3" className={styles.title}>
            {title}
          </GlowHeading>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}
