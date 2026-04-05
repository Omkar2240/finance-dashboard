
export type TransactionType = "income" | "expense";

export interface Transaction {
  id: number;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}

export interface NewTransactionData {
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
  description: string;
}
