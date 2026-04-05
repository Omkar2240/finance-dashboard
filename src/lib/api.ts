import type { Transaction, NewTransactionData } from "@/types/transactions";
import { mockTransactions } from "@/data/transactions";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const STORAGE_KEY = "finance-api-transactions";

function getStoredTransactions(): Transaction[] {
  if (typeof window === "undefined") return mockTransactions;
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : mockTransactions;
}

function saveTransactions(transactions: Transaction[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }
}

export const api = {
  async getTransactions(): Promise<Transaction[]> {
    await delay(300);
    return getStoredTransactions();
  },

  async getTransaction(id: number): Promise<Transaction | null> {
    await delay(200);
    const transactions = getStoredTransactions();
    return transactions.find((t) => t.id === id) || null;
  },

  async createTransaction(data: NewTransactionData): Promise<Transaction> {
    await delay(400);
    const transactions = getStoredTransactions();
    const maxId = transactions.length
      ? Math.max(...transactions.map((t) => t.id))
      : 0;
    const newTransaction: Transaction = { id: maxId + 1, ...data };
    saveTransactions([newTransaction, ...transactions]);
    return newTransaction;
  },

  async updateTransaction(
    id: number,
    data: NewTransactionData,
  ): Promise<Transaction> {
    await delay(400);
    const transactions = getStoredTransactions();
    const updated = transactions.map((t) =>
      t.id === id ? { ...t, ...data } : t,
    );
    saveTransactions(updated);
    return { id, ...data };
  },

  async deleteTransaction(id: number): Promise<boolean> {
    await delay(300);
    const transactions = getStoredTransactions();
    saveTransactions(transactions.filter((t) => t.id !== id));
    return true;
  },

  async resetData(): Promise<Transaction[]> {
    await delay(200);
    saveTransactions(mockTransactions);
    return mockTransactions;
  },
};
