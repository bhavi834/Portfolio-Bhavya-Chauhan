'use client';
import { useState } from 'react';

type Hat = 'head' | 'hand' | 'none';
/** `confidence` stands for a detector score, `gap` for the distance from hat to head in head widths. */
type Person = { hat: Hat; confidence: number; gap: number };
const p = (hat: Hat, confidence = 92, gap = 0.1): Person => ({ hat, confidence, gap: hat === 'hand' ? 2.4 : gap });

const scenes = [
  { id: 'three', label: 'Three workers', people: [p('head'), p('hand', 88), p('none')] },
  { id: 'light', label: 'Poor light', people: [p('head', 81), p('head', 46), p('head', 33, 0.3)] },
  { id: 'angle', label: 'Awkward angle', people: [p('head', 90, 0.2), p('head', 84, 0.7), p('head', 77, 1.1), p('none')] },
];
const defaults = { confidence: 50, tolerance: 0.5 };
const choices: { hat: Hat; label: string }[] = [{ hat: 'head', label: 'Hat on head' }, { hat: 'hand', label: 'Hat in hand' }, { hat: 'none', label: 'No hat seen' }];

function judge(person: Person, settings: typeof defaults) {
  if (person.hat === 'none') return { verdict: 'Unknown', why: 'No hat was detected. A person checks before anything is concluded.' };
  if (person.confidence < settings.confidence) return { verdict: 'Unknown', why: `The hat score of ${person.confidence}% is under the ${settings.confidence}% minimum, so it is ignored.` };
  if (person.gap > settings.tolerance) return { verdict: 'Unknown', why: `A hat was found ${person.gap} head widths away, too far to match.` };
  return { verdict: 'Compliant', why: `A hat scoring ${person.confidence}% was matched to this head.` };
}

export default function SafeVisionDemo() {
  const [scene, setScene] = useState(scenes[0].id);
  const [people, setPeople] = useState<Person[]>(scenes[0].people);
  const [settings, setSettings] = useState(defaults);
  const results = people.map(person => judge(person, settings));
  const compliant = results.filter(result => result.verdict === 'Compliant').length;
  const load = (id: string) => { setScene(id); setPeople(scenes.find(item => item.id === id)!.people); };

  return <div className="demo">
    <p className="demo-note"><strong>Sample scene.</strong> Drawn figures and made-up scores that show how hats are matched to heads. No detection model runs here.</p>
    <div className="demo-steps" role="group" aria-label="Scene">{scenes.map(item => <button key={item.id} type="button" aria-pressed={scene === item.id} onClick={() => load(item.id)}>{item.label}</button>)}</div>
    <div className="demo-controls">
      <label className="demo-range"><span>Minimum hat score <b>{settings.confidence}%</b></span>
        <input type="range" aria-label="Minimum hat score" min={10} max={95} step={5} value={settings.confidence} onChange={event => setSettings({ ...settings, confidence: Number(event.target.value) })} /></label>
      <label className="demo-range"><span>Head match distance <b>{settings.tolerance}</b></span>
        <input type="range" aria-label="Head match distance" min={0.1} max={1.5} step={0.1} value={settings.tolerance} onChange={event => setSettings({ ...settings, tolerance: Number(event.target.value) })} /></label>
    </div>
    <p className="demo-result" role="status"><strong>{compliant} of {people.length}</strong> marked Compliant, {people.length - compliant} for a person to review</p>
    <ul className="demo-people">{people.map((person, index) => <li key={`${scene}-${index}`} data-verdict={results[index].verdict}>
      <svg viewBox="0 0 80 96" aria-hidden="true">
        <circle cx="40" cy="34" r="14" /><path d="M16 92c0-24 10-38 24-38s24 14 24 38z" />
        {person.hat !== 'none' && <g transform={person.hat === 'hand' ? 'translate(22 48)' : `translate(${Math.min(person.gap, 1.4) * 14} 0)`}>
          <path className="hat" d="M24 27c0-11 7-17 16-17s16 6 16 17h4v4H20v-4z" /><rect className="box" x="17" y="7" width="46" height="27" />
        </g>}
      </svg>
      <p><strong>Person {index + 1}: {results[index].verdict}</strong>{results[index].why}</p>
      <div role="group" aria-label={`Person ${index + 1}`}>{choices.map(choice => <button key={choice.hat} type="button" aria-pressed={person.hat === choice.hat} onClick={() => setPeople(people.map((value, at) => at === index ? p(choice.hat) : value))}>{choice.label}</button>)}</div>
    </li>)}</ul>
    <button type="button" className="demo-reset" onClick={() => { setSettings(defaults); load(scenes[0].id); }}>Reset</button>
  </div>;
}
