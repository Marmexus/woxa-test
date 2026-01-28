"use client";

import { AddDialog } from "@/components/dashboard/AddDialog";
import Chart from "@/components/dashboard/Chart";
import DataTable from "@/components/dashboard/DataTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import getDashboardData from "@/lib/api/dashboard";
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { CreditCard, TrendingDown, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const {
    data: dashboardData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboardData,
  });

  const { summary, holdings } = dashboardData ?? {
    summary: {
      totalBalance: 0,
      totalProfitAndLoss: 0,
      totalProfitAndLossPercentage: 0,
      totalHoldings: 0,
    },
    holdings: [],
  };

  if (isLoading) {
    return (
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3">
          <Skeleton className="w-full h-[100px] bg-gray-200" />
          <Skeleton className="w-full h-[100px] bg-gray-200" />
          <Skeleton className="w-full h-[100px] bg-gray-200" />
        </div>
        <div className="lg:grid lg:grid-cols-3 flex flex-col gap-8">
          <Skeleton className="w-full h-[300px] bg-gray-200" />
          <Skeleton className="lg:col-span-2 w-full h-[300px] bg-gray-200" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center text-center text-red-500">
        Error loading data
      </div>
    );
  }

  const totalProfitAndLossDisplay = () => {
    if (summary.totalProfitAndLoss > 0) {
      return (
        <Card className="flex flex-col gap-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground font-normal">
                Total Profit/Loss
              </CardTitle>
              <div className="bg-green-500/10 rounded-md p-2.5">
                {totalProfitAndLossIcon}
              </div>
            </div>
            <p className="text-4xl text-green-500">
              {formatCurrency(summary.totalProfitAndLoss, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                showSign: "positive",
              })}
            </p>
            <p className="text-sm text-green-500">
              {formatPercentage(summary.totalProfitAndLossPercentage, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                showSign: "positive",
              })}{" "}
              All time
            </p>
          </CardHeader>
        </Card>
      );
    } else if (summary.totalProfitAndLoss < 0) {
      return (
        <Card className="flex flex-col gap-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground font-normal">
                Total Profit/Loss
              </CardTitle>
              <div className="bg-red-500/10 rounded-md p-2.5">
                <TrendingDown className="w-4 h-4 text-red-500" />
              </div>
            </div>
            <p className="text-4xl text-red-500">
              {formatCurrency(summary.totalProfitAndLoss, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                showSign: "negative",
              })}
            </p>
            <p className="text-sm text-red-500">
              {formatPercentage(summary.totalProfitAndLossPercentage, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                showSign: "negative",
              })}{" "}
              All time
            </p>
          </CardHeader>
        </Card>
      );
    } else {
      return (
        <Card className="flex flex-col gap-4">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground font-normal">
              Total Profit/Loss
            </CardTitle>
            <p className="text-4xl">
              {formatCurrency(summary.totalProfitAndLoss, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </CardHeader>
        </Card>
      );
    }
  };

  const totalProfitAndLossIcon =
    summary.totalProfitAndLoss > 0 ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3">
        {/* Total balance */}
        <Card className="flex flex-col gap-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground font-normal">
                Total Balance
              </CardTitle>
              <div className="bg-primary/10 rounded-md p-2.5">
                <CreditCard className="w-4 h-4 text-primary" />
              </div>
            </div>
            <p className="text-4xl">
              {formatCurrency(summary.totalBalance, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </CardHeader>
        </Card>
        {/* Profit and loss */}
        {totalProfitAndLossDisplay()}
        {/* Active assets */}
        <Card className="flex flex-col gap-4 bg-primary text-white">
          <CardHeader>
            <CardTitle className="text-sm font-normal">Active Assets</CardTitle>
            <p className="text-4xl">
              {formatNumber(summary.totalHoldings, {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </p>
            <AddDialog />
          </CardHeader>
        </Card>
      </div>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-3">
        {/* Asset allocation chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              Asset Allocation
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Chart */}
            <Chart holdings={holdings} />
          </CardContent>
        </Card>
        <DataTable holdings={holdings} />
      </div>
    </div>
  );
}
