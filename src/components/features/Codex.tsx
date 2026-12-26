import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { CodexSection } from '@/content/codex';
import { GlowHeading, Panel } from '@/ui';
import { Item } from './items';
import art from './art.module.css';
import styles from './Codex.module.css';

/** The item codex: a tab per section, and a framed page per class. Items blink out of step. */
export function Codex({ sections }: { sections: CodexSection[] }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { body, classes } = sections[open];

  // Open the section named in the link that led here.
  useEffect(() => {
    const openLinked = () => {
      const linked = sections.findIndex((section) => `#${section.id}` === window.location.hash);
      if (linked !== -1) setOpen(linked);
    };
    openLinked();
    window.addEventListener('hashchange', openLinked);
    return () => window.removeEventListener('hashchange', openLinked);
  }, [sections]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = sections.length - 1;
    const next = {
      ArrowRight: open === last ? 0 : open + 1,
      ArrowLeft: open === 0 ? last : open - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setOpen(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div className={styles.tabs} role="tablist" aria-label="Codex sections" onKeyDown={onKeyDown}>
        {sections.map(({ id: sectionId, title }, index) => (
          <button
            key={title}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={sectionId}
            aria-selected={index === open}
            aria-controls={`${id}-panel`}
            tabIndex={index === open ? 0 : -1}
            onClick={() => setOpen(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={sections[open].id} tabIndex={0}>
        <p className={styles.body}>{body}</p>
        <ul className={styles.classes}>
          {classes.map(({ title, body: text, items }, classIndex) => (
            <li key={title}>
              <Panel>
                <GlowHeading as="h3" className={styles.title}>
                  {title}
                </GlowHeading>
                <p>{text}</p>
                <ul className={styles.items}>
                  {items.map(({ name, art: drawing }, index) => (
                    <li key={name}>
                      <div
                        className={`${styles.cell} ${art.blink}`}
                        style={{ '--delay': `${-(classIndex * 0.7 + index * 0.8)}s` } as CSSProperties}
                      >
                        <Item name={drawing} />
                      </div>
                      {name}
                    </li>
                  ))}
                  <li className={styles.unknown}>
                    <div className={styles.cell} aria-hidden="true">
                      <span className={art.pulse}>?</span>
                    </div>
                    Not found
                  </li>
                </ul>
              </Panel>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
