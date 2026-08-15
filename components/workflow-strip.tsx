import { Icon } from './icons';
const stages = ['Sequence', 'Design', 'Predict', 'Optimize', 'Validate'];
export function WorkflowStrip({ active = 2 }: { active?: number }) {
  return <div className="workflow-card"><div className="workflow-header"><div><span className="section-kicker">WORKFLOW</span><h3>Affinity maturation pipeline</h3></div><span className="helper">Client-side defense flow</span></div><div className="workflow-strip">{stages.map((s, i) => <div key={s} className={`workflow-step ${i <= active ? 'done' : ''}`}><span className="workflow-index">{i < active ? <Icon name="check" size={13}/> : i + 1}</span><b>{s}</b>{i < stages.length - 1 && <span className="workflow-line"/>}</div>)}</div></div>;
}
