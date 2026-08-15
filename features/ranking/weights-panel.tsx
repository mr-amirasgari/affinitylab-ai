import type { RankingWeights } from '@/features/project/types';
const labels: [keyof RankingWeights, string][] = [['affinity','Affinity'],['stability','Stability'],['developability','Developability'],['aggregationRisk','Aggregation risk']];
export function WeightsPanel({ weights, onChange }: { weights: RankingWeights; onChange: (weights: RankingWeights) => void }) {
  const total = Object.values(weights).reduce((a,b)=>a+b,0);
  return <div>{labels.map(([key,label]) => <div className="weight-row" key={key}><b>{label}</b><input aria-label={label} type="range" min="0" max="100" value={Math.round(weights[key] * 100)} onChange={(e)=>onChange({...weights,[key]:Number(e.target.value)/100})}/><span>{Math.round(weights[key]*100)}%</span></div>)}<div className="helper">Weights are normalized automatically during ranking. Current raw total: {Math.round(total*100)}%.</div></div>;
}
