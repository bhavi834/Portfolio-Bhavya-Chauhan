'use client';
import { useState } from 'react';

const states = [
  { id: 'head', label: 'Hat on head', verdict: 'Compliant', why: 'A hat was found and matched to this head.' },
  { id: 'hand', label: 'Hat in hand', verdict: 'Unknown', why: 'A hat was found, but it does not match the head.' },
  { id: 'none', label: 'No hat seen', verdict: 'Unknown', why: 'No hat matched. A person checks before anything is concluded.' },
] as const;
type State = (typeof states)[number]['id'];

export default function SafeVisionDemo() {
  const [people, setPeople] = useState<State[]>(['head', 'hand', 'none']);
  const results = people.map(id => states.find(state => state.id === id)!);
  const compliant = results.filter(result => result.verdict === 'Compliant').length;

  return <div className="demo">
    <p className="demo-note"><strong>Sample scene.</strong> Drawn figures that show how hats are matched to heads. No detection model runs here.</p>
    <p className="demo-result" role="status"><strong>{compliant} of {people.length}</strong> marked Compliant</p>
    <ul className="demo-people">{people.map((id, index) => <li key={index} data-verdict={results[index].verdict}>
      <svg viewBox="0 0 80 96" aria-hidden="true">
        <circle cx="40" cy="34" r="14" /><path d="M16 92c0-24 10-38 24-38s24 14 24 38z" />
        {id !== 'none' && <path className="hat" transform={id === 'hand' ? 'translate(22 48)' : undefined} d="M24 27c0-11 7-17 16-17s16 6 16 17h4v4H20v-4z" />}
      </svg>
      <p><strong>Person {index + 1}: {results[index].verdict}</strong>{results[index].why}</p>
      <div role="group" aria-label={`Person ${index + 1}`}>{states.map(state => <button key={state.id} type="button" aria-pressed={id === state.id} onClick={() => setPeople(people.map((value, at) => at === index ? state.id : value))}>{state.label}</button>)}</div>
    </li>)}</ul>
  </div>;
}
