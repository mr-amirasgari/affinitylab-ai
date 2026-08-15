import type { AntibodyProject } from './types';
const KEY = 'affinitylab.projects.v1';
const ACTIVE_KEY = 'affinitylab.active.v1';

export function loadProjects(storage?: Storage): AntibodyProject[] {
  try {
    const s = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!s) return [];
    const raw = s.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
export function saveProjects(projects: AntibodyProject[], storage?: Storage) {
  try {
    const s = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    s?.setItem(KEY, JSON.stringify(projects));
  } catch { /* local storage can be unavailable */ }
}
export function loadActiveId(storage?: Storage) {
  try { return (storage ?? window.localStorage).getItem(ACTIVE_KEY); } catch { return null; }
}
export function saveActiveId(id: string | null, storage?: Storage) {
  try {
    const s = storage ?? window.localStorage;
    if (id) s.setItem(ACTIVE_KEY, id); else s.removeItem(ACTIVE_KEY);
  } catch { /* ignore */ }
}
