import type { CdrRange, Chain } from '@/features/project/types';

export function SequenceViewer({ sequence, chain, cdrRanges }: { sequence: string; chain: Chain; cdrRanges: CdrRange[] }) {
  const inCdr = (position: number) => cdrRanges.find((r) => r.chain === chain && position >= r.start && position <= r.end);
  return <div>
    <div className="sequence-box">{sequence.split('').map((aa, i) => { const cdr = inCdr(i + 1); return <span key={i} className={`residue ${cdr ? 'cdr' : ''}`} title={`${chain} ${aa}${i + 1}${cdr ? ` · ${cdr.label}` : ''}`}>{aa}</span>; })}</div>
    <div className="legend"><span className="legend-chip"><span className="legend-dot"/>Demo-annotated CDR region</span><span>Hover residues for 1-based positions</span></div>
  </div>;
}
