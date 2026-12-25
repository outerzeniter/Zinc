import { useState } from 'react';
import Link from 'next/link';
import { CIRCUIT_STEPS, CircuitMap, ROOM_COUNT } from '@/components/circuit/CircuitMap';
import { CutButton, GlowHeading } from '@/ui';
import { circuitContent } from './content';
import styles from './Circuit.module.css';

/** Lets visitors click through the planned loop: study, open, fight, upgrade. */
export function Circuit() {
  const [progress, setProgress] = useState({ room: 0, step: 0 });
  const { headline, intro, steps, finish, note, more } = circuitContent;
  const { room, step } = progress;
  const lastStep = step === CIRCUIT_STEPS.length - 1;
  const finished = lastStep && room === ROOM_COUNT - 1;
  const current = { ...steps[CIRCUIT_STEPS[step]], ...(finished && finish) };

  const advance = () =>
    setProgress(
      finished ? { room: 0, step: 0 } : lastStep ? { room: room + 1, step: 0 } : { room, step: step + 1 },
    );

  return (
    <section id="circuit" className={styles.section}>
      <GlowHeading as="h2">{headline}</GlowHeading>
      <p className={styles.intro}>{intro}</p>

      <div className={styles.layout}>
        <CircuitMap room={finished ? ROOM_COUNT : room} step={CIRCUIT_STEPS[step]} />
        <div className={styles.console}>
          <ol className={styles.steps}>
            {CIRCUIT_STEPS.map((name, index) => (
              <li key={name} aria-current={index === step ? 'step' : undefined}>
                {steps[name].label}
              </li>
            ))}
          </ol>
          <div className={styles.status} aria-live="polite">
            <p className={styles.where}>
              Room {room + 1} of {ROOM_COUNT}
              {room === ROOM_COUNT - 1 && ', the boss'} <span aria-hidden="true">/</span> {current.time}
            </p>
            <GlowHeading as="h3" className={styles.title}>
              {current.title}
            </GlowHeading>
            <p>{current.text}</p>
          </div>
          <CutButton onClick={advance}>{current.action}</CutButton>
          <p className={styles.note}>
            {note} <Link href={more.href}>{more.label}</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
