import type { Variant } from '@/features/project/types';
const pct = (n?: number) => n === undefined ? '—' : `${Math.round(n * 100)}%`;
export function PredictionTable({ variants, limit = 80 }: { variants: Variant[]; limit?: number }) {
  return <div className="table-wrap"><table className="table"><thead><tr><th>VARIANT</th><th>AFFINITY</th><th>STABILITY</th><th>DEVELOPABILITY</th><th>AGG. RISK</th><th>CONFIDENCE</th></tr></thead><tbody>{variants.filter((v) => v.predictions).slice(0, limit).map((v) => <tr key={v.id}><td className="mono"><b>{v.notation}</b></td><td>{pct(v.predictions?.affinity)}</td><td>{pct(v.predictions?.stability)}</td><td>{pct(v.predictions?.developability)}</td><td>{pct(v.predictions?.aggregationRisk)}</td><td>{pct(v.predictions?.confidence)}</td></tr>)}</tbody></table></div>;
}
