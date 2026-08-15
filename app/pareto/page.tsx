'use client';
import { useProject } from '@/features/project/project-context';
import { ParetoChart } from '@/features/pareto/pareto-chart';
import { OptimizationFlow } from '@/features/optimization/optimization-flow';
import { StatusBadge } from '@/components/status-badge';
export default function ParetoPage(){const {activeProject}=useProject();if(!activeProject)return <div className="empty">Open a project first.</div>;return <div><div className="page-head"><div><h1>Pareto Optimization</h1><p>Explore trade-offs without collapsing every objective into one score. Aggregation risk is treated as a minimization objective.</p></div><StatusBadge kind="simulated"/></div><section className="card"><ParetoChart variants={activeProject.variants}/></section><section className="card" style={{marginTop:16}}><div className="page-head" style={{marginBottom:12}}><div><h3>Iterative optimization workflow</h3><p>A deterministic demonstration of how rounds can narrow the search space.</p></div><StatusBadge kind="demo"/></div><OptimizationFlow/></section></div>}
