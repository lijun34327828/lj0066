import { useAssetStore } from '@/store/useAssetStore';
import type { PeriodType } from '@/types';

const periods: { value: PeriodType; label: string }[] = [
  { value: 'month', label: '月度' },
  { value: 'quarter', label: '季度' },
];

export default function PeriodSwitcher() {
  const { period, setPeriod } = useAssetStore();

  return (
    <div className="flex items-center gap-1 p-1 rounded-md bg-dash-card border border-dash-border/50">
      {periods.map((p) => (
        <button
          key={p.value}
          onClick={() => setPeriod(p.value)}
          className={`px-4 py-1.5 text-sm rounded transition-all duration-300 ${
            period === p.value
              ? 'bg-dash-cyan/20 text-dash-cyan shadow-glow-cyan'
              : 'text-dash-text-secondary hover:text-dash-text'
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
