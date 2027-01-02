const lenses = [
  { id: 'engineer', word: 'Engineer.', text: 'I build full-stack applications and AI systems, from alert correlation to hard-hat detection.', href: '#projects', link: 'See the systems',
    notes: ['AlertLens, SafeVision and RESTOVYN', 'Internships at Grids Apps and ONGC'] },
  { id: 'researcher', word: 'Researcher.', text: 'I publish research on some of the ideas behind the systems, from market prediction to federated learning.', href: '#research', link: 'Read the record',
    notes: ['Published patent application', 'IEEE GCON 2026 conference paper'] },
  { id: 'builder', word: 'Builder.', text: 'I like a deadline and a working demo: a first and a second place at hackathons, and teams and placement drives to organise besides.', href: '#achievements', link: 'See the placings',
    notes: ['First at Indo-Swiss, second at HPE Synergy', 'Student Research Forum and IAESTE'] },
];

/** Three ways to read the same person. Radio buttons and CSS do all the work, so it costs no JavaScript. */
export function HeroLens() {
  return <fieldset className="lens">
    <legend className="sr-only">Choose how to read this portfolio</legend>
    <div className="lens-words">{lenses.map((lens, index) => <label key={lens.id}>
      <input type="radio" name="lens" id={`lens-${lens.id}`} value={lens.id} defaultChecked={index === 0} />
      <span>{lens.word}</span>
    </label>)}</div>
    {lenses.map(lens => <div key={lens.id} className="lens-panel" data-lens={lens.id}>
      <p>{lens.text}</p>
      <ul>{lens.notes.map(note => <li key={note}>{note}</li>)}<li className="lens-link"><a className="text-link" href={lens.href}>{lens.link}</a></li></ul>
    </div>)}
  </fieldset>;
}
