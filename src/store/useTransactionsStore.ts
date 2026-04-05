import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockTransactions } from "@/data/transactions";
import type { Transaction, NewTransactionData } from "@/types/transactions";

interface TransactionsStore {
  transactions: Transaction[];
  addTransaction: (data: NewTransactionData) => void;
  updateTransaction: (id: number, data: NewTransactionData) => void;
  deleteTransaction: (id: number) => void;
  resetToMock: () => void;
}

export const useTransactionsStore = create<TransactionsStore>(
  persist(
    (set) => ({
      transactions: mockTransactions,

      addTransaction: (data: NewTransactionData) =>
        set((state: TransactionsStore) => {
          const maxId = state.transactions.length
            ? Math.max(...state.transactions.map((t: Transaction) => t.id))
            : 0;
          const newTransaction: Transaction = { id: maxId + 1, ...data };
          return { transactions: [newTransaction, ...state.transactions] };
        }),

      updateTransaction: (id: number, data: NewTransactionData) =>
        set((state: TransactionsStore) => ({
          transactions: state.transactions.map((t: Transaction) =>
            t.id === id ? { ...t, ...data } : t,
          ),
        })),

      deleteTransaction: (id: number) =>
        set((state: TransactionsStore) => ({
          transactions: state.transactions.filter((t: Transaction) => t.id !== id),
        })),

      resetToMock: () => set({ transactions: mockTransactions }),
    }),
    {
      name: "finance-transactions",
      partialize: (state: TransactionsStore) => ({ 
        transactions: state.transactions 
      }),
    },
  ) as any,
);
