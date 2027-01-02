import type { DocumentPages } from '../data';
import { DocumentPreview } from './document-preview';

/** A certificate held on this site, shown in the document viewer. Its image loads only once opened. */
export function CertificatePreview({ title, document }: { title: string; document: DocumentPages }) {
  return <DocumentPreview title={title} document={document} variant="certificate" />;
}
