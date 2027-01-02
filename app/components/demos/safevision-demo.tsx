'use client';
import { useState } from 'react';

type Hat = 'head' | 'hand' | 'none';
/** `score` stands for a detector score, `gap` for the distance from hat to head in head widths. */
type Person = { hat: Hat; score: number; gap: number };
const p = (hat: Hat, score = 92, gap = 0.1): Person => ({ hat, score, gap: hat === 'hand' ? 2.4 : gap });

const scenes = [
  { id: 'three', label: 'Three workers', dim: false, people: [p('head'), p('hand', 88), p('none')] },
  { id: 'light', label: 'Poor light', dim: true, people: [p('head', 81), p('head', 46), p('head', 33, 0.3)] },
  { id: 'angle', label: 'Awkward angle', dim: false, people: [p('head', 90, 0.2), p('head', 84, 0.7), p('head', 77, 1.1), p('none')] },
];
const steps = [
  { name: 'Footage', text: 'An image, video frame or camera feed comes in.' },
  { name: 'Find people', text: 'A person detector draws a box around each person.' },
  { name: 'Find hats', text: 'A separate hard-hat detector draws a box around each hat it scores high enough.' },
  { name: 'Match', text: 'A hat counts only when it is close enough to that person’s head.' },
  { name: 'Review', text: 'Anyone not matched is Unknown. A person looks before anything is concluded.' },
];
const defaults = { score: 50, reach: 0.5 };

function judge(person: Person, settings: typeof defaults) {
  if (person.hat === 'none') return { ok: false, seen: false, why: 'No hat was detected.' };
  if (person.score < settings.score) return { ok: false, seen: false, why: `Hat score ${person.score}% is under the ${settings.score}% minimum.` };
  if (person.gap > settings.reach) return { ok: false, seen: true, why: `Hat found ${person.gap} head widths away, too far to match.` };
  return { ok: true, seen: true, why: `Hat scoring ${person.score}% matched to this head.` };
}

export default function SafeVisionDemo() {
  const [scene, setScene] = useState(scenes[0].id);
  const [settings, setSettings] = useState(defaults);
  const [step, setStep] = useState(4);
  const [layers, setLayers] = useState({ people: true, hats: true, matches: true });
  const [checked, setChecked] = useState<number[]>([]);
  const current = scenes.find(item => item.id === scene)!;
  const results = current.people.map(person => judge(person, settings));
  const compliant = results.filter(result => result.ok).length;
  const width = 360 / current.people.length;
  const load = (id: string) => { setScene(id); setChecked([]); };
  const slider = (name: keyof typeof defaults, label: string, min: number, max: number, by: number, unit: string) => <label className="demo-range">
    <span>{label} <b>{settings[name]}{unit}</b></span>
    <input type="range" aria-label={label} min={min} max={max} step={by} value={settings[name]} onChange={event => { setSettings({ ...settings, [name]: Number(event.target.value) }); setChecked([]); }} />
  </label>;

  return <div className="demo">
    <p className="demo-note"><strong>Sample scene.</strong> Drawn figures and made-up scores that show the workflow. No detection model runs here, and it covers hard hats only.</p>
    <div className="demo-steps" role="group" aria-label="Scene">{scenes.map(item => <button key={item.id} type="button" aria-pressed={scene === item.id} onClick={() => load(item.id)}>{item.label}</button>)}</div>
    <div className="demo-steps" role="group" aria-label="Workflow step">{steps.map((item, index) => <button key={item.name} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>{index + 1}. {item.name}</button>)}</div>
    <p className="demo-step-text" role="status">{steps[step].text}</p>

    <svg className="scene" viewBox="0 0 360 170" data-dim={current.dim || undefined} role="img" aria-label={`${current.label}: ${current.people.length} drawn people`}>
      <line className="ground" x1="0" y1="160" x2="360" y2="160" />
      {current.people.map((person, index) => {
        const x = width * index + width / 2;
        const hatX = person.hat === 'hand' ? x + 22 : x + Math.min(person.gap, 1.4) * 22;
        const hatY = person.hat === 'hand' ? 104 : 30;
        const result = results[index];
        return <g key={`${scene}-${index}`}>
          <circle className="head" cx={x} cy="52" r="13" /><path className="body" d={`M${x - 22} 158c0-52 6-88 22-88s22 36 22 88z`} />
          {person.hat !== 'none' && <path className="hat" d={`M${hatX - 15} ${hatY + 14}c0-10 6-15 15-15s15 5 15 15h4v4h-38v-4z`} />}
          {step >= 1 && layers.people && <g className="box-person" data-ok={step >= 3 ? result.ok : undefined}><rect x={x - 28} y="26" width="56" height="134" /><text x={x - 26} y="22">Person {index + 1}</text>{step >= 3 && <text className="verdict" x={x} y="152" textAnchor="middle">{result.ok ? 'Compliant' : 'Unknown'}</text>}</g>}
          {step >= 2 && layers.hats && person.hat !== 'none' && person.score >= settings.score && <g className="box-hat"><rect x={hatX - 22} y={hatY - 4} width="44" height="25" /><text x={hatX + 25} y={hatY + 12}>{person.score}%</text></g>}
          {step >= 3 && layers.matches && result.seen && <line className="match" data-ok={result.ok} x1={hatX} y1={hatY + 16} x2={x} y2="52" />}
        </g>;
      })}
    </svg>

    <div className="demo-steps" role="group" aria-label="Overlays">{([['people', 'Person boxes'], ['hats', 'Hat boxes'], ['matches', 'Match lines']] as const).map(([key, label]) => <button key={key} type="button" aria-pressed={layers[key]} onClick={() => setLayers({ ...layers, [key]: !layers[key] })}>{label}</button>)}</div>
    <div className="demo-controls">
      {slider('score', 'Minimum hat score', 10, 95, 5, '%')}
      {slider('reach', 'Head match distance', 0.1, 1.5, 0.1, '')}
    </div>
    <p className="demo-result" role="status"><strong>{compliant} of {current.people.length}</strong> marked Compliant, {current.people.length - compliant} Unknown for a person to review</p>
    <ul className="demo-list">{results.map((result, index) => <li key={`${scene}-${index}`} data-ok={result.ok}>
      <p><b>Person {index + 1}: {result.ok ? 'Compliant' : 'Unknown'}</b> {result.why}</p>
      {!result.ok && step === 4 && <button type="button" aria-label={`${checked.includes(index) ? 'Checked by a person' : 'Mark as checked'}, person ${index + 1}`} aria-pressed={checked.includes(index)} onClick={() => setChecked(checked.includes(index) ? checked.filter(item => item !== index) : [...checked, index])}>{checked.includes(index) ? 'Checked by a person' : 'Mark as checked'}</button>}
    </li>)}</ul>
    <button type="button" className="demo-reset" onClick={() => { setSettings(defaults); setStep(4); setLayers({ people: true, hats: true, matches: true }); load(scenes[0].id); }}>Reset</button>
  </div>;
}
