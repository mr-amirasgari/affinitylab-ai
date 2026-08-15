import type { Variant } from '@/features/project/types';
export function MutationTable({ variants, limit = 80 }: { variants: Variant[]; limit?: number }) {
  return <div className="table-wrap"><table className="table"><thead><tr><th>VARIANT</th><th>CHAIN</th><th>POSITION</th><th>WT</th><th>MUTANT</th><th>REGION</th></tr></thead><tbody>{variants.slice(0, limit).map((v) => <tr key={v.id}><td className="mono"><b>{v.notation}</b></td><td>{v.chain}</td><td>{v.position}</td><td>{v.wildType}</td><td>{v.mutant}</td><td>{v.cdrLabel ?? 'Framework'}</td></tr>)}</tbody></table></div>;
}
