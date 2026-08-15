'use client';
import { usePathname } from 'next/navigation';
import { useProject } from '@/features/project/project-context';
import { StatusBadge } from './status-badge';
import { Icon } from './icons';

const routeNames: Record<string, string> = {
  '/': 'Dashboard', '/analysis': 'Antibody Analysis', '/mutation': 'Mutation Design',
  '/predictions': 'Predictions', '/ranking': 'Variant Ranking', '/pareto': 'Pareto Optimization',
  '/structure': '3D Viewer', '/validation': 'Experimental Validation', '/benchmark': 'Benchmark',
};

export function Topbar({ theme, onThemeToggle, onMobileMenu }: { theme: 'light' | 'dark'; onThemeToggle: () => void; onMobileMenu: () => void }) {
  const { activeProject } = useProject();
  const pathname = usePathname();
  const pageName = routeNames[pathname] ?? 'Workspace';
  return <header className="topbar">
    <div className="topbar-left">
      <button className="icon-btn mobile-menu" onClick={onMobileMenu} aria-label="Open navigation"><Icon name="menu"/></button>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <span>AffinityLab</span><Icon name="chevron-right" size={14}/><strong>{pageName}</strong>
      </nav>
    </div>
    <div className="topbar-right">
      {activeProject && <div className="project-chip"><Icon name="folder" size={15}/><span>{activeProject.name}</span></div>}
      {activeProject?.isDemo && <StatusBadge kind="demo"/>}
      <button className="icon-btn" onClick={onThemeToggle} aria-label="Toggle theme" title={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17}/></button>
      <span className="avatar" title="Researcher">RA</span>
    </div>
  </header>;
}
