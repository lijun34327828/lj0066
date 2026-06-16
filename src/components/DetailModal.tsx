import { X, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { useAssetStore } from '@/store/useAssetStore';
import { formatCurrency } from '@/utils/format';
import type { AssetCategory } from '@/types';

const categoryNames: Record<AssetCategory, string> = {
  realEstate: '不动产',
  aircraft: '飞行器',
  artwork: '艺术品',
  financial: '金融投资',
};

const filterOptions = [
  { value: 'all', label: '全部' },
  { value: 'income', label: '收入' },
  { value: 'expense', label: '支出' },
] as const;

export default function DetailModal() {
  const {
    detailModalOpen,
    closeDetailModal,
    selectedCategory,
    detailFilter,
    setDetailFilter,
    getFilteredTransactions,
  } = useAssetStore();

  const transactions = getFilteredTransactions();

  if (!detailModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop"
      onClick={closeDetailModal}
    >
      <div
        className="dash-card w-[700px] max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      >
        <div className="dash-card-corner tl" />
        <div className="dash-card-corner tr" />
        <div className="dash-card-corner bl" />
        <div className="dash-card-corner br" />

        <div className="flex items-center justify-between p-5 border-b border-dash-border/30">
          <div>
            <h2 className="text-xl font-bold text-dash-text">
              {selectedCategory ? categoryNames[selectedCategory] : '全部资产'}
              <span className="text-base font-normal text-dash-text-secondary ml-2">
                收支明细</span>
            </h2>
            <p className="text-sm text-dash-text-secondary mt-1">
              共 {transactions.length} 条记录
            </p>
          </div>
          <button
            onClick={closeDetailModal}
            className="w-8 h-8 flex items-center justify-center rounded-md text-dash-text-secondary hover:text-dash-text hover:bg-dash-cyan/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-3 px-5 py-3 border-b border-dash-border/30">
          <Filter className="w-4 h-4 text-dash-text-secondary" />
          <span className="text-sm text-dash-text-secondary">筛选：</span>
          <div className="flex gap-1">
            {filterOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setDetailFilter(opt.value)}
                className={`px-3 py-1 text-xs rounded transition-all ${
                  detailFilter === opt.value
                    ? 'bg-dash-cyan/20 text-dash-cyan'
                    : 'text-dash-text-secondary hover:text-dash-text hover:bg-white/5'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
          <table className="w-full">
            <thead className="sticky top-0 bg-dash-card z-10">
              <tr className="text-left text-dash-text-secondary text-xs">
                <th className="px-4 py-3 font-medium">日期</th>
                <th className="px-4 py-3 font-medium">描述</th>
                <th className="px-4 py-3 font-medium">类别</th>
                <th className="px-4 py-3 font-medium">地区</th>
                <th className="px-4 py-3 text-right font-medium">金额</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((item, index) => (
                <tr
                  key={item.id}
                  className={`border-t border-dash-border/20 hover:bg-dash-cyan/5 transition-colors ${
                    index % 2 === 0 ? 'bg-white/[0.01]' : ''
                  }`}
                >
                  <td className="px-4 py-3 text-sm text-dash-text-secondary">
                    {item.date}
                  </td>
                  <td className="px-4 py-3 text-sm text-dash-text">
                    {item.description}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-dash-cyan/10 text-dash-cyan">
                      {categoryNames[item.category]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-dash-text-secondary">
                    {item.region}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {item.type === 'income' ? (
                        <ArrowUpRight className="w-4 h-4 text-dash-green" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-dash-red" />
                      )}
                      <span
                        className={`font-digital text-sm font-medium ${
                          item.type === 'income' ? 'text-dash-green' : 'text-dash-red'
                        }`}
                      >
                        {item.type === 'income' ? '+' : '-'}
                        {formatCurrency(item.amount)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {transactions.length === 0 && (
            <div className="py-12 text-center text-dash-text-secondary">
              暂无记录
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
