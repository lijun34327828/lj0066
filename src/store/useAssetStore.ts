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

export type SortField = 'date' | 'amount';
export type SortOrder = 'asc' | 'desc';

interface FilterState {
  startDate: string | null;
  endDate: string | null;
  selectedRegions: string[];
  sortField: SortField;
  sortOrder: SortOrder;
}

interface TransactionStats {
  count: number;
  totalIncome: number;
  totalExpense: number;
  netAmount: number;
}

interface AssetState {
  period: PeriodType;
  selectedCategory: AssetCategory | null;
  detailModalOpen: boolean;
  detailFilter: 'all' | 'income' | 'expense';
  filters: FilterState;
  setPeriod: (period: PeriodType) => void;
  openDetailModal: (category: AssetCategory | null) => void;
  closeDetailModal: () => void;
  setDetailFilter: (filter: 'all' | 'income' | 'expense') => void;
  setDateRange: (start: string | null, end: string | null) => void;
  toggleRegion: (region: string) => void;
  clearRegions: () => void;
  setSort: (field: SortField, order: SortOrder) => void;
  getTrendData: () => typeof monthlyTrendData;
  getFilteredTransactions: () => TransactionDetail[];
  getAvailableRegions: () => string[];
  getTransactionStats: () => TransactionStats;
  resetFilters: () => void;
}

const defaultFilters: FilterState = {
  startDate: null,
  endDate: null,
  selectedRegions: [],
  sortField: 'date',
  sortOrder: 'desc',
};

export const useAssetStore = create<AssetState>((set, get) => ({
  period: 'month',
  selectedCategory: null,
  detailModalOpen: false,
  detailFilter: 'all',
  filters: { ...defaultFilters },

  setPeriod: (period) => set({ period }),

  openDetailModal: (category) =>
    set({
      detailModalOpen: true,
      selectedCategory: category,
      detailFilter: 'all',
      filters: { ...defaultFilters },
    }),

  closeDetailModal: () =>
    set({
      detailModalOpen: false,
      selectedCategory: null,
      filters: { ...defaultFilters },
    }),

  setDetailFilter: (filter) => set({ detailFilter: filter }),

  setDateRange: (start, end) =>
    set((state) => ({
      filters: { ...state.filters, startDate: start, endDate: end },
    })),

  toggleRegion: (region) =>
    set((state) => {
      const selected = state.filters.selectedRegions;
      const newSelected = selected.includes(region)
        ? selected.filter((r) => r !== region)
        : [...selected, region];
      return {
        filters: { ...state.filters, selectedRegions: newSelected },
      };
    }),

  clearRegions: () =>
    set((state) => ({
      filters: { ...state.filters, selectedRegions: [] },
    })),

  setSort: (field, order) =>
    set((state) => ({
      filters: { ...state.filters, sortField: field, sortOrder: order },
    })),

  resetFilters: () =>
    set((state) => ({
      filters: { ...defaultFilters },
      detailFilter: 'all',
    })),

  getTrendData: () => {
    const { period } = get();
    return period === 'month' ? monthlyTrendData : quarterlyTrendData;
  },

  getFilteredTransactions: () => {
    const { selectedCategory, detailFilter, filters } = get();
    let filtered = transactionDetails;

    if (selectedCategory) {
      filtered = filtered.filter((t) => t.category === selectedCategory);
    }

    if (detailFilter !== 'all') {
      filtered = filtered.filter((t) => t.type === detailFilter);
    }

    if (filters.startDate) {
      filtered = filtered.filter((t) => t.date >= filters.startDate!);
    }

    if (filters.endDate) {
      filtered = filtered.filter((t) => t.date <= filters.endDate!);
    }

    if (filters.selectedRegions.length > 0) {
      filtered = filtered.filter((t) => filters.selectedRegions.includes(t.region));
    }

    const { sortField, sortOrder } = filters;
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = a.date.localeCompare(b.date);
      } else if (sortField === 'amount') {
        comparison = a.amount - b.amount;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  },

  getAvailableRegions: () => {
    const { selectedCategory } = get();
    let data = transactionDetails;
    if (selectedCategory) {
      data = data.filter((t) => t.category === selectedCategory);
    }
    return [...new Set(data.map((t) => t.region))].sort();
  },

  getTransactionStats: () => {
    const transactions = get().getFilteredTransactions();
    const count = transactions.length;
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    const netAmount = totalIncome - totalExpense;
    return { count, totalIncome, totalExpense, netAmount };
  },
}));

export { assetCategories, mapHeatData, assetSummary, transactionDetails };
