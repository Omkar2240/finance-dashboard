import type { Transaction } from "@/types/transactions";

export function exportToCSV(
  transactions: Transaction[],
  filename = "transactions",
) {
  const headers = ["ID", "Date", "Amount", "Category", "Type", "Description"];
  const rows = transactions.map((t) => [
    t.id,
    t.date,
    t.amount,
    t.category,
    t.type,
    `"${t.description.replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  downloadFile(csv, `${filename}.csv`, "text/csv");
}

export function exportToJSON(
  transactions: Transaction[],
  filename = "transactions",
) {
  const json = JSON.stringify(transactions, null, 2);
  downloadFile(json, `${filename}.json`, "application/json");
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export type GroupBy = "none" | "category" | "type" | "month";

export function groupTransactions(
  transactions: Transaction[],
  groupBy: GroupBy,
): Map<string, Transaction[]> {
  if (groupBy === "none") {
    return new Map([["All", transactions]]);
  }

  const grouped = new Map<string, Transaction[]>();

  transactions.forEach((t) => {
    let key: string;

    switch (groupBy) {
      case "category":
        key = t.category;
        break;
      case "type":
        key = t.type === "income" ? "Income" : "Expense";
        break;
      case "month":
        key = new Date(t.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
        });
        break;
      default:
        key = "All";
    }

    const existing = grouped.get(key) || [];
    grouped.set(key, [...existing, t]);
  });

  return grouped;
}

export type DateRange = "all" | "week" | "month" | "quarter" | "year";

export function filterByDateRange(
  transactions: Transaction[],
  range: DateRange,
): Transaction[] {
  if (range === "all") return transactions;

  const now = new Date();
  const cutoff = new Date();

  switch (range) {
    case "week":
      cutoff.setDate(now.getDate() - 7);
      break;
    case "month":
      cutoff.setMonth(now.getMonth() - 1);
      break;
    case "quarter":
      cutoff.setMonth(now.getMonth() - 3);
      break;
    case "year":
      cutoff.setFullYear(now.getFullYear() - 1);
      break;
  }

  return transactions.filter((t) => new Date(t.date) >= cutoff);
}
