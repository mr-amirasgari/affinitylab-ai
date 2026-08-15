'use client';
import { useEffect, useState } from 'react';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';

type Theme = 'light' | 'dark';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('light');
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('affinitylab-theme') as Theme | null;
    const storedCollapsed = window.localStorage.getItem('affinitylab-sidebar');
    if (storedTheme === 'dark' || storedTheme === 'light') setTheme(storedTheme);
    if (storedCollapsed === 'collapsed') setCollapsed(true);
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (!initialized) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('affinitylab-theme', theme);
  }, [theme, initialized]);

  useEffect(() => {
    if (!initialized) return;
    window.localStorage.setItem('affinitylab-sidebar', collapsed ? 'collapsed' : 'expanded');
  }, [collapsed, initialized]);

  return <div className="app-shell" data-collapsed={collapsed ? 'true' : 'false'} data-mobile-open={mobileOpen ? 'true' : 'false'}>
    <Sidebar collapsed={collapsed} mobileOpen={mobileOpen} onCollapse={() => setCollapsed(v => !v)} onNavigate={() => setMobileOpen(false)} />
    <div className="sidebar-scrim" onClick={() => setMobileOpen(false)} />
    <div className="main-shell">
      <Topbar theme={theme} onThemeToggle={() => setTheme(v => v === 'dark' ? 'light' : 'dark')} onMobileMenu={() => setMobileOpen(true)} />
      <main className="page-wrap">{children}</main>
    </div>
  </div>;
}
