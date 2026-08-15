import type { Metadata } from 'next';
import './globals.css';
import { ProjectProvider } from '@/features/project/project-context';
import { AppShell } from '@/components/app-shell';

export const metadata: Metadata = {
  title: 'AffinityLab AI',
  description: 'AI-guided virtual antibody affinity maturation — defense prototype',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ProjectProvider><AppShell>{children}</AppShell></ProjectProvider></body></html>;
}
