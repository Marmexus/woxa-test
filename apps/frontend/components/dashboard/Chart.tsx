"use client";

import { formatPercentage } from "@/lib/utils";
import { Holding } from "@/types/dashboard";
import { Label, Pie, PieChart } from "recharts";
import { ChartContainer } from "../ui/chart";

interface ChartComponentProps {
  holdings: Holding[];
}

const CHART_COLORS = [
  "#3B82F6", // Blue
  "#10B981", // Green
  "#F59E0B", // Amber
  "#EF4444", // Red
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#06B6D4", // Cyan
  "#F97316", // Orange
  "#84CC16", // Lime
  "#6366F1", // Indigo
  "#14B8A6", // Teal
  "#F43F5E", // Rose
];

function getColorForSymbol(symbol: string): string {
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) {
    hash = symbol.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colorIndex = Math.abs(hash) % CHART_COLORS.length;
  return CHART_COLORS[colorIndex];
}

// TODO: Fix giant percentage compare to other percentages
export default function ChartComponent({ holdings }: ChartComponentProps) {
  const data = holdings.map((holding) => ({
    name: holding.symbol,
    value: holding.portfolioPercentage,
    fill: getColorForSymbol(holding.symbol),
  }));

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-sm text-muted-foreground">No data available</p>
      </div>
    );
  }

  return (
    <div>
      <ChartContainer config={{}}>
        <PieChart accessibilityLayer>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius="80%"
            innerRadius="50%"
            paddingAngle={data.length > 1 ? 2 : 0}
          >
            <Label position="center" fill="black">
              Assets
            </Label>
          </Pie>
        </PieChart>
      </ChartContainer>
      {data.map((item) => (
        <div key={item.name} className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.fill }}
            />
            <span>{item.name}</span>
          </div>
          {item.value && (
            <div>
              {formatPercentage(item.value, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
