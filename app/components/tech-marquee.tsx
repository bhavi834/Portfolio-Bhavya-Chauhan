import type { Skill } from '../data';
import { MarqueeToggle } from './marquee-toggle';
import { SkillChip } from './tech';

/** Each row holds a second, hidden copy of its list so the loop has no seam. */
export function TechMarquee({ rows }: { rows: Skill[][] }) {
  return <div className="marquee">
    {rows.map((skills, index) => <div key={index} className="marquee-row" tabIndex={0} role="group" aria-label={`Technology row ${index + 1}`}>
      <div className="marquee-track">
        <ul aria-label={index === 0 ? 'Languages and web technologies' : 'AI, data and developer tools'}>{skills.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
        <ul aria-hidden="true">{skills.map(skill => <SkillChip key={skill.name} skill={skill} />)}</ul>
      </div>
    </div>)}
    <MarqueeToggle />
  </div>;
}
