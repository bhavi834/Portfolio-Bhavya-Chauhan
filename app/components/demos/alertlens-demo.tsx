'use client';
import { useState } from 'react';
import { correlate, cosine, generate, type Alert, type Settings } from '../../lib/correlate';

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
const defaults: Settings = { repeat: 5, penalty: 0.12, eps: 0.75, minPoints: 2 };
const stages = ['Raw alerts', 'Remove repeats', 'Correlate'];

export default function AlertLensDemo() {
  const [scenario, setScenario] = useState(scenarios[0].id);
  const [seed, setSeed] = useState(0);
  const [stage, setStage] = useState(0);
  const [settings, setSettings] = useState(defaults);
  const [picked, setPicked] = useState<number | null>(null);
  const alerts = scenario === 'generated' ? generate(seed) : scenarios.find(item => item.id === scenario)!.alerts;
  const { signals, vectors, between, core, labels, incidents } = correlate(alerts, settings);

  const groups = stage === 2 ? incidents : null;
  const rows = stage === 0 ? alerts.map(item => ({ ...item, repeats: 1 })) : signals;
  const count = stage === 0 ? alerts.length : stage === 1 ? signals.length : incidents.length;
  const unit = ['alerts', 'distinct signals', 'incidents'][stage];
  const last = Math.max(1, ...alerts.map(item => item.at));
  const toneOf = (index: number) => groups ? groups.findIndex(group => group.members.includes(index)) % 5 : 0;
  const clear = () => setPicked(null);

  const choose = (id: string) => { setScenario(id); clear(); };
  const slider = (name: keyof Settings, label: string, min: number, max: number, step: number, unitText: string) => <label className="demo-range">
    <span>{label} <b>{settings[name]}{unitText}</b></span>
    <input type="range" min={min} max={max} step={step} value={settings[name]} aria-label={label} onChange={event => setSettings({ ...settings, [name]: Number(event.target.value) })} />
  </label>;

  const row = (index: number) => {
    const item = rows[index];
    const body = <><span>{item.at}m</span><i data-severity={item.severity} aria-hidden="true" /><span className="sr-only">severity {item.severity}</span>{item.text}{item.repeats > 1 ? <b>×{item.repeats}</b> : null}</>;
    return stage === 0 ? <p key={index}>{body}</p>
      : <button key={index} type="button" aria-pressed={picked === index} onClick={() => setPicked(picked === index ? null : index)}>{body}</button>;
  };

  // What the algorithm saw for the chosen signal.
  const signal = picked !== null ? signals[picked] : undefined;
  const nearest = signal && signals.map((_, index) => index).filter(index => index !== picked).sort((x, y) => between(picked!, x) - between(picked!, y))[0];
  const terms = signal ? [...vectors[picked!]].sort((x, y) => y[1] - x[1]) : [];
  const role = signal && (core[picked!] ? 'Core point: it has enough neighbours to grow an incident.' : labels[picked!] >= 0 ? 'Border point: pulled in by a neighbouring core point.' : 'On its own: nothing is close enough.');

  return <div className="demo">
    <p className="demo-note"><strong>Synthetic alerts.</strong> A small TF-IDF and DBSCAN written for this page. It is not the AlertLens production code and says nothing about its accuracy.</p>
    <div className="demo-steps" role="group" aria-label="Scenario">
      {scenarios.map(item => <button key={item.id} type="button" aria-pressed={scenario === item.id} onClick={() => choose(item.id)}>{item.label}</button>)}
      <button type="button" aria-pressed={scenario === 'generated'} onClick={() => { setSeed(seed + 1); choose('generated'); }}>Generate alerts</button>
    </div>
    <div className="demo-steps" role="group" aria-label="Processing stage">{stages.map((label, index) => <button key={label} type="button" aria-pressed={stage === index} onClick={() => { setStage(index); clear(); }}>{index + 1}. {label}</button>)}</div>
    {stage > 0 && <div className="demo-controls">
      {slider('repeat', 'Repeat window', 0, 15, 1, ' min')}
      {stage === 2 && slider('eps', 'Neighbourhood (eps)', 0.2, 1.4, 0.05, '')}
      {stage === 2 && slider('penalty', 'Time penalty per 10 min', 0, 0.6, 0.02, '')}
      {stage === 2 && slider('minPoints', 'Points to form a cluster', 2, 5, 1, '')}
    </div>}
    <svg className="demo-timeline" viewBox="0 0 320 40" role="img" aria-label={`${alerts.length} synthetic alerts over ${last} minutes. Higher dots are more severe.`}>
      <line x1="6" y1="20" x2="314" y2="20" />
      {rows.map((item, index) => <circle key={index} cx={8 + (item.at / last) * 304} cy={40 - item.severity * 10} r={picked === index && stage > 0 ? 6 : 4} data-tone={toneOf(index)} />)}
    </svg>
    <p className="demo-result" role="status"><strong>{count}</strong> {unit} from {alerts.length} synthetic alerts{count < alerts.length && `, ${Math.round((1 - count / alerts.length) * 100)}% less to read`}</p>
    <ul className="demo-list" tabIndex={0} aria-label="Sample alerts">{groups
      ? groups.map((group, index) => <li key={index} data-tone={index % 5}>
        <small>Incident {index + 1}{index === 0 && ', look here first'}</small>
        <em>{group.services.join(', ')} · {group.fired} alerts · minute {group.from}{group.to > group.from && ` to ${group.to}`} · terms: {group.terms.join(', ')}</em>
        {group.members.map(row)}
      </li>)
      : rows.map((_, index) => <li key={index}>{row(index)}</li>)}</ul>
    <div className="demo-inspect" role="status">{signal ? <>
      <p>Service <b>{signal.service}</b>, check <b>{signal.check}</b>, severity {signal.severity} of 3{signal.repeats > 1 ? `, fired ${signal.repeats} times` : ''}.</p>
      <p className="demo-sub">TF-IDF weights</p>
      <ul className="demo-terms">{terms.map(([word, weight]) => <li key={word}><span>{word}</span><i style={{ width: `${weight * 100}%` }} /><b>{weight.toFixed(2)}</b></li>)}</ul>
      {stage === 2 && nearest !== undefined && <p>Nearest signal: “{signals[nearest].text}”. Wording similarity {cosine(vectors[picked!], vectors[nearest]).toFixed(2)}, {Math.abs(signal.at - signals[nearest].at)} minutes apart, distance {between(picked!, nearest).toFixed(2)} against eps {settings.eps}. {role}</p>}
    </> : <p>{stage === 0 ? 'Every alert as it arrived. Move to step 2 or 3 to inspect one.' : 'Choose an alert to see its word weights and why it was grouped.'}</p>}</div>
    <button type="button" className="demo-reset" onClick={() => { setSettings(defaults); setStage(0); setSeed(0); choose(scenarios[0].id); }}>Reset</button>
  </div>;
}
