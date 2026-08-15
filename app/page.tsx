'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProject } from '@/features/project/project-context';
import { MetricCard } from '@/components/metric-card';
import { WorkflowStrip } from '@/components/workflow-strip';
import { StatusBadge } from '@/components/status-badge';
import { Icon } from '@/components/icons';

export default function Dashboard() {
  const router = useRouter();
  const { activeProject, openDemoProject, createProject } = useProject();
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [error, setError] = useState('');

  const pareto = activeProject?.variants.filter(v => v.isPareto).length ?? 0;
  const validated = activeProject?.validationRecords.filter(v => v.comparisonComplete).length ?? 0;

  const open = () => {
    openDemoProject();
    router.push('/analysis');
  };

  const create = () => {
    const result = createProject({ name, targetName: target });
    if (!result.ok) {
      setError(result.error ?? 'Could not create project');
      return;
    }
    setError('');
    router.push('/analysis');
  };

  return <div className="grid" style={{ gap: 16 }}>
    <div className="page-head">
      <div>
        <h1>Dashboard</h1>
        <p>Prototype workspace for AI-guided virtual antibody affinity maturation.</p>
      </div>
      <StatusBadge kind="demo" />
    </div>

    <section className="hero">
      <span className="section-kicker">DEFENSE MVP · RESEARCH PROTOTYPE</span>
      <h1>AI-Driven Virtual Antibody Affinity Maturation</h1>
      <p>Explore sequence-aware mutation design, simulated prediction, multi-objective ranking and experimental validation in one research workflow.</p>
      <div className="hero-actions">
        <button className="btn btn-primary" onClick={open}><Icon name="folder" size={15}/>Open HER2 Demo</button>
        <button className="btn" onClick={() => document.getElementById('new-project')?.scrollIntoView({ behavior: 'smooth' })}><Icon name="flask" size={15}/>New Project</button>
      </div>
    </section>

    <section className="grid grid-4 metrics">
      <MetricCard icon="folder" label="ACTIVE PROJECT" value={activeProject?.name ?? '—'} detail={activeProject ? activeProject.targetName : 'Open the prepared demo'} />
      <MetricCard icon="wand" label="GENERATED VARIANTS" value={activeProject?.variants.length ?? 0} detail="Single substitutions" />
      <MetricCard icon="scatter" label="PARETO CANDIDATES" value={pareto} detail="Client-side calculation" />
      <MetricCard icon="check" label="VALIDATION STATUS" value={`${validated}/${activeProject?.validationRecords.length ?? 0}`} detail="Experimentally compared" />
    </section>

    <WorkflowStrip active={activeProject ? 3 : 0} />

    <section className="grid grid-2">
      <div className="card">
        <span className="section-kicker">PROTOTYPE STATUS</span>
        <h2>Defense-ready computational flow</h2>
        <p>The prepared HER2 project uses deterministic simulated predictions while FASTA parsing, mutation enumeration, weighted ranking and Pareto filtering run locally in the browser.</p>
        <div className="research-note"><b>Scientific boundary:</b> affinity, stability and developability scores are explicitly marked as simulated and must not be presented as experimental results.</div>
        <div className="kpi-row" style={{ marginTop: 12 }}>
          <span className="kpi-pill"><Icon name="database" size={13}/>LocalStorage</span>
          <span className="kpi-pill"><Icon name="shield" size={13}/>No backend</span>
          <span className="kpi-pill"><Icon name="sparkles" size={13}/>Simulated AI layer</span>
        </div>
      </div>

      <div className="card" id="new-project">
        <span className="section-kicker">LOCAL WORKSPACE</span>
        <h2>Create project</h2>
        <p>Start an empty project and add antibody sequences on the next step.</p>
        <div className="field">
          <label>Project name</label>
          <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. EGFR Antibody Study" />
        </div>
        <div className="field" style={{ marginTop: 10 }}>
          <label>Target</label>
          <input className="input" value={target} onChange={e => setTarget(e.target.value)} placeholder="e.g. EGFR" />
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={create}>Create Project<Icon name="arrow-right" size={14}/></button>
        <p className="helper" style={{ marginTop: 8 }}>Project data stays in this browser using LocalStorage.</p>
      </div>
    </section>
  </div>;
}
