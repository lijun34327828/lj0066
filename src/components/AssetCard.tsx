import { Building2, Plane, Palette, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import type { AssetCategoryInfo } from '@/types';
import { formatCurrency, formatPercent } from '@/utils/format';

const iconMap = {
  realEstate: Building2,
  aircraft: Plane,
  artwork: Palette,
  financial: TrendingUp,
};

const colorMap = {
  realEstate: '#00d4ff',
  aircraft: '#ffc107',
  artwork: '#ff6b9d',
  financial: '#00ff88',
};

interface AssetCardProps {
  data: AssetCategoryInfo;
  onClick?: () => void;
}

export default function AssetCard({ data, onClick }: AssetCardProps) {
  const Icon = iconMap[data.id];
  const color = colorMap[data.id];
  const isProfit = data.changeRate >= 0;

  return (
    <div
      onClick={onClick}
      className={`dash-card cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 p-5 ${
        data.isWarning ? 'warning-pulse border-dash-warning/60' : ''
      }`}
    >
      <div className="dash-card-corner tl" style={{ borderColor: data.isWarning ? '#ffd93d' : color }} />
      <div className="dash-card-corner tr" style={{ borderColor: data.isWarning ? '#ffd93d' : color }} />
      <div className="dash-card-corner bl" style={{ borderColor: data.isWarning ? '#ffd93d' : color }} />
      <div className="dash-card-corner br" style={{ borderColor: data.isWarning ? '#ffd93d' : color }} />

      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{
            backgroundColor: `${color}20`,
            boxShadow: `0 0 20px ${color}30`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>

        {data.isWarning && (
          <div className="flex items-center gap-1 px-2 py-1 rounded bg-dash-warning/20 border border-dash-warning/40">
            <AlertTriangle className="w-3.5 h-3.5 text-dash-warning" />
            <span className="text-xs text-dash-warning font-medium">预警</span>
          </div>
        )}
      </div>

      <h3 className="text-dash-text-secondary text-sm mb-2">{data.name}</h3>

      <p
        className="text-2xl font-bold font-digital mb-2 glow-text"
        style={{ color }}
      >
        {formatCurrency(data.value)}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {isProfit ? (
            <TrendingUp className="w-4 h-4 text-dash-green" />
          ) : (
            <TrendingDown className="w-4 h-4 text-dash-red" />
          )}
          <span className={`text-sm font-medium ${isProfit ? 'text-dash-green' : 'text-dash-red'}`}>
            {formatPercent(data.changeRate)}
          </span>
        </div>
        <span className="text-xs text-dash-text-secondary">占比 {data.percentage}%</span>
      </div>

      <p className="mt-3 text-xs text-dash-text-secondary/70 line-clamp-1">
        {data.description}
      </p>
    </div>
  );
}
