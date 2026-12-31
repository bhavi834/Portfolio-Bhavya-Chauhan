import { ArrowUpRight, ChevronDown, FileText } from 'lucide-react';
import { research } from '../data';
import { CopyButton } from './copy-button';
import { DocumentPreview } from './document-preview';

export function Research() {
  return <>
    <nav className="research-nav" aria-label="Research items">
      {research.map(item => <a key={item.id} href={`#${item.id}`}>{item.short}</a>)}
    </nav>
    <div className="research-list">{research.map(item => <article key={item.id} id={item.id} className="research-card" aria-labelledby={`${item.id}-title`}>
      {item.preview
        ? <DocumentPreview title={item.title} document={item.preview} variant="thumb" />
        : <div className="research-cover" aria-hidden="true"><strong>IEEE<br />GCON</strong><span>2026</span></div>}
      <div className="research-head">
        <p className="research-status">{item.status}</p>
        <h3 id={`${item.id}-title`}>{item.title}</h3>
      </div>
      <div className="research-body">
        <dl className="research-facts">{item.facts.map(fact => <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}{fact.copy && <CopyButton value={fact.value} label={`Copy ${fact.label}`} />}</dd>
        </div>)}</dl>
        <details className="disclosure">
          <summary>Abstract, as published <ChevronDown size={15} aria-hidden="true" /></summary>
          <p>{item.abstract}</p>
        </details>
        <details className="disclosure">
          <summary>Citation formats <ChevronDown size={15} aria-hidden="true" /></summary>
          <div className="citations">
            <p>{item.citation.text}</p>
            <pre tabIndex={0} aria-label={`BibTeX for ${item.short}`}>{item.citation.bibtex}</pre>
          </div>
        </details>
        <div className="research-actions">
          {item.links.map((link, index) => <a key={link.href} className={`button small ${index === 0 ? 'primary' : 'secondary'}`} href={link.href} aria-label={`${link.label}: ${item.title}`} target="_blank" rel="noopener noreferrer">
            {link.label} {link.href.endsWith('.pdf') ? <FileText size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
          </a>)}
          <CopyButton value={item.citation.text} label={`Copy citation: ${item.short}`} text="Cite" />
          <CopyButton value={item.citation.bibtex} label={`Copy BibTeX: ${item.short}`} text="BibTeX" />
        </div>
      </div>
    </article>)}</div>
  </>;
}
