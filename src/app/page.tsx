"use client";

import {
  Sidebar,
  Navbar,
  SummaryCard,
  ChartCard,
} from "@/components/dashboard";
import TransactionsTable from "@/components/transactions/TransactionsTable";
import InsightsSection from "@/components/dashboard/InsightsSection";
import {
  Wallet01Icon,
  ArrowUp01Icon,
  ArrowDown01Icon,
} from "@hugeicons/core-free-icons";
import { useTransactionsStore } from "@/store/useTransactionsStore";
import { formatAmount } from "@/lib/helpers";

export default function Home() {
  const transactions = useTransactionsStore((state) => state.transactions);

  // Calculate income and expenses
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      {/* Sidebar (handles both desktop + mobile drawer) */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        <Navbar />

        <main className="flex-1 p-4 sm:p-6">
          {/* Summary cards section */}
          <section className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <SummaryCard
                title="Total Balance"
                amount={formatAmount(balance)}
                icon={Wallet01Icon}
                type="balance"
              />
              <SummaryCard
                title="Income"
                amount={formatAmount(income)}
                icon={ArrowUp01Icon}
                type="income"
              />
              <SummaryCard
                title="Expenses"
                amount={formatAmount(expenses)}
                icon={ArrowDown01Icon}
                type="expense"
              />
            </div>
          </section>

          {/* Charts section */}
          <section className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <ChartCard title="Balance Trend" chartType="balance" />
              <ChartCard title="Spending Breakdown" chartType="spending" />
            </div>
          </section>

          {/* Transactions section */}
          <section className="mb-6">
            <TransactionsTable />
          </section>

          {/* Insights section */}
          <InsightsSection />
        </main>
      </div>
    </div>
  );
}
