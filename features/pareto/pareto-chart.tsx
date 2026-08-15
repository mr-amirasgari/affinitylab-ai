'use client';
import { useMemo, useState } from 'react';
import type { Variant } from '@/features/project/types';
import type { Objective } from './pareto';
import { paretoFront } from './pareto';

const objectiveLabel: Record<Objective,string> = { affinity:'Affinity', stability:'Stability', developability:'Developability', aggregationRisk:'Aggregation risk', confidence:'Confidence' };
const objectives = Object.keys(objectiveLabel) as Objective[];

export function ParetoChart({ variants }: { variants: Variant[] }) {
  const [x, setX] = useState<Objective>('affinity');
  const [y, setY] = useState<Objective>('stability');
  const [paretoOnly, setParetoOnly] = useState(false);
  const [selected, setSelected] = useState<Variant | null>(null);
  const front = useMemo(() => paretoFront(variants.filter(v=>v.predictions), [x,y]), [variants,x,y]);
  const ids = new Set(front.map(v=>v.id));
  const data = (paretoOnly ? front : variants.filter(v=>v.predictions)).slice(0, 140);
  const W=760,H=390,pad=45;
  const scaleX=(n:number)=>pad+n*(W-pad*2);
  const scaleY=(n:number)=>H-pad-n*(H-pad*2);
  const value=(v:Variant,o:Objective)=>v.predictions![o];
  const chartValue=(v:Variant,o:Objective)=>o==='aggregationRisk'?1-value(v,o):value(v,o);
  return <div>
    <div className="objective-controls"><select className="select" value={x} onChange={e=>setX(e.target.value as Objective)}>{objectives.map(o=><option key={o} value={o}>X: {objectiveLabel[o]}</option>)}</select><select className="select" value={y} onChange={e=>setY(e.target.value as Objective)}>{objectives.map(o=><option key={o} value={o}>Y: {objectiveLabel[o]}</option>)}</select><button className={`btn ${paretoOnly?'btn-soft':''}`} onClick={()=>setParetoOnly(v=>!v)}>{paretoOnly?'Showing Pareto only':'Show Pareto only'}</button></div>
    <div className="chart-box"><svg viewBox={`0 0 ${W} ${H}`} className="pareto-svg" role="img" aria-label="Pareto scatter chart">{[0,.25,.5,.75,1].map(t=><g key={t}><line className="chart-grid" x1={scaleX(t)} x2={scaleX(t)} y1={pad} y2={H-pad}/><line className="chart-grid" x1={pad} x2={W-pad} y1={scaleY(t)} y2={scaleY(t)}/><text className="chart-label" x={scaleX(t)-8} y={H-18}>{Math.round(t*100)}</text><text className="chart-label" x={10} y={scaleY(t)+4}>{Math.round(t*100)}</text></g>)}{data.map(v=>{const isP=ids.has(v.id); return <g key={v.id} onClick={()=>setSelected(v)}><circle className={`point ${isP?'point-pareto':'point-dominated'} ${selected?.id===v.id?'point-selected':''}`} cx={scaleX(chartValue(v,x))} cy={scaleY(chartValue(v,y))} r={isP?5:3.5}/></g>})}<text className="chart-label" x={W/2-35} y={H-4}>{objectiveLabel[x]} →</text><text className="chart-label" transform={`translate(13 ${H/2+35}) rotate(-90)`}>{objectiveLabel[y]} →</text></svg></div>
    <div className="kpi-row" style={{marginTop:10}}><span className="kpi-pill">Pareto candidates: <b>{front.length}</b></span><span className="kpi-pill">Displayed: <b>{data.length}</b></span>{selected && <span className="kpi-pill">Selected: <b>{selected.notation}</b> · A {Math.round(selected.predictions!.affinity*100)} · S {Math.round(selected.predictions!.stability*100)}</span>}</div>
  </div>;
}
