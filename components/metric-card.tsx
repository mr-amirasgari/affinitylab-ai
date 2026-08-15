import { Icon } from './icons';
type IconName = Parameters<typeof Icon>[0]['name'];
export function MetricCard({ label, value, detail, icon = 'chart' }: { label: string; value: string | number; detail: string; icon?: IconName }) {
  return <div className="metric-card"><div className="metric-top"><div className="metric-label">{label}</div><span className="metric-icon"><Icon name={icon} size={16}/></span></div><div className="metric-value">{value}</div><div className="metric-detail">{detail}</div></div>;
}
