import type { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  unit?: string;
  accent?: string;
}

export default function StatCard({ icon, label, value, unit, accent = '#2dd4bf' }: StatCardProps) {
  return (
    <div className="glass-panel p-4 flex flex-col gap-2 hover:border-emerald/40 transition-colors duration-300">
      <div className="flex items-center justify-between">
        <span className="text-mist-dim text-xs font-medium">{label}</span>
        <span style={{ color: accent }}>{icon}</span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="stat-num text-2xl font-bold text-mist">{value}</span>
        {unit && <span className="text-xs text-mist-faint">{unit}</span>}
      </div>
    </div>
  );
}
