'use client';
import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import type { Skill } from '../data';
import { SkillChip } from './tech';

/** Each row holds a second, hidden copy of its list so the loop has no seam. */
export function TechMarquee({ rows }: { rows: Skill[][] }) {
  const [paused, setPaused] = useState(false);
  return <div className="marquee" data-paused={paused}>
    {rows.map((skills, index) => <div key={index} className="marquee-row">
      <div className="marquee-track">
        <ul aria-label={index === 0 ? 'Languages and web technologies' : 'AI, data and developer tools'}>{skills.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
        <ul aria-hidden="true">{skills.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
      </div>
    </div>)}
    <button type="button" className="marquee-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      {paused ? <Play size={13} /> : <Pause size={13} />} Pause motion
    </button>
  </div>;
}
