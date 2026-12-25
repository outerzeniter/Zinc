import { Animated, Animator, transition } from '@arwes/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Show everything at once, for people who prefer reduced motion. */
  disabled?: boolean;
}

/** Plays the entrance of the RevealItems inside it, in order, once it scrolls into view. */
export function Reveal({ children, className, disabled }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <Animator root active={seen} disabled={disabled} combine manager="stagger">
        {children}
      </Animator>
    </div>
  );
}

export interface RevealItemProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

export function RevealItem({ children, className, disabled }: RevealItemProps) {
  return (
    <Animator disabled={disabled}>
      <Animated className={className} animated={[transition('opacity', 0, 1), transition('y', 16, 0)]}>
        {children}
      </Animated>
    </Animator>
  );
}
