import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { GameArt } from '@/components/GameArt';
import { Shots } from '@/components/Shots';
import type { Feature, FeatureSection } from '@/content/features';
import { GlowHeading, Panel, Reveal, RevealItem, useReducedMotion } from '@/ui';
import { illustrations, type IllustrationName } from './illustrations';
import { Codex } from './Codex';
import { SessionClasses } from './SessionClasses';
import art from './art.module.css';
import styles from './FeaturePage.module.css';

function Paragraphs({ items }: { items: string[] }) {
  return items.map((text, index) => <p key={index}>{text}</p>);
}

function Illustration({ name }: { name: IllustrationName }) {
  const still = useReducedMotion();
  const Drawing = illustrations[name];
  return (
    <RevealItem disabled={still} className={styles.illustration}>
      <Drawing />
    </RevealItem>
  );
}

function SectionContent({ section }: { section: FeatureSection }) {
  const still = useReducedMotion();

  switch (section.layout) {
    case 'split':
      return (
        <div className={styles.split} data-side={section.illustrationSide ?? 'left'}>
          <Illustration name={section.illustration} />
          <RevealItem disabled={still} className={styles.body}>
            <Paragraphs items={section.body} />
            {section.steps && (
              <ol className={styles.steps}>
                {section.steps.map(({ title, body }) => (
                  <li key={title}>
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </RevealItem>
        </div>
      );
    case 'columns':
      return (
        <>
          <Illustration name={section.illustration} />
          <div className={styles.columns}>
            {section.columns.map((column) => (
              <RevealItem key={column.title} disabled={still} className={styles.column}>
                <h3>{column.title}</h3>
                <Paragraphs items={column.body} />
              </RevealItem>
            ))}
          </div>
        </>
      );
    case 'cards':
      return (
        <div className={styles.cards}>
          {section.cards.map(({ title, tag, body, illustration }) => {
            const Drawing = illustrations[illustration];
            return (
              <RevealItem key={title} disabled={still} className={styles.card}>
                <Panel>
                  <div className={styles.cardArt}>
                    <Drawing />
                  </div>
                  <GlowHeading as="h3" className={styles.cardTitle}>
                    {title}
                  </GlowHeading>
                  {tag && <p className={styles.tag}>{tag}</p>}
                  <p>{body}</p>
                </Panel>
              </RevealItem>
            );
          })}
        </div>
      );
    case 'sessionClasses':
      return (
        <RevealItem disabled={still}>
          <SessionClasses classes={section.classes} />
        </RevealItem>
      );
    case 'gear':
      return (
        <div className={styles.cards}>
          {section.gear.map(({ title, body, item, more }) => (
            <RevealItem key={title} disabled={still} className={styles.card}>
              <Panel>
                <figure className={styles.gear}>
                  <div className={`${styles.gearArt} ${art.float}`}>
                    <GameArt art={item.art} />
                  </div>
                  <figcaption>{item.name}</figcaption>
                </figure>
                <GlowHeading as="h3" className={styles.cardTitle}>
                  {title}
                </GlowHeading>
                <p>{body}</p>
                {more && (
                  <p className={styles.more}>
                    <Link href={more.href}>{more.label}</Link>
                  </p>
                )}
              </Panel>
            </RevealItem>
          ))}
        </div>
      );
    case 'picture':
      return (
        <RevealItem disabled={still}>
          <img
            className={styles.picture}
            src={section.image.src}
            width={section.image.width}
            height={section.image.height}
            alt={section.alt}
            loading="lazy"
          />
        </RevealItem>
      );
    case 'shots':
      return (
        <RevealItem disabled={still}>
          <Shots shots={section.shots} />
        </RevealItem>
      );
    case 'codex':
      return (
        <RevealItem disabled={still}>
          <Codex sections={section.sections} />
        </RevealItem>
      );
  }
}

function Section({ section }: { section: FeatureSection }) {
  const still = useReducedMotion();

  return (
    <section id={section.id} className={styles.section}>
      <Reveal disabled={still} className={styles.reveal}>
        <RevealItem disabled={still} className={styles.heading}>
          <GlowHeading as="h2">{section.heading}</GlowHeading>
          {section.lead && <p className={styles.lead}>{section.lead}</p>}
        </RevealItem>
        <SectionContent section={section} />
        {section.source && (
          <RevealItem disabled={still} className={styles.source}>
            Source: <a href={section.source.href}>{section.source.label}</a>
          </RevealItem>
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
  const tabs = useRef<HTMLUListElement>(null);

  // On narrow screens the tab bar scrolls sideways, so bring the current tab into view.
  useEffect(() => {
    const list = tabs.current;
    const current = list?.querySelector<HTMLElement>('[aria-current]');
    if (!list || !current) return;
    const listBox = list.getBoundingClientRect();
    const box = current.getBoundingClientRect();
    list.scrollLeft += box.left - listBox.left - (listBox.width - box.width) / 2;
  }, []);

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
        <ul ref={tabs} className={styles.tabs}>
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
