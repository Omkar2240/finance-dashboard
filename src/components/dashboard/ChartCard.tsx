import BalanceTrendChart from "./BalanceTrendChart";
import SpendingBreakdownChart from "./SpendingBreakdownChart";

interface ChartCardProps {
  title: string;
  chartType?: "balance" | "spending";
}

export default function ChartCard({ title, chartType }: ChartCardProps) {
  if (chartType === "balance") {
    return <BalanceTrendChart />;
  }

  if (chartType === "spending") {
    return <SpendingBreakdownChart />;
  }

  return null;
}
