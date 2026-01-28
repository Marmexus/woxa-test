export interface DashboardData {
  summary: {
    totalBalance: number;
    totalProfitAndLoss: number;
    totalProfitAndLossPercentage: number;
    totalHoldings: number;
  };
  holdings: Holding[];
}

export interface Holding {
  logoUrl: string | null;
  symbol: string;
  name: string;
  currentPrice: number;
  quantity: number;
  priceOnPurchase: number;
  currentValue: number;
  profitAndLoss: number;
  portfolioPercentage: number;
}

export interface Asset {
  symbol: string;
  quantity: number;
  currentPrice: string;
}
