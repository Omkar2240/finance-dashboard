"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  mockTransactions
} from "@/data/transactions";
import { NewTransactionData, Transaction } from "@/types/transactions";

// What our context provides to components
interface TransactionsContextType {
  transactions: Transaction[];
  addTransaction: (data: NewTransactionData) => void;
  updateTransaction: (id: number, data: NewTransactionData) => void;
  deleteTransaction: (id: number) => void;
}

// Create the context
const TransactionsContext = createContext<TransactionsContextType | undefined>(
  undefined
);

// Provider component
export function TransactionsProvider({ children }: { children: ReactNode }) {
  // Initialize with our mock data
  const [transactions, setTransactions] =
    useState<Transaction[]>(mockTransactions);

  // Function to add a new transaction
  const addTransaction = (data: NewTransactionData) => {
    // generate new id 
    const newId = Math.max(...transactions.map((t) => t.id)) + 1;

    const newTransaction: Transaction = {
      id: newId,
      ...data,
    };

    // Add to the beginning of the list
    setTransactions([newTransaction, ...transactions]);
  };

  // Function to update an existing transaction
  const updateTransaction = (id: number, data: NewTransactionData) => {
    setTransactions(
      transactions.map((transaction) => {
        // Find the transaction we want to update
        if (transaction.id === id) {
          return { ...transaction, ...data };
        }
        // Keep other transactions unchanged
        return transaction;
      })
    );
  };

  // Function to delete a transaction
  const deleteTransaction = (id: number) => {
    // Filter out the transaction with the given ID
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
}

// Custom hook to use transactions
export function useTransactions() {
  const context = useContext(TransactionsContext);

  if (context === undefined) {
    throw new Error(
      "useTransactions must be used within a TransactionsProvider"
    );
  }

  return context;
}
