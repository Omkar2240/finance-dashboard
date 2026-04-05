"use client";

import { Sidebar, Navbar } from "@/components/dashboard";
import { TransactionsTable } from "@/components/transactions";

export default function TransactionsPage() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        <Navbar />

        <main className="flex-1 p-4 sm:p-6">
          <TransactionsTable />
        </main>
      </div>
    </div>
  );
}
