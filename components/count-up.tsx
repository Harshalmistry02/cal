'use client';

import * as React from 'react';

import { formatNumericValue, parseNumericValue } from '@/lib/numeric-value';
import { cn } from '@/lib/utils';

interface CountUpProps {
  value: string;
  duration?: number;
  className?: string;
  startOnView?: boolean;
}

export default function CountUp({ value, duration = 700, className, startOnView = true }: CountUpProps) {
  const parsed = React.useMemo(() => parseNumericValue(value), [value]);
  const ref = React.useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = React.useState(value);
  const [started, setStarted] = React.useState(false);

  React.useEffect(() => {
    if (!parsed) {
      setDisplay(value);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    if (!startOnView) {
      setStarted(true);
      return;
    }

    const element = ref.current;

    if (!element || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [parsed, startOnView, value]);

  React.useEffect(() => {
    if (!started || !parsed) return;

    let frame = 0;
    const start = performance.now();

    setDisplay(formatNumericValue(parsed, 0));

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(formatNumericValue(parsed, parsed.numeric * eased));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [duration, parsed, started]);

  return (
    <span ref={ref} className={cn('rc-tabular', className)}>
      {display}
    </span>
  );
}
