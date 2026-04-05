import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

interface SummaryCardProps {
  title: string;
  amount: string;
  icon: IconSvgElement;
  type: "balance" | "income" | "expense";
}

export default function SummaryCard({ title, amount, icon, type }: SummaryCardProps) {
  const getAmountColor = () => {
    if (type === "income") return "text-green-600 dark:text-green-400";
    if (type === "expense") return "text-red-500 dark:text-red-400";
    return "text-gray-800 dark:text-gray-100";
  };

  const getIconBgColor = () => {
    if (type === "income") return "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400";
    if (type === "expense") return "bg-red-100 text-red-500 dark:bg-red-900/30 dark:text-red-400";
    return "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
  };

  return (
    <Card className="shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </CardTitle>
        <div className={`p-2 rounded-lg transition-transform duration-300 hover:scale-110 ${getIconBgColor()}`}>
          <HugeiconsIcon icon={icon} className="w-5 h-5" />
        </div>
      </CardHeader>
      <CardContent>
        <p className={`text-2xl font-bold ${getAmountColor()}`}>{amount}</p>
      </CardContent>
    </Card>
  );
}
