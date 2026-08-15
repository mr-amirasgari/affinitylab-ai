import type { ReactNode, SVGProps } from 'react';

type IconName =
  | 'dashboard' | 'flask' | 'wand' | 'sparkles' | 'ranking' | 'scatter'
  | 'cube' | 'check' | 'chart' | 'panel-left' | 'menu' | 'sun' | 'moon'
  | 'chevron-left' | 'chevron-right' | 'database' | 'folder' | 'shield'
  | 'circle-dot' | 'arrow-right' | 'upload' | 'dna';

const paths: Record<IconName, ReactNode> = {
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  flask: <><path d="M9 3h6"/><path d="M10 3v6l-5 8.4A2.4 2.4 0 0 0 7.1 21h9.8a2.4 2.4 0 0 0 2.1-3.6L14 9V3"/><path d="M8 14h8"/></>,
  wand: <><path d="m15 4 5 5L8.5 20.5a2.1 2.1 0 0 1-3-3Z"/><path d="m13 6 5 5"/><path d="M6 4v3"/><path d="M4.5 5.5h3"/><path d="M19 15v3"/><path d="M17.5 16.5h3"/></>,
  sparkles: <><path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3Z"/><path d="m19 14 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8Z"/><path d="m5 14 .7 1.8L7.5 16.5l-1.8.7L5 19l-.7-1.8-1.8-.7 1.8-.7Z"/></>,
  ranking: <><path d="M4 6h12"/><path d="M4 12h9"/><path d="M4 18h6"/><path d="m18 9 3-3 3 3" transform="translate(-2 5)"/></>,
  scatter: <><path d="M4 20V4"/><path d="M4 20h16"/><circle cx="9" cy="14" r="1.5"/><circle cx="13" cy="10" r="1.5"/><circle cx="17" cy="7" r="1.5"/><circle cx="17" cy="14" r="1.5"/></>,
  cube: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m4.5 7.8 7.5 4.3 7.5-4.3"/><path d="M12 12v9"/></>,
  check: <><path d="M20 6 9 17l-5-5"/></>,
  chart: <><path d="M4 19V9"/><path d="M10 19V5"/><path d="M16 19v-7"/><path d="M22 19H2"/></>,
  'panel-left': <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></>,
  menu: <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>,
  'chevron-left': <path d="m15 18-6-6 6-6"/>,
  'chevron-right': <path d="m9 18 6-6-6-6"/>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></>,
  folder: <><path d="M3 6h6l2 2h10v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 8V6a2 2 0 0 1 2-2h4l2 2"/></>,
  shield: <><path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z"/><path d="m9 12 2 2 4-4"/></>,
  'circle-dot': <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/></>,
  'arrow-right': <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
  upload: <><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M5 20h14"/></>,
  dna: <><path d="M7 3c0 6 10 12 10 18"/><path d="M17 3c0 6-10 12-10 18"/><path d="M8 7h8"/><path d="M7 17h10"/><path d="M9 12h6"/></>,
};

export function Icon({ name, size = 18, ...props }: SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
