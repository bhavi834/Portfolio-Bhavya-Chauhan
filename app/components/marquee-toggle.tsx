'use client';
import { Pause, Play } from 'lucide-react';
import { useState } from 'react';

/** The only part of the marquee that needs JavaScript. */
export function MarqueeToggle() {
  const [paused, setPaused] = useState(false);
  return <button type="button" className="marquee-toggle" aria-pressed={paused} onClick={event => {
    setPaused(!paused);
    event.currentTarget.parentElement?.setAttribute('data-paused', String(!paused));
  }}>
    {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />} Pause motion
  </button>;
}
