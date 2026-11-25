'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const PHASES = [
  { label: 'Breathe in', secs: 4, scale: 1 },
  { label: 'Hold', secs: 4, scale: 1 },
  { label: 'Breathe out', secs: 6, scale: 0.6 },
];
const CYCLES = 4;
const READY = 'Ready when you are';

type Dot = '' | 'is-current' | 'is-done';

/** Guided one-minute breathing: 4 cycles of in 4 / hold 4 / out 6. */
function BreatheWidget() {
  const [running, setRunning] = useState(false);
  const [label, setLabel] = useState(READY);
  const [count, setCount] = useState<number | ''>('');
  const [finished, setFinished] = useState(false);
  const [dots, setDots] = useState<Dot[]>(Array(CYCLES).fill(''));
  const [circle, setCircle] = useState<CSSProperties | undefined>(undefined);
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Stop any pending timers on unmount
  useEffect(
    () => () => {
      run.current += 1;
      clearTimeout(timer.current);
    },
    [],
  );

  const stop = (message?: string) => {
    run.current += 1;
    clearTimeout(timer.current);
    setRunning(false);
    setCircle({ '--phase': '1.2s', transform: 'scale(0.6)' });
    setLabel(message || READY);
    setCount('');
    setFinished(Boolean(message));
    if (!message) setDots(Array(CYCLES).fill(''));
  };

  const start = () => {
    const token = ++run.current;
    let cycle = 0;
    let phase = 0;
    setDots(Array(CYCLES).fill(''));
    setRunning(true);
    setFinished(false);

    const runPhase = () => {
      if (token !== run.current) return;
      if (phase >= PHASES.length) {
        const done = cycle;
        setDots((d) => d.map((v, i) => (i === done ? 'is-done' : v)));
        phase = 0;
        cycle += 1;
      }
      if (cycle >= CYCLES) {
        stop('Well done. Notice how you feel.');
        return;
      }
      const current = cycle;
      setDots((d) => d.map((v, i) => (i === current ? 'is-current' : v)));
      const p = PHASES[phase];
      setCircle({ '--phase': `${p.secs}s`, transform: `scale(${p.scale})` });
      setLabel(p.label);
      let left = p.secs;
      setCount(left);
      const tick = () => {
        if (token !== run.current) return;
        left -= 1;
        if (left > 0) {
          setCount(left);
          timer.current = setTimeout(tick, 1000);
        } else {
          phase += 1;
          runPhase();
        }
      };
      timer.current = setTimeout(tick, 1000);
    };
    runPhase();
  };

  return (
    <Reveal className="breathe__widget" delay=".1s">
      <div className="breathe__stage">
        <span className="breathe__halo" />
        <span className="breathe__halo breathe__halo--2" />
        <div className="breathe__circle" id="breatheCircle" style={circle} />
        <div className="breathe__text">
          <span className="breathe__label" id="breatheLabel" aria-live="polite">{label}</span>
          <span className="breathe__count" id="breatheCount" aria-hidden="true">{count}</span>
        </div>
      </div>
      <div className="breathe__dots" aria-hidden="true">
        {dots.map((cls, i) => <span key={i} className={cls || undefined} />)}
      </div>
      <button
        type="button"
        className="btn btn--light btn--lg"
        id="breatheBtn"
        aria-pressed={running}
        onClick={() => (running ? stop() : start())}
      >
        <Icon name="play" /> <span>{running ? 'Stop' : finished ? 'Breathe again' : 'Start a 1-minute pause'}</span>
      </button>
    </Reveal>
  );
}

export function Breathe() {
  return (
    <section className="section breathe" id="breathe" aria-labelledby="breatheTitle">
      <div className="container breathe__grid">
        <Reveal className="breathe__copy">
          <p className="eyebrow eyebrow--light">A moment for you</p>
          <h2 id="breatheTitle">Pause. Breathe. <em>You&apos;re here now.</em></h2>
          <p>
            Slow, steady breathing is one of the simplest ways to calm a busy mind. Try a guided one-minute pause: breathe in
            for 4, hold for 4, and breathe out for 6.
          </p>
          <p className="breathe__small">
            Feeling overwhelmed often? You don&apos;t have to carry it alone. <a href="#book">Talk to someone</a>.
          </p>
        </Reveal>
        <BreatheWidget />
      </div>
    </section>
  );
}
