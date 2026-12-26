import Image from 'next/image';
import type { Skill } from '../data';

export function SkillChip({ skill }: { skill: Skill }) {
  return <li className="chip">
    {skill.icon && <span className="chip-icon"><Image src={`/logos/${skill.icon}.svg`} alt="" width={16} height={16} /></span>}
    {skill.name}
  </li>;
}
