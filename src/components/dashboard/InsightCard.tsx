import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

// Props for the insight card
interface InsightCardProps {
  title: string;
  value: string;
  description: string;
  icon: IconSvgElement;
}

// Insight card component to display financial insights
export default function InsightCard({ title, value, description, icon }: InsightCardProps) {
  return (
    <Card className="shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
            <HugeiconsIcon icon={icon} className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          </div>
          <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
      </CardContent>
    </Card>
  );
}
