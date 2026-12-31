'use client';
import { useState } from 'react';

// An invented menu and stock list for the demonstration.
const menu = [
  { name: 'Paneer wrap', price: 180, stock: 8 },
  { name: 'Masala dosa', price: 140, stock: 5 },
  { name: 'Cold coffee', price: 120, stock: 12 },
];
const next = ['Place order', 'Take sample payment', 'Send to kitchen', 'Mark served', 'Start again'];
const stages = ['Order', 'Check out', 'Payment', 'Kitchen', 'Stock'];

export default function RestoVynDemo() {
  const [counts, setCounts] = useState([1, 0, 1]);
  const [stage, setStage] = useState(0);
  const [guest, setGuest] = useState(true);
  const total = menu.reduce((sum, item, index) => sum + item.price * counts[index], 0);
  const lines = menu.map((item, index) => ({ ...item, count: counts[index] })).filter(item => item.count);
  const change = (index: number, by: number) => setCounts(counts.map((count, at) => at === index ? Math.min(Math.max(count + by, 0), menu[index].stock) : count));
  function advance() {
    if (stage === 4) { setCounts([0, 0, 0]); setStage(0); } else setStage(stage + 1);
  }

  return <div className="demo">
    <p className="demo-note"><strong>Sample menu and prices.</strong> An illustration of the order workflow, not the RESTOVYN interface or its code.</p>
    <ol className="demo-track">{stages.map((label, index) => <li key={label} aria-current={index === stage ? 'step' : undefined} data-done={index < stage || undefined}>{label}</li>)}</ol>
    {stage === 0 && <ul className="demo-menu">{menu.map((item, index) => <li key={item.name}>
      <span>{item.name}<small>₹{item.price}</small></span>
      <button type="button" aria-label={`Remove one ${item.name}`} disabled={!counts[index]} onClick={() => change(index, -1)}>-</button>
      <b>{counts[index]}</b>
      <button type="button" aria-label={`Add one ${item.name}`} disabled={counts[index] === item.stock} onClick={() => change(index, 1)}>+</button>
    </li>)}</ul>}
    {stage === 1 && <div className="demo-steps" role="group" aria-label="Check out as">{['Guest', 'Signed in'].map(label => <button key={label} type="button" aria-pressed={guest === (label === 'Guest')} onClick={() => setGuest(label === 'Guest')}>{label}</button>)}</div>}
    {stage > 1 && stage < 4 && <ul className="demo-list"><li>
      {lines.map(item => <p key={item.name}><span>{item.count}×</span>{item.name}<b>₹{item.price * item.count}</b></p>)}
    </li></ul>}
    {stage === 4 && <ul className="demo-list"><li>{menu.map((item, index) => <p key={item.name}><span>{item.stock - counts[index]}</span>{item.name} left in sample stock</p>)}</li></ul>}
    <p className="demo-result" role="status">{stages[stage]}: <strong>₹{total}</strong> {guest ? 'guest order' : 'account order'}</p>
    <button type="button" className="button secondary small" disabled={stage === 0 && !total} onClick={advance}>{next[stage]}</button>
  </div>;
}
