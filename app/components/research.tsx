import { ArrowUpRight, ChevronDown, FileText } from 'lucide-react';
import { research } from '../data';
import { CopyButton } from './copy-button';
import { DocumentPreview } from './document-preview';
import { ResearchVisual } from './research-visual';

/** Two matched cards. Each opens into the method, the published abstract and the citations. */
export function Research() {
  return <div className="research-list">{research.map(item => {
    const facts = item.facts.filter(fact => !['Authors', 'Inventors', 'Applicant', 'Filed'].includes(fact.label));
    const more = item.facts.filter(fact => !facts.includes(fact));
    const copy = item.facts.find(fact => fact.copy);
    return <article key={item.id} id={item.id} className="tile research-card" aria-labelledby={`${item.id}-title`}>
      <p className="research-status">{item.status}</p>
      <h3 id={`${item.id}-title`}>{item.title}</h3>
      <p className="tile-text">{item.summary}</p>
      <dl className="research-facts">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
      <details className="disclosure">
        <summary>Method, abstract and citations <ChevronDown size={15} aria-hidden="true" /></summary>
        <dl className="research-facts">{more.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
        <ResearchVisual id={item.id} />
        <h4>Method</h4>
        <ol className="method">{item.method.map(step => <li key={step.title}><strong>{step.title}</strong><p>{step.detail}</p></li>)}</ol>
        <h4>Abstract, as published</h4>
        <p className="tile-text">{item.abstract}</p>
        <div className="citations">
          <h4>IEEE</h4><p>{item.citation.text}</p>
          <h4>APA</h4><p>{item.citation.apa}</p>
          <div className="tile-actions">
            <CopyButton value={item.citation.apa} label={`Copy APA citation, ${item.short}`} text="Copy APA" />
            <CopyButton value={item.citation.bibtex} label={`Copy BibTeX entry, ${item.short}`} text="Copy BibTeX" />
            <a className="text-link" href={`data:application/x-bibtex;charset=utf-8,${encodeURIComponent(item.citation.bibtex)}`} download={`chauhan-2026-${item.id}.bib`}>Download .bib file</a>
          </div>
        </div>
        {item.preview && <DocumentPreview title={item.title} document={item.preview} variant="thumb" />}
      </details>
      <footer className="tile-actions">
        {item.links.map(link => <a key={link.href} className="button primary small" href={link.href} aria-label={`View publication: ${item.title}`} target="_blank" rel="noopener noreferrer">
          View publication {link.href.endsWith('.pdf') ? <FileText size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
        </a>)}
        {item.id === 'patent' && copy
          ? <CopyButton value={copy.value} label={`Copy number: ${copy.label}`} text="Copy number" />
          : <CopyButton value={item.citation.text} label={`Copy citation, ${item.short}`} text="Copy citation" />}
        <CopyButton value={`/#${item.id}`} label={`Share: copy link to ${item.short}`} text="Share" />
      </footer>
    </article>;
  })}</div>;
}
