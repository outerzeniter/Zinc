import type { CSSProperties, ReactNode } from 'react';
import styles from './GameArt.module.css';

/** A picture from the game, drawn with characters. */
export interface TextArt {
  picture: string;
  /** Characters with a color of their own, by that color. The rest take the color of the text around it. */
  colors?: Record<string, string>;
}

/** Fills its parent, which needs a size. Decorative: name it in text beside it. */
export function GameArt({ art: { picture, colors = {} } }: { art: TextArt }) {
  const lines = picture.split('\n');
  const size = { '--columns': Math.max(...lines.map(({ length }) => length)), '--rows': lines.length } as CSSProperties;

  return (
    <div className={styles.box} style={size} aria-hidden="true">
      <pre>{colorize(picture, Object.entries(colors))}</pre>
    </div>
  );
}

function colorize(picture: string, colors: [string, string][]): ReactNode[] {
  const pieces: { text: string; color?: string }[] = [];
  for (const character of picture) {
    const color = colors.find(([, characters]) => characters.includes(character))?.[0];
    const last = pieces.at(-1);
    if (last && (last.color === color || /\s/.test(character))) last.text += character;
    else pieces.push({ text: character, color });
  }
  return pieces.map(({ text, color }, index) => (color ? <span key={index} style={{ color }}>{text}</span> : text));
}
