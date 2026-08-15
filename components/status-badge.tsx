export type StatusKind = 'demo' | 'simulated' | 'experimental' | 'validated' | 'example';
const text: Record<StatusKind, string> = {
  demo: 'Demo', simulated: 'Simulated', experimental: 'Experimental', validated: 'Validated', example: 'Example',
};
export function StatusBadge({ kind }: { kind: StatusKind }) {
  return <span className={`status-badge status-${kind}`}><span className="badge-dot"/>{text[kind]}</span>;
}
