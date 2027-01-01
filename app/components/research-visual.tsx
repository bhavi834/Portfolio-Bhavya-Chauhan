/** A picture of each piece of research, drawn from what its published abstract states. */
const flows: Record<string, { inputs: string[]; core: string[]; output: string }> = {
  patent: { inputs: ['Raw price data', 'Candlestick patterns', 'Financial fundamentals'], core: ['Spike removal', 'LSTM and Random Forest'], output: 'Trend prediction' },
  'ieee-paper': { inputs: ['Vehicle data, kept on board', 'Fluid antenna geometry'], core: ['Federated learning', 'Differential privacy'], output: 'Shared model' },
};
const reported = [
  { label: 'Global model accuracy', value: 4.5, text: '4.5% higher' },
  { label: 'Communication latency', value: 18, text: '18% lower' },
  { label: 'Energy efficiency', value: 14, text: '14% better' },
];

export function ResearchVisual({ id }: { id: string }) {
  const flow = flows[id];
  if (!flow) return null;
  return <div className="research-visual">
    <figure>
      <div className="flow">
        <ul>{flow.inputs.map(item => <li key={item}>{item}</li>)}</ul>
        <ol>{flow.core.map(item => <li key={item}>{item}</li>)}</ol>
        <p>{flow.output}</p>
      </div>
      <figcaption>How the method fits together</figcaption>
    </figure>
    {id === 'ieee-paper' && <figure>
      <dl className="reported">{reported.map(item => <div key={item.label}><dt>{item.label}</dt><dd><span style={{ width: `${item.value * 5}%` }} />{item.text}</dd></div>)}</dl>
      <figcaption>As reported in the abstract, against static antenna baselines</figcaption>
    </figure>}
  </div>;
}
