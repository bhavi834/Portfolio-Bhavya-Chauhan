'use client';
import { useState } from 'react';

type Alert = { at: number; service: string; check: string; severity: 1 | 2 | 3; text: string };
const a = (at: number, service: string, check: string, severity: 1 | 2 | 3, text: string): Alert => ({ at, service, check, severity, text });

// Invented alerts. Minutes are counted from the first one.
const scenarios = [
  { id: 'cascade', label: 'Database cascade', alerts: [
    a(0, 'payments', 'latency', 2, 'payments database latency high'), a(1, 'payments', 'latency', 2, 'payments database latency high'),
    a(2, 'checkout', 'errors', 3, 'checkout errors calling payments database'), a(3, 'payments', 'latency', 2, 'payments database latency high'),
    a(4, 'database', 'connections', 3, 'database connections exhausted'), a(5, 'checkout', 'errors', 3, 'checkout errors calling payments database'),
    a(18, 'search', 'memory', 1, 'search node memory usage high'), a(19, 'search', 'memory', 1, 'search node memory usage high'),
    a(34, 'database', 'disk', 2, 'database disk space low')] },
  { id: 'deploy', label: 'Bad deploy', alerts: [
    a(0, 'api', 'deploy', 1, 'api release rolled out'), a(2, 'api', 'errors', 3, 'api error rate high after release'),
    a(3, 'api', 'errors', 3, 'api error rate high after release'), a(4, 'web', 'errors', 2, 'web error rate high calling api'),
    a(6, 'web', 'latency', 2, 'web latency high calling api'), a(7, 'api', 'errors', 3, 'api error rate high after release'),
    a(9, 'mobile', 'errors', 2, 'mobile error rate high calling api'), a(26, 'billing', 'queue', 1, 'billing queue depth growing')] },
  { id: 'quiet', label: 'Quiet night', alerts: [
    a(0, 'backup', 'duration', 1, 'backup job running longer than usual'), a(11, 'search', 'memory', 1, 'search node memory usage high'),
    a(24, 'mail', 'queue', 1, 'mail queue depth growing'), a(39, 'search', 'memory', 1, 'search node memory usage high')] },
];
type Signal = Alert & { repeats: number };
const defaults = { repeat: 5, window: 10, likeness: 20 };

function dedupe(list: Alert[], minutes: number) {
  const kept: Signal[] = [];
  for (const alert of list) {
    const first = kept.find(item => item.service === alert.service && item.check === alert.check && alert.at - item.at <= minutes);
    if (first) first.repeats += 1; else kept.push({ ...alert, repeats: 1 });
  }
  return kept;
}

const shared = (x: Alert, y: Alert) => x.text.split(' ').filter(word => y.text.split(' ').includes(word));
const likeness = (x: Alert, y: Alert) => shared(x, y).length / new Set([...x.text.split(' '), ...y.text.split(' ')]).size;

/** Stands in for TF-IDF and DBSCAN: enough shared words, close enough in time. */
function cluster(list: Signal[], minutes: number, needed: number) {
  const groups: Signal[][] = [];
  for (const alert of list) {
    const home = groups.find(items => items.some(item => Math.abs(item.at - alert.at) <= minutes && likeness(item, alert) >= needed));
    if (home) home.push(alert); else groups.push([alert]);
  }
  return groups;
}

// Illustrative only: the worst severity counts most, then how often it fired.
const priority = (items: Signal[]) => Math.max(...items.map(item => item.severity)) * 10 + items.reduce((sum, item) => sum + item.repeats, 0);
const stages = ['Raw alerts', 'Remove repeats', 'Group related'];

export default function AlertLensDemo() {
  const [scenario, setScenario] = useState(scenarios[0].id);
  const [stage, setStage] = useState(0);
  const [settings, setSettings] = useState(defaults);
  const [open, setOpen] = useState('');
  const { alerts } = scenarios.find(item => item.id === scenario)!;
  const signals = dedupe(alerts, settings.repeat);
  const groups: Signal[][] = stage === 0 ? alerts.map(item => [{ ...item, repeats: 1 }])
    : stage === 1 ? signals.map(item => [item])
      : cluster(signals, settings.window, settings.likeness / 100).sort((x, y) => priority(y) - priority(x));
  const unit = stage === 0 ? 'alerts' : stage === 1 ? 'distinct signals' : 'incidents';
  const key = (item: Alert) => `${item.at}-${item.service}-${item.check}`;
  const picked = groups.flat().find(item => key(item) === open);
  const group = picked && groups.find(items => items.includes(picked))!;
  const other = group?.find(item => item !== picked);
  const last = alerts[alerts.length - 1].at || 1;

  const slider = (name: keyof typeof defaults, label: string, min: number, max: number, unitText: string) => <label className="demo-range">
    <span>{label} <b>{settings[name]}{unitText}</b></span>
    <input type="range" min={min} max={max} value={settings[name]} aria-label={label} onChange={event => setSettings({ ...settings, [name]: Number(event.target.value) })} />
  </label>;

  return <div className="demo">
    <p className="demo-note"><strong>Sample data.</strong> A simplified stand-in written for this page, not the AlertLens code or its TF-IDF and DBSCAN model.</p>
    <div className="demo-steps" role="group" aria-label="Scenario">{scenarios.map(item => <button key={item.id} type="button" aria-pressed={scenario === item.id} onClick={() => { setScenario(item.id); setOpen(''); }}>{item.label}</button>)}</div>
    <div className="demo-steps" role="group" aria-label="Processing stage">{stages.map((label, index) => <button key={label} type="button" aria-pressed={stage === index} onClick={() => setStage(index)}>{index + 1}. {label}</button>)}</div>
    {stage > 0 && <div className="demo-controls">
      {slider('repeat', 'Repeat window', 0, 15, ' min')}
      {stage === 2 && slider('window', 'Grouping window', 1, 40, ' min')}
      {stage === 2 && slider('likeness', 'Shared words needed', 5, 80, '%')}
    </div>}
    <svg className="demo-timeline" viewBox="0 0 320 40" role="img" aria-label={`${alerts.length} sample alerts over ${last} minutes, coloured by ${unit === 'incidents' ? 'incident' : 'stage'}`}>
      <line x1="6" y1="20" x2="314" y2="20" />
      {groups.map((items, index) => items.map(item => <circle key={key(item)} cx={8 + (item.at / last) * 304} cy={item.severity === 3 ? 10 : item.severity === 2 ? 20 : 30} r={key(item) === open ? 6 : 4} data-tone={stage === 2 ? index % 5 : 0} />))}
    </svg>
    <p className="demo-result" role="status"><strong>{groups.length}</strong> {unit} from {alerts.length} sample alerts{groups.length < alerts.length && `, ${Math.round((1 - groups.length / alerts.length) * 100)}% less to read`}</p>
    <ul className="demo-list">{groups.map((items, index) => <li key={`${stage}-${index}`} data-tone={stage === 2 ? index % 5 : 0}>
      {stage === 2 && <small>Incident {index + 1}{index === 0 && ', look here first'}</small>}
      {items.map(item => <button key={key(item)} type="button" aria-pressed={open === key(item)} onClick={() => setOpen(open === key(item) ? '' : key(item))}><span>{item.at}m</span>{item.text}{item.repeats > 1 ? <b>×{item.repeats}</b> : null}</button>)}
    </li>)}</ul>
    <p className="demo-inspect" role="status">{picked ? <>Sample alert: service <b>{picked.service}</b>, check <b>{picked.check}</b>, severity {picked.severity} of 3{picked.repeats > 1 ? `, fired ${picked.repeats} times` : ''}.{stage === 2 && (other ? ` Grouped because it shares “${shared(picked, other).join(' ')}” with another signal ${Math.abs(picked.at - other.at)} minutes away.` : ' Stands alone: nothing close in time shares enough words.')}</> : 'Choose an alert to see its fields and why it was grouped.'}</p>
    <button type="button" className="demo-reset" onClick={() => { setSettings(defaults); setStage(0); setOpen(''); setScenario(scenarios[0].id); }}>Reset</button>
  </div>;
}
