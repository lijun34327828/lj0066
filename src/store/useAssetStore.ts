import { create } from 'zustand';
import type { PeriodType, AssetCategory, TransactionDetail } from '@/types';
import {
  assetCategories,
  monthlyTrendData,
  quarterlyTrendData,
  mapHeatData,
  transactionDetails,
  assetSummary,
} from '@/data/mockData';

interface AssetState {
  period: PeriodType;
  selectedCategory: AssetCategory | null;
  detailModalOpen: boolean;
  detailFilter: 'all' | 'income' | 'expense';
  setPeriod: (period: PeriodType) => void;
  openDetailModal: (category: AssetCategory | null) => void;
  closeDetailModal: () => void;
  setDetailFilter: (filter: 'all' | 'income' | 'expense') => void;
  getTrendData: () => typeof monthlyTrendData;
  getFilteredTransactions: () => TransactionDetail[];
}

export const useAssetStore = create<AssetState>((set, get) => ({
  period: 'month',
  selectedCategory: null,
  detailModalOpen: false,
  detailFilter: 'all',

  setPeriod: (period) => set({ period }),

  openDetailModal: (category) =>
    set({ detailModalOpen: true, selectedCategory: category, detailFilter: 'all' }),

  closeDetailModal: () => set({ detailModalOpen: false, selectedCategory: null }),

  setDetailFilter: (filter) => set({ detailFilter: filter }),

  getTrendData: () => {
    const { period } = get();
    return period === 'month' ? monthlyTrendData : quarterlyTrendData;
  },

  getFilteredTransactions: () => {
    const { selectedCategory, detailFilter } = get();
    let filtered = transactionDetails;
    if (selectedCategory) {
      filtered = filtered.filter((t) => t.category === selectedCategory);
    }
    if (detailFilter !== 'all') {
      filtered = filtered.filter((t) => t.type === detailFilter);
    }
    return filtered;
  },
}));

export { assetCategories, mapHeatData, assetSummary, transactionDetails };
