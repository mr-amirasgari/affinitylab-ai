'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { AntibodyProject } from './types';
import { cloneDemoProject } from './demo-project';
import { loadActiveId, loadProjects, saveActiveId, saveProjects } from './storage';

type ProjectContextValue = {
  activeProject: AntibodyProject | null;
  projects: AntibodyProject[];
  openDemoProject: () => void;
  createProject: (input: { name: string; targetName: string }) => { ok: boolean; error?: string };
  updateActiveProject: (updater: (project: AntibodyProject) => AntibodyProject) => void;
};

const Ctx = createContext<ProjectContextValue | null>(null);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<AntibodyProject[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadProjects();
    setProjects(loaded);
    setActiveId(loadActiveId());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveProjects(projects);
    saveActiveId(activeId);
  }, [projects, activeId, hydrated]);

  const activeProject = projects.find((p) => p.id === activeId) ?? null;

  const value = useMemo<ProjectContextValue>(() => ({
    activeProject,
    projects,
    openDemoProject() {
      const demo = cloneDemoProject();
      setProjects((prev) => [demo, ...prev.filter((p) => p.id !== demo.id)]);
      setActiveId(demo.id);
    },
    createProject({ name, targetName }) {
      const clean = name.trim();
      if (!clean) return { ok: false, error: 'Project name is required.' };
      if (projects.some((p) => p.name.toLowerCase() === clean.toLowerCase())) return { ok: false, error: 'A project with this name already exists.' };
      const now = new Date().toISOString();
      const project: AntibodyProject = {
        id: `project-${Date.now()}`,
        name: clean,
        targetName: targetName.trim() || 'Unspecified target',
        heavySequence: '', lightSequence: '', cdrRanges: [], variants: [],
        rankingWeights: { affinity: 0.45, stability: 0.25, developability: 0.2, aggregationRisk: 0.1 },
        selectedVariantIds: [], validationRecords: [], optimizationRound: 0,
        createdAt: now, updatedAt: now, isDemo: false,
      };
      setProjects((prev) => [project, ...prev]);
      setActiveId(project.id);
      return { ok: true };
    },
    updateActiveProject(updater) {
      if (!activeId) return;
      setProjects((prev) => prev.map((p) => p.id === activeId ? { ...updater(p), updatedAt: new Date().toISOString() } : p));
    },
  }), [activeProject, projects, activeId]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProject() {
  const value = useContext(Ctx);
  if (!value) throw new Error('useProject must be used inside ProjectProvider');
  return value;
}
