export type AssetCategory = 'realEstate' | 'aircraft' | 'artwork' | 'financial';

export type PeriodType = 'month' | 'quarter';

export interface AssetCategoryInfo {
  id: AssetCategory;
  name: string;
  value: number;
  percentage: number;
  changeRate: number;
  isWarning: boolean;
  description: string;
}

export interface AssetTrendData {
  date: string;
  value: number;
}

export interface MapHeatData {
  name: string;
  value: number;
  profitRate: number;
  lat: number;
  lng: number;
}

export interface TransactionDetail {
  id: string;
  date: string;
  description: string;
  category: AssetCategory;
  type: 'income' | 'expense';
  amount: number;
  region: string;
}

export interface AssetSummary {
  totalValue: number;
  totalChangeRate: number;
  totalProfit: number;
  warningCount: number;
}
