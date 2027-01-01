'use client';
import { useState } from 'react';

// Two invented restaurants. Each keeps its own menu and stock, which is the point of multi-tenancy.
const restaurants = [
  { id: 'spice', name: 'Spice Yard', menu: [{ name: 'Paneer wrap', price: 180, stock: 8 }, { name: 'Masala dosa', price: 140, stock: 5 }, { name: 'Cold coffee', price: 120, stock: 12 }] },
  { id: 'harbour', name: 'Harbour Cafe', menu: [{ name: 'Veg sandwich', price: 160, stock: 2 }, { name: 'Tomato soup', price: 110, stock: 9 }, { name: 'Lemon tea', price: 70, stock: 20 }] },
];
const next = ['Place order', 'Take sample payment', 'Confirm payment', 'Mark served', 'Start another order'];
const stages = ['Order', 'Check out', 'Payment', 'Kitchen', 'Stock'];
const startingStock = () => restaurants.map(place => place.menu.map(item => item.stock));

export default function RestoVynDemo() {
  const [tenant, setTenant] = useState(0);
  const [stock, setStock] = useState(startingStock);
  const [counts, setCounts] = useState([1, 0, 1]);
  const [stage, setStage] = useState(0);
  const [guest, setGuest] = useState(true);
  const [declined, setDeclined] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const place = restaurants[tenant];
  const lines = place.menu.map((item, index) => ({ ...item, count: counts[index] })).filter(item => item.count);
  const total = lines.reduce((sum, item) => sum + item.price * item.count, 0);
  const note = (text: string) => setLog(current => [text, ...current].slice(0, 4));
  const change = (index: number, by: number) => setCounts(counts.map((count, at) => at === index ? Math.min(Math.max(count + by, 0), stock[tenant][index]) : count));
  const restart = () => { setCounts([0, 0, 0]); setStage(0); };

  function advance() {
    if (stage === 4) { restart(); return; }
    if (stage === 2 && declined) { note('Payment declined. The order stays here and nothing reaches the kitchen.'); return; }
    if (stage === 2) {
      setStock(stock.map((row, at) => at === tenant ? row.map((left, index) => left - counts[index]) : row));
      note(`Paid. Stock for ${place.name} only was reduced.`);
    } else note(stage === 0 ? `Order opened at ${place.name}.` : stage === 1 ? `Checked out ${guest ? 'as a guest' : 'with an account'}.` : 'The kitchen marked the order ready.');
    setStage(stage + 1);
  }

  return <div className="demo" dir={rtl ? 'rtl' : 'ltr'}>
    <p className="demo-note" dir="ltr"><strong>Sample restaurants, menu and prices.</strong> An illustration of an order workflow, not the RESTOVYN interface or its code.</p>
    <div className="demo-steps" role="group" aria-label="Restaurant">{restaurants.map((item, index) => <button key={item.id} type="button" aria-pressed={tenant === index} onClick={() => { setTenant(index); restart(); }}>{item.name}</button>)}
      <button type="button" aria-pressed={rtl} onClick={() => setRtl(!rtl)}>Right-to-left layout</button></div>
    <ol className="demo-track">{stages.map((label, index) => <li key={label} aria-current={index === stage ? 'step' : undefined} data-done={index < stage || undefined}>{label}</li>)}</ol>
    {stage === 0 && <ul className="demo-menu">{place.menu.map((item, index) => <li key={item.name}>
      <span>{item.name}<small>₹{item.price}, {stock[tenant][index]} left</small></span>
      <button type="button" aria-label={`Remove one ${item.name}`} disabled={!counts[index]} onClick={() => change(index, -1)}>-</button>
      <b>{counts[index]}</b>
      <button type="button" aria-label={`Add one ${item.name}`} disabled={counts[index] >= stock[tenant][index]} onClick={() => change(index, 1)}>+</button>
    </li>)}</ul>}
    {stage === 1 && <div className="demo-steps" role="group" aria-label="Check out as">{['Guest', 'Signed in'].map(label => <button key={label} type="button" aria-pressed={guest === (label === 'Guest')} onClick={() => setGuest(label === 'Guest')}>{label}</button>)}</div>}
    {stage === 2 && <div className="demo-steps" role="group" aria-label="Payment result to simulate">{['Payment succeeds', 'Payment fails'].map((label, index) => <button key={label} type="button" aria-pressed={declined === Boolean(index)} onClick={() => setDeclined(Boolean(index))}>{label}</button>)}</div>}
    {stage > 1 && stage < 4 && <ul className="demo-list"><li>{lines.map(item => <p key={item.name}><span>{item.count}×</span>{item.name}<b>₹{item.price * item.count}</b></p>)}</li></ul>}
    {stage === 4 && <ul className="demo-list"><li>{place.menu.map((item, index) => <p key={item.name}><span>{stock[tenant][index]}</span>{item.name} left in sample stock</p>)}</li></ul>}
    <p className="demo-result" role="status">{stages[stage]}: <strong>₹{total}</strong> {guest ? 'guest order' : 'account order'}</p>
    <button type="button" className="button secondary small" disabled={stage === 0 && !total} onClick={advance}>{next[stage]}</button>
    {log.length > 0 && <ul className="demo-log" aria-label="What just happened" dir="ltr">{log.map((text, index) => <li key={`${log.length}-${index}`}>{text}</li>)}</ul>}
    <button type="button" className="demo-reset" onClick={() => { setStock(startingStock()); setTenant(0); setCounts([1, 0, 1]); setStage(0); setGuest(true); setDeclined(false); setRtl(false); setLog([]); }}>Reset</button>
  </div>;
}
