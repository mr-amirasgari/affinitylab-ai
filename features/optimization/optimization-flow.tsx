'use client';
import { useProject } from '@/features/project/project-context';
import { buildOptimizationRound } from './rounds';
export function OptimizationFlow() {
  const {activeProject,updateActiveProject}=useProject();
  if(!activeProject) return null;
  const r=buildOptimizationRound(activeProject.variants,activeProject.optimizationRound);
  const nodes:[string,number][]=[['Generated',r.generated],['Predicted',r.predicted],['Filtered',r.filtered],['Pareto',r.pareto],['Selected',r.selected]];
  return <div><div className="opt-flow"><div className="opt-node"><small>Round</small><b>{r.round}</b><small>Wild Type</small></div>{nodes.map(([label,count])=><div style={{display:'contents'}} key={label}><div className="opt-arrow">→</div><div className="opt-node"><small>{label}</small><b>{count}</b><small>candidates</small></div></div>)}</div><button className="btn btn-soft" style={{marginTop:12}} onClick={()=>updateActiveProject(p=>({...p,optimizationRound:p.optimizationRound+1}))}>Run Next Demo Round</button></div>;
}
