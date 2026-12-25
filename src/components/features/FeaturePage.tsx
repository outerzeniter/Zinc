import Link from 'next/link';
import type { Feature, FeatureSection } from '@/content/features';
import { GlowHeading, Reveal, RevealItem, useReducedMotion } from '@/ui';
import { illustrations } from './illustrations';
import styles from './FeaturePage.module.css';

function Paragraphs({ items }: { items: string[] }) {
  return items.map((text, index) => <p key={index}>{text}</p>);
}

function Section({ section }: { section: FeatureSection }) {
  const still = useReducedMotion();
  const Illustration = illustrations[section.illustration];
  const illustration = (
    <RevealItem disabled={still} className={styles.illustration}>
      <Illustration />
    </RevealItem>
  );

  return (
    <section id={section.id} className={styles.section}>
      <Reveal disabled={still} className={styles.reveal}>
        <RevealItem disabled={still} className={styles.heading}>
          <GlowHeading as="h2">{section.heading}</GlowHeading>
        </RevealItem>
        {section.layout === 'split' ? (
          <div className={styles.split} data-side={section.illustrationSide ?? 'left'}>
            {illustration}
            <RevealItem disabled={still} className={styles.body}>
              <Paragraphs items={section.body} />
            </RevealItem>
          </div>
        ) : (
          <>
            {illustration}
            <div className={styles.columns}>
              {section.columns.map((column) => (
                <RevealItem key={column.title} disabled={still} className={styles.column}>
                  <h3>{column.title}</h3>
                  <Paragraphs items={column.body} />
                </RevealItem>
              ))}
            </div>
          </>
        )}
      </Reveal>
    </section>
  );
}

function Arrow({ to, label, children }: { to?: Feature; label: string; children: string }) {
  if (!to) {
    return <span className={styles.arrow} aria-hidden="true">{children}</span>;
  }
  return (
    <Link className={styles.arrow} href={`/features/${to.slug}/`} aria-label={`${label}: ${to.title}`}>
      {children}
    </Link>
  );
}

export interface FeaturePageProps {
  feature: Feature;
  /** Every feature in display order, for the tab bar and the arrows. */
  features: Feature[];
}

export function FeaturePage({ feature, features }: FeaturePageProps) {
  const index = features.findIndex(({ slug }) => slug === feature.slug);

  return (
    <div className={styles.root}>
      <header>
        <div className={styles.titleBar}>
          <div className={styles.title}>
            <span className={styles.crumb}>Features</span>
            <span className={styles.slash} aria-hidden="true">/</span>
            <h1>{feature.title}</h1>
          </div>
          <svg className={styles.slant} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M0 19.5L20 .5" />
          </svg>
          <span className={styles.rule} />
        </div>
        <p className={styles.intro}>{feature.intro}</p>
      </header>

      {feature.sections.map((section) => (
        <Section key={section.id} section={section} />
      ))}

      <nav className={styles.nav} aria-label="Features">
        <Arrow to={features[index - 1]} label="Previous">«</Arrow>
        <ul className={styles.tabs}>
          {features.map(({ slug, title }) => (
            <li key={slug}>
              <Link
                className={styles.tab}
                href={`/features/${slug}/`}
                aria-current={slug === feature.slug ? 'page' : undefined}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <Arrow to={features[index + 1]} label="Next">»</Arrow>
      </nav>
    </div>
  );
}
