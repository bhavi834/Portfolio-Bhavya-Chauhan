import { ArrowUpRight, ChevronDown, FileText } from 'lucide-react';
import { research } from '../data';
import { CopyButton } from './copy-button';
import { DocumentPreview } from './document-preview';
import { ResearchVisual } from './research-visual';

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
        <ResearchVisual id={item.id} />
        <ul className="tags" aria-label="Topics">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <ol className="research-timeline" aria-label="Timeline">{item.timeline.map(step => <li key={step.what}><strong>{step.when}</strong>{step.what}</li>)}</ol>
        <details className="disclosure">
          <summary>Method in four steps <ChevronDown size={15} aria-hidden="true" /></summary>
          <ol className="method">{item.method.map(step => <li key={step.title}><strong>{step.title}</strong><p>{step.detail}</p></li>)}</ol>
        </details>
        <details className="disclosure">
          <summary>Abstract, as published <ChevronDown size={15} aria-hidden="true" /></summary>
          <p>{item.abstract}</p>
        </details>
        <details className="disclosure">
          <summary>Citation formats <ChevronDown size={15} aria-hidden="true" /></summary>
          <div className="citations">
            <h4>IEEE</h4><p>{item.citation.text}</p>
            <h4>APA</h4><p>{item.citation.apa}</p>
            <CopyButton value={item.citation.apa} label={`APA: copy citation, ${item.short}`} text="Copy APA" />
            <a className="text-link" href={`data:application/x-bibtex;charset=utf-8,${encodeURIComponent(item.citation.bibtex)}`} download={`chauhan-2026-${item.id}.bib`}>Download .bib file</a>
            <pre tabIndex={0} aria-label={`BibTeX for ${item.short}`}>{item.citation.bibtex}</pre>
          </div>
        </details>
        <div className="research-actions">
          {item.links.map((link, index) => <a key={link.href} className={`button small ${index === 0 ? 'primary' : 'secondary'}`} href={link.href} aria-label={`${link.label}: ${item.title}`} target="_blank" rel="noopener noreferrer">
            {link.label} {link.href.endsWith('.pdf') ? <FileText size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
          </a>)}
          <CopyButton value={item.citation.text} label={`Cite: copy citation, ${item.short}`} text="Cite" />
          <CopyButton value={item.citation.bibtex} label={`BibTeX: copy entry, ${item.short}`} text="BibTeX" />
          <CopyButton value={`/#${item.id}`} label={`Share: copy link to ${item.short}`} text="Share" />
        </div>
      </div>
    </article>)}</div>
  </>;
}
