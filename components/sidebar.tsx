'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './icons';

type NavIcon = Parameters<typeof Icon>[0]['name'];
const groups: { label: string; items: { label: string; href: string; icon: NavIcon }[] }[] = [
  { label: 'Workspace', items: [{ label: 'Dashboard', href: '/', icon: 'dashboard' }] },
  { label: 'Design', items: [{ label: 'Antibody Analysis', href: '/analysis', icon: 'flask' }, { label: 'Mutation Design', href: '/mutation', icon: 'wand' }] },
  { label: 'Optimization', items: [{ label: 'Predictions', href: '/predictions', icon: 'sparkles' }, { label: 'Variant Ranking', href: '/ranking', icon: 'ranking' }, { label: 'Pareto Optimization', href: '/pareto', icon: 'scatter' }] },
  { label: 'Structure', items: [{ label: '3D Viewer', href: '/structure', icon: 'cube' }] },
  { label: 'Research', items: [{ label: 'Experimental Validation', href: '/validation', icon: 'check' }, { label: 'Benchmark', href: '/benchmark', icon: 'chart' }] },
];

export function Sidebar({ collapsed, mobileOpen, onCollapse, onNavigate }: { collapsed: boolean; mobileOpen: boolean; onCollapse: () => void; onNavigate: () => void }) {
  const path = usePathname();
  return <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
    <div className="sidebar-header">
      <Link href="/" className="brand" onClick={onNavigate} aria-label="AffinityLab dashboard">
        <span className="brand-mark"><Icon name="dna" size={19}/></span>
        <span className="brand-copy"><strong>AffinityLab</strong><small>Antibody engineering</small></span>
      </Link>
      <button className="icon-btn sidebar-collapse" onClick={onCollapse} aria-label="Collapse sidebar" title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        <Icon name={collapsed ? 'chevron-right' : 'chevron-left'} size={16}/>
      </button>
    </div>

    <div className="sidebar-content">
      <nav>{groups.map(group => <div className="nav-group" key={group.label}>
        <div className="nav-label">{group.label}</div>
        <div className="nav-list">{group.items.map(item => <Link onClick={onNavigate} className={`nav-item ${path === item.href ? 'active' : ''}`} href={item.href} key={item.href} title={collapsed ? item.label : undefined}>
          <span className="nav-icon"><Icon name={item.icon}/></span><span className="nav-text">{item.label}</span>
        </Link>)}</div>
      </div>)}</nav>
    </div>

    <div className="sidebar-footer">
      <div className="prototype-card">
        <span className="prototype-icon"><Icon name="shield" size={16}/></span>
        <div className="prototype-copy"><strong>Defense prototype</strong><small>Static · No backend</small></div>
      </div>
    </div>
  </aside>;
}
