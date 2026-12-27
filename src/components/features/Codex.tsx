import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { GameArt } from '@/components/GameArt';
import type { CodexSection } from '@/content/codex';
import { GlowHeading, Panel } from '@/ui';
import styles from './Codex.module.css';

/** The item codex: a tab per section, and a framed page per class. */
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
          {classes.map(({ title, body: text, items }) => (
            <li key={title}>
              <Panel>
                <GlowHeading as="h3" className={styles.title}>
                  {title}
                </GlowHeading>
                <p>{text}</p>
                <ul className={styles.items}>
                  {items.map(({ name, text: story, evolved, art: drawing }) => (
                    <li key={name} title={story} data-evolved={evolved || undefined}>
                      <div className={styles.cell}>
                        <GameArt art={drawing} />
                      </div>
                      {name}
                    </li>
                  ))}
                </ul>
              </Panel>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
