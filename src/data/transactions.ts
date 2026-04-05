// ===========================================
// MOCK DATA FOR TRANSACTIONS
// ===========================================

import { Transaction } from "@/types/transactions";

export const CATEGORIES = [
  "Food",
  "Shopping",
  "Entertainment",
  "Salary",
  "Freelance",
  "Bills",
  "Transport",
  "Healthcare",
  "Other",
];

// Sample transactions
export const mockTransactions: Transaction[] = [
  {
    id: 1,
    date: "2024-01-15",
    amount: 5000,
    category: "Food",
    type: "expense",
    description: "Grocery shopping at Big Bazaar",
  },
  {
    id: 2,
    date: "2024-01-14",
    amount: 25000,
    category: "Salary",
    type: "income",
    description: "Monthly salary from company",
  },
  {
    id: 3,
    date: "2024-01-13",
    amount: 2500,
    category: "Shopping",
    type: "expense",
    description: "New shoes from Nike store",
  },
  {
    id: 4,
    date: "2024-01-12",
    amount: 1200,
    category: "Entertainment",
    type: "expense",
    description: "Movie tickets and popcorn",
  },
  {
    id: 5,
    date: "2024-01-11",
    amount: 15000,
    category: "Freelance",
    type: "income",
    description: "Website design project payment",
  },
  {
    id: 6,
    date: "2024-01-10",
    amount: 800,
    category: "Transport",
    type: "expense",
    description: "Uber rides this week",
  },
  {
    id: 7,
    date: "2024-01-09",
    amount: 3500,
    category: "Bills",
    type: "expense",
    description: "Electricity bill payment",
  },
  {
    id: 8,
    date: "2024-01-08",
    amount: 10000,
    category: "Freelance",
    type: "income",
    description: "Logo design for client",
  },
];
