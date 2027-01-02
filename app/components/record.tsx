const kinds = [{ id: 'all', label: 'Everything' }, { id: 'work', label: 'Work' }, { id: 'study', label: 'Education' }, { id: 'research', label: 'Research' }, { id: 'awards', label: 'Awards' }];

// Only dated events. Each comes from the resume, a certificate or a published record.
const events = [
  { date: '2020 to 2021', title: 'The Tonsbridge School', text: 'Lower secondary, Dehradun.', kind: 'study', href: '#education' },
  { date: '2022 to 2023', title: 'Mata Kasturi Devi School', text: 'Upper secondary, New Delhi.', kind: 'study', href: '#education' },
  { date: '2023', title: 'Began at Manipal University Jaipur', text: 'Computer and Communication Engineering.', kind: 'study', href: '#education' },
  { date: '2024 to 2026', title: 'Student Excellence Award', text: 'Recognized three times.', kind: 'awards', href: '#achievements' },
  { date: 'Jun 2025', title: 'SAP ABAP intern, ONGC', text: 'Vendor, EMD and tender management in New Delhi.', kind: 'work', href: '#experience' },
  { date: '11 Apr 2026', title: 'Patent application filed', text: 'Stock market trend prediction.', kind: 'research', href: '#patent' },
  { date: '22 May 2026', title: 'Patent application published', text: 'In the Patent Office Journal.', kind: 'research', href: '#patent' },
  { date: 'Jun 2026', title: 'Software intern, Grids Apps', text: 'Next.js and React modules for a multi-tenant CMS.', kind: 'work', href: '#experience' },
  { date: '2026', title: '1st at Research Commit for Good', text: 'Indo-Swiss hackathon.', kind: 'awards', href: '#achievements' },
  { date: '30 Jul 2026', title: '2nd at HPE Synergy', text: 'With Team SpaceX.', kind: 'awards', href: '#achievements' },
];

/** The dated record, oldest first, filtered by CSS. */
export function Record() {
  return <div className="record">
    <div className="record-head">
      <h3>The dated record</h3>
      <div className="record-filter" role="radiogroup" aria-label="Filter the record">{kinds.map((kind, index) => <label key={kind.id}>
        <input type="radio" name="record" value={kind.id} id={`record-${kind.id}`} defaultChecked={index === 0} /><span>{kind.label}</span>
      </label>)}</div>
    </div>
    <ol tabIndex={0} aria-label="Dated events, oldest first">{events.map(event => <li key={event.title} data-kind={event.kind}>
      <time>{event.date}</time>
      <a href={event.href}>{event.title}</a>
      <p>{event.text}</p>
    </li>)}</ol>
  </div>;
}
