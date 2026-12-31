'use client';
import { useState } from 'react';

// Invented alerts for the demonstration. Minutes are counted from the first alert.
const alerts = [
  { at: 0, service: 'payments', check: 'latency', text: 'payments database latency high' },
  { at: 1, service: 'payments', check: 'latency', text: 'payments database latency high' },
  { at: 2, service: 'checkout', check: 'errors', text: 'checkout errors calling payments database' },
  { at: 3, service: 'payments', check: 'latency', text: 'payments database latency high' },
  { at: 4, service: 'database', check: 'connections', text: 'database connections exhausted' },
  { at: 5, service: 'checkout', check: 'errors', text: 'checkout errors calling payments database' },
  { at: 18, service: 'search', check: 'memory', text: 'search node memory usage high' },
  { at: 19, service: 'search', check: 'memory', text: 'search node memory usage high' },
  { at: 34, service: 'database', check: 'disk', text: 'database disk space low' },
];
type Alert = (typeof alerts)[number] & { repeats?: number };

/** The same check on the same service within five minutes counts once. */
function dedupe(list: Alert[]) {
  const kept: Required<Alert>[] = [];
  for (const alert of list) {
    const first = kept.find(item => item.service === alert.service && item.check === alert.check && alert.at - item.at <= 5);
    if (first) first.repeats += 1; else kept.push({ ...alert, repeats: 1 });
  }
  return kept;
}

/** Stands in for TF-IDF and DBSCAN: enough shared words, close enough in time. */
function group(list: Required<Alert>[], window: number) {
  const groups: Required<Alert>[][] = [];
  const alike = (a: Alert, b: Alert) => {
    const words = new Set(a.text.split(' '));
    const shared = b.text.split(' ').filter(word => words.has(word)).length;
    return Math.abs(a.at - b.at) <= window && shared / new Set([...words, ...b.text.split(' ')]).size >= 0.2;
  };
  for (const alert of list) {
    const home = groups.find(items => items.some(item => alike(item, alert)));
    if (home) home.push(alert); else groups.push([alert]);
  }
  return groups;
}

const stages = ['Raw alerts', 'Remove repeats', 'Group related'];

export default function AlertLensDemo() {
  const [stage, setStage] = useState(0);
  const [window, setWindow] = useState(10);
  const [open, setOpen] = useState<Alert | null>(null);
  const unique = dedupe(alerts);
  const groups: Alert[][] = stage === 0 ? alerts.map(alert => [alert]) : stage === 1 ? unique.map(alert => [alert]) : group(unique, window);
  const unit = stage === 0 ? 'alerts' : stage === 1 ? 'distinct signals' : 'incidents';

  return <div className="demo">
    <p className="demo-note"><strong>Sample data.</strong> A simplified stand-in written for this page, not the AlertLens code or its TF-IDF and DBSCAN model.</p>
    <div className="demo-steps" role="group" aria-label="Processing stage">{stages.map((label, index) => <button key={label} type="button" aria-pressed={stage === index} onClick={() => setStage(index)}>{index + 1}. {label}</button>)}</div>
    {stage === 2 && <label className="demo-range">Time window: {window} minutes
      <input type="range" min={2} max={40} value={window} onChange={event => setWindow(Number(event.target.value))} />
    </label>}
    <p className="demo-result" role="status"><strong>{groups.length}</strong> {unit} from {alerts.length} sample alerts</p>
    <ul className="demo-list">{groups.map((items, index) => <li key={`${stage}-${index}`}>
      {items.map(item => <button key={`${item.at}-${item.service}`} type="button" aria-pressed={open?.at === item.at} onClick={() => setOpen(open?.at === item.at ? null : item)}><span>{item.at}m</span>{item.text}{item.repeats && item.repeats > 1 ? <b>×{item.repeats}</b> : null}</button>)}
    </li>)}</ul>
    <p className="demo-inspect" role="status">{open ? <>Sample alert: service <b>{open.service}</b>, check <b>{open.check}</b>, {open.at} minutes after the first{open.repeats && open.repeats > 1 ? `, fired ${open.repeats} times` : ''}.</> : 'Choose an alert to inspect its fields.'}</p>
  </div>;
}
