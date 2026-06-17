import { X, ArrowUpRight, ArrowDownRight, Filter, Calendar, MapPin, ArrowUpDown, ArrowDown, ArrowUp, RotateCcw } from 'lucide-react';
import { useAssetStore, type SortField, type SortOrder } from '@/store/useAssetStore';
import { formatCurrency } from '@/utils/format';
import type { AssetCategory } from '@/types';
import Empty from './Empty';

const categoryNames: Record<AssetCategory, string> = {
  realEstate: '不动产',
  aircraft: '飞行器',
  artwork: '艺术品',
  financial: '金融投资',
};

const typeFilterOptions = [
  { value: 'all', label: '全部' },
  { value: 'income', label: '收入' },
  { value: 'expense', label: '支出' },
] as const;

const sortOptions: { value: SortField; label: string }[] = [
  { value: 'date', label: '日期' },
  { value: 'amount', label: '金额' },
];

export default function DetailModal() {
  const {
    detailModalOpen,
    closeDetailModal,
    selectedCategory,
    detailFilter,
    setDetailFilter,
    filters,
    setDateRange,
    toggleRegion,
    clearRegions,
    setSort,
    resetFilters,
    getFilteredTransactions,
    getAvailableRegions,
    getTransactionStats,
  } = useAssetStore();

  const transactions = getFilteredTransactions();
  const availableRegions = getAvailableRegions();
  const stats = getTransactionStats();

  if (!detailModalOpen) return null;

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || null;
    setDateRange(value, filters.endDate);
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || null;
    setDateRange(filters.startDate, value);
  };

  const toggleSortOrder = () => {
    const newOrder: SortOrder = filters.sortOrder === 'asc' ? 'desc' : 'asc';
    setSort(filters.sortField, newOrder);
  };

  const handleSortFieldChange = (field: SortField) => {
    setSort(field, filters.sortOrder);
  };

  const SortIcon = () => {
    if (filters.sortOrder === 'asc') {
      return <ArrowUp className="w-3 h-3" />;
    }
    return <ArrowDown className="w-3 h-3" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop"
      onClick={closeDetailModal}
    >
      <div
        className="dash-card w-[850px] max-h-[85vh] flex flex-col"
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
                交易明细分析
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 px-3 py-1.5 text-xs rounded text-dash-text-secondary hover:text-dash-text hover:bg-white/5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              重置筛选
            </button>
            <button
              onClick={closeDetailModal}
              className="w-8 h-8 flex items-center justify-center rounded-md text-dash-text-secondary hover:text-dash-text hover:bg-dash-cyan/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-5 py-4 border-b border-dash-border/30 space-y-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-dash-text-secondary" />
              <span className="text-sm text-dash-text-secondary whitespace-nowrap">时间区间：</span>
              <input
                type="date"
                value={filters.startDate || ''}
                onChange={handleStartDateChange}
                className="px-2 py-1 text-xs bg-white/5 border border-dash-border/50 rounded text-dash-text focus:outline-none focus:border-dash-cyan/50 transition-colors"
              />
              <span className="text-dash-text-secondary">至</span>
              <input
                type="date"
                value={filters.endDate || ''}
                onChange={handleEndDateChange}
                className="px-2 py-1 text-xs bg-white/5 border border-dash-border/50 rounded text-dash-text focus:outline-none focus:border-dash-cyan/50 transition-colors"
              />
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-dash-text-secondary" />
              <span className="text-sm text-dash-text-secondary whitespace-nowrap">排序：</span>
              <div className="flex gap-1">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSortFieldChange(opt.value)}
                    className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded transition-all ${
                      filters.sortField === opt.value
                        ? 'bg-dash-cyan/20 text-dash-cyan'
                        : 'text-dash-text-secondary hover:text-dash-text hover:bg-white/5'
                    }`}
                  >
                    {opt.label}
                    {filters.sortField === opt.value && <SortIcon />}
                  </button>
                ))}
                <button
                  onClick={toggleSortOrder}
                  className="flex items-center gap-1 px-2 py-1 text-xs rounded text-dash-text-secondary hover:text-dash-text hover:bg-white/5 transition-all"
                >
                  {filters.sortOrder === 'asc' ? '升序' : '降序'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-dash-text-secondary" />
            <span className="text-sm text-dash-text-secondary whitespace-nowrap">收支：</span>
            <div className="flex gap-1">
              {typeFilterOptions.map((opt) => (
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

          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-dash-text-secondary mt-1" />
            <span className="text-sm text-dash-text-secondary whitespace-nowrap mt-1">地区：</span>
            <div className="flex flex-wrap gap-1.5 flex-1">
              {availableRegions.map((region) => (
                <button
                  key={region}
                  onClick={() => toggleRegion(region)}
                  className={`px-2.5 py-1 text-xs rounded transition-all ${
                    filters.selectedRegions.includes(region)
                      ? 'bg-dash-cyan/20 text-dash-cyan border border-dash-cyan/30'
                      : 'text-dash-text-secondary hover:text-dash-text hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {region}
                </button>
              ))}
              {filters.selectedRegions.length > 0 && (
                <button
                  onClick={clearRegions}
                  className="px-2 py-1 text-xs rounded text-dash-text-secondary hover:text-dash-red hover:bg-dash-red/5 transition-all"
                >
                  清除
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-b border-dash-border/30 bg-white/[0.02]">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-xs text-dash-text-secondary mb-1">笔数</div>
              <div className="text-lg font-bold text-dash-text">
                {stats.count}
                <span className="text-xs font-normal text-dash-text-secondary ml-1">笔</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-dash-text-secondary mb-1">总收入</div>
              <div className="text-lg font-bold text-dash-green">
                +{formatCurrency(stats.totalIncome)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-dash-text-secondary mb-1">总支出</div>
              <div className="text-lg font-bold text-dash-red">
                -{formatCurrency(stats.totalExpense)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-dash-text-secondary mb-1">净额</div>
              <div
                className={`text-lg font-bold ${
                  stats.netAmount >= 0 ? 'text-dash-green' : 'text-dash-red'
                }`}
              >
                {stats.netAmount >= 0 ? '+' : ''}
                {formatCurrency(stats.netAmount)}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
          {transactions.length > 0 ? (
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
          ) : (
            <div className="h-64">
              <Empty />
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(0.6);
          cursor: pointer;
        }
        input[type="date"]::-webkit-calendar-picker-indicator:hover {
          filter: invert(0.8);
        }
      `}</style>
    </div>
  );
}
