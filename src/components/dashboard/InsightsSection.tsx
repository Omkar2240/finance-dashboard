"use client";

import { InsightCard } from "@/components/dashboard";
import {
  Restaurant01Icon,
  Analytics01Icon,
  Target01Icon,
} from "@hugeicons/core-free-icons";
import { useTransactionsStore } from "@/store/useTransactionsStore";
import { formatAmount } from "@/lib/helpers";

export default function InsightsSection() {
  const transactions = useTransactionsStore((state) => state.transactions);

  // Calculate income and expenses
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  // Calculate highest spending category
  const categoryMap: Record<string, number> = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const highestCategory = Object.entries(categoryMap)
    .sort((a, b) => b[1] - a[1])[0] as [string, number] | undefined;

  // Calculate monthly comparison
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  let currentMonthExpenses = 0;
  let lastMonthExpenses = 0;

  transactions.forEach((t) => {
    if (t.type === "expense") {
      const transactionDate = new Date(t.date);
      const transactionMonth = transactionDate.getMonth();
      const transactionYear = transactionDate.getFullYear();

      if (transactionMonth === currentMonth && transactionYear === currentYear) {
        currentMonthExpenses += t.amount;
      } else if (transactionMonth === currentMonth - 1 && transactionYear === currentYear) {
        lastMonthExpenses += t.amount;
      }
    }
  });

  const percentageChange = lastMonthExpenses === 0
    ? 0
    : ((currentMonthExpenses - lastMonthExpenses) / lastMonthExpenses) * 100;

  // Financial health message
  const message = expenses > income
    ? "You are spending more than you earn"
    : "Your savings are positive";

  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Insights
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <InsightCard
          title="Highest Spending"
          value={highestCategory ? highestCategory[0] : "N/A"}
          description={highestCategory
            ? `You spent ${formatAmount(highestCategory[1])} on this category`
            : "No expenses recorded"
          }
          icon={Restaurant01Icon}
        />
        <InsightCard
          title="Monthly Comparison"
          value={`${percentageChange >= 0 ? "+" : ""}${Math.round(percentageChange)}%`}
          description={percentageChange >= 0
            ? "More spending than last month"
            : "Less spending than last month"
          }
          icon={Analytics01Icon}
        />
        <InsightCard
          title="Financial Health"
          value={message}
          description={`Balance: ${formatAmount(balance)}`}
          icon={Target01Icon}
        />
      </div>
    </section>
  );
}
