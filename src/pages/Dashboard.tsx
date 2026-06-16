import Header from '@/components/Header';
import WorldMapChart from '@/components/WorldMapChart';
import TrendLineChart from '@/components/TrendLineChart';
import CategoryPieChart from '@/components/CategoryPieChart';
import AssetCard from '@/components/AssetCard';
import DetailModal from '@/components/DetailModal';
import { assetCategories } from '@/store/useAssetStore';
import { useAssetStore } from '@/store/useAssetStore';
import { formatCurrency, formatPercent } from '@/utils/format';
import { TrendingUp, TrendingDown, AlertTriangle, Wallet } from 'lucide-react';
import { assetSummary } from '@/store/useAssetStore';
import type { AssetCategory } from '@/types';

export default function Dashboard() {
  const { openDetailModal } = useAssetStore();

  const handleCardClick = (category: AssetCategory) => {
    openDetailModal(category);
  };

  const isTotalProfit = assetSummary.totalChangeRate >= 0;

  return (
    <div className="h-full w-full flex flex-col bg-dash-bg bg-grid overflow-hidden">
      <Header />

      <main className="flex-1 p-4 grid grid-cols-12 gap-4 min-h-0">
        <div className="col-span-3 flex flex-col gap-4 min-h-0">
          <div className="dash-card p-4">
            <div className="dash-card-corner tl" />
            <div className="dash-card-corner tr" />
            <div className="dash-card-corner bl" />
            <div className="dash-card-corner br" />

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-dash-cyan/20 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-dash-cyan" />
              </div>
              <div>
                <p className="text-xs text-dash-text-secondary">资产总价值</p>
                <p className="text-2xl font-bold font-digital text-dash-cyan glow-text">
                  {formatCurrency(assetSummary.totalValue)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dash-border/30">
              <div>
                <p className="text-xs text-dash-text-secondary mb-1">累计收益</p>
                <div className="flex items-center gap-1">
                  {isTotalProfit ? (
                    <TrendingUp className="w-4 h-4 text-dash-green" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-dash-red" />
                  )}
                  <span
                    className={`font-digital text-sm font-medium ${
                      isTotalProfit ? 'text-dash-green' : 'text-dash-red'
                    }`}
                  >
                    {formatPercent(assetSummary.totalChangeRate)}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs text-dash-text-secondary mb-1">预警资产</p>
                <div className="flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-dash-warning" />
                  <span className="font-digital text-sm font-medium text-dash-warning">
                    {assetSummary.warningCount} 项
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-3 min-h-0 overflow-y-auto scrollbar-thin pr-1">
            {assetCategories.map((category) => (
              <AssetCard
                key={category.id}
                data={category}
                onClick={() => handleCardClick(category.id)}
              />
            ))}
          </div>
        </div>

        <div className="col-span-6 flex flex-col gap-4 min-h-0">
          <div className="flex-1 min-h-0">
            <WorldMapChart />
          </div>
        </div>

        <div className="col-span-3 flex flex-col gap-4 min-h-0">
          <div className="h-[45%] min-h-0">
            <CategoryPieChart />
          </div>
          <div className="flex-1 min-h-0">
            <TrendLineChart />
          </div>
        </div>
      </main>

      <DetailModal />
    </div>
  );
}
