import { Panel } from 'rsuite';
import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper: string;
  accent?: 'gold' | 'green' | 'blue' | 'slate';
  icon?: ReactNode;
}

export function StatCard({
  label,
  value,
  helper,
  accent = 'slate',
  icon,
}: StatCardProps) {
  return (
    <Panel bordered className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__header">
        <span className="stat-card__label">{label}</span>
        {icon ? <span className="stat-card__icon">{icon}</span> : null}
      </div>
      <div className="stat-card__value">{value}</div>
      <div className="stat-card__helper">{helper}</div>
    </Panel>
  );
}
