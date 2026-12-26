import { ArrowUp } from 'lucide-react';

/** A reading progress bar and a way back up. Both are driven by CSS scroll timelines. */
export function PageControls() {
  return <>
    <div className="progress" aria-hidden="true" />
    <a className="to-top" href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
  </>;
}
