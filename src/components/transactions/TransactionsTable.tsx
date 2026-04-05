"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  PencilEdit01Icon,
  Delete01Icon,
  ArrowUp01Icon,
  ArrowDown01Icon,
  Download01Icon,
} from "@hugeicons/core-free-icons";
import { useRoleStore } from "@/store/useRoleStore";
import { useTransactionsStore } from "@/store/useTransactionsStore";
import TransactionFormDialog from "./TransactionFormDialog";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import { formatAmount } from "@/lib/helpers";
import {
  exportToCSV,
  exportToJSON,
  groupTransactions,
  filterByDateRange,
  type GroupBy,
  type DateRange,
} from "@/lib/export";
import { NewTransactionData, Transaction } from "@/types/transactions";
import { CATEGORIES } from "@/data/transactions";

type SortField = "date" | "amount";
type SortOrder = "asc" | "desc";

export default function TransactionsTable() {

  const isAdmin = useRoleStore((state) => state.isAdmin);
  const transactions = useTransactionsStore((state) => state.transactions);
  const addTransaction = useTransactionsStore((state) => state.addTransaction);
  const updateTransaction = useTransactionsStore((state) => state.updateTransaction);
  const deleteTransaction = useTransactionsStore((state) => state.deleteTransaction);


  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [groupBy, setGroupBy] = useState<GroupBy>("none");
  const [dateRange, setDateRange] = useState<DateRange>("all");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | undefined>();


  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    result = filterByDateRange(result, dateRange);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    if (typeFilter !== "all") {
      result = result.filter((t) => t.type === typeFilter);
    }

    if (categoryFilter !== "all") {
      result = result.filter((t) => t.category === categoryFilter);
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortField === "date") {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortField === "amount") {
        comparison = a.amount - b.amount;
      }
      return sortOrder === "desc" ? -comparison : comparison;
    });

    return result;
  }, [transactions, searchQuery, typeFilter, categoryFilter, sortField, sortOrder, dateRange]);

  const groupedTransactions = useMemo(
    () => groupTransactions(filteredTransactions, groupBy),
    [filteredTransactions, groupBy]
  );

  // Handle sort click - toggles between asc/desc
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const handleExportCSV = () => exportToCSV(filteredTransactions);
  const handleExportJSON = () => exportToJSON(filteredTransactions);

  // Open form for adding new transaction
  const handleAddClick = () => {
    setSelectedTransaction(undefined); // Clear any selected transaction
    setIsFormOpen(true);
  };

  // Open form for editing
  const handleEditClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsFormOpen(true);
  };

  // Open delete confirmation
  const handleDeleteClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsDeleteOpen(true);
  };

  // Save transaction (add or update)
  const handleSave = (data: NewTransactionData) => {
    if (selectedTransaction) {
      // Editing existing
      updateTransaction(selectedTransaction.id, data);
    } else {
      // Adding new
      addTransaction(data);
    }
  };

  // Confirm delete
  const handleConfirmDelete = () => {
    if (selectedTransaction) {
      deleteTransaction(selectedTransaction.id);
    }
  };

  return (
    <>
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex flex-col gap-4">
            {/* Title and Add Button row */}
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                All Transactions
              </CardTitle>

              <div className="flex gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <HugeiconsIcon icon={Download01Icon} className="w-4 h-4" />
                      Export
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={handleExportCSV}>
                      Export as CSV
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleExportJSON}>
                      Export as JSON
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {isAdmin && (
                  <Button onClick={handleAddClick} className="gap-2">
                    <HugeiconsIcon icon={Add01Icon} className="w-4 h-4" />
                    Add Transaction
                  </Button>
                )}
              </div>
            </div>

            {/* Filters row */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="text"
                placeholder="Search by description or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-35">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="income">Income</SelectItem>
                  <SelectItem value="expense">Expense</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Advanced filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={dateRange} onValueChange={(v) => setDateRange(v as DateRange)}>
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="week">Last Week</SelectItem>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="quarter">Last Quarter</SelectItem>
                  <SelectItem value="year">Last Year</SelectItem>
                </SelectContent>
              </Select>

              <Select value={groupBy} onValueChange={(v) => setGroupBy(v as GroupBy)}>
                <SelectTrigger className="w-full sm:w-36">
                  <SelectValue placeholder="Group By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Grouping</SelectItem>
                  <SelectItem value="category">By Category</SelectItem>
                  <SelectItem value="type">By Type</SelectItem>
                  <SelectItem value="month">By Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Results count */}
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>

          {/* Transactions table */}
          <div className="rounded-lg border dark:border-gray-800">
            <Table>
              <TableHeader>
                <TableRow>
                  {/* Sortable Date column */}
                  <TableHead
                    className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                    onClick={() => handleSort("date")}
                  >
                    <div className="flex items-center gap-1">
                      Date
                      {sortField === "date" && (
                        <HugeiconsIcon
                          icon={sortOrder === "asc" ? ArrowUp01Icon : ArrowDown01Icon}
                          className="w-4 h-4"
                        />
                      )}
                    </div>
                  </TableHead>

                  {/* Sortable Amount column */}
                  <TableHead
                    className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                    onClick={() => handleSort("amount")}
                  >
                    <div className="flex items-center gap-1">
                      Amount
                      {sortField === "amount" && (
                        <HugeiconsIcon
                          icon={sortOrder === "asc" ? ArrowUp01Icon : ArrowDown01Icon}
                          className="w-4 h-4"
                        />
                      )}
                    </div>
                  </TableHead>

                  <TableHead>Category</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Description</TableHead>

                  {/* Only show Actions column for admins */}
                  {isAdmin && <TableHead className="text-right">Actions</TableHead>}
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={isAdmin ? 6 : 5}
                      className="text-center py-8 text-gray-500 dark:text-gray-400"
                    >
                      No transactions found
                    </TableCell>
                  </TableRow>
                ) : (
                  Array.from(groupedTransactions.entries()).map(([group, items]) => (
                    <TransactionGroup
                      key={group}
                      groupName={group}
                      transactions={items}
                      showGroupHeader={groupBy !== "none"}
                      isAdmin={isAdmin}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteClick}
                    />
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <TransactionFormDialog
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSave}
        transaction={selectedTransaction}
      />

      <DeleteConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        transactionDescription={selectedTransaction?.description}
      />
    </>
  );
}

function TransactionGroup({
  groupName,
  transactions,
  showGroupHeader,
  isAdmin,
  onEdit,
  onDelete,
}: {
  groupName: string;
  transactions: Transaction[];
  showGroupHeader: boolean;
  isAdmin: boolean;
  onEdit: (t: Transaction) => void;
  onDelete: (t: Transaction) => void;
}) {
  const total = transactions.reduce((sum, t) => {
    return sum + (t.type === "income" ? t.amount : -t.amount);
  }, 0);

  return (
    <>
      {showGroupHeader && (
        <TableRow className="bg-muted/50">
          <TableCell colSpan={isAdmin ? 6 : 5} className="font-semibold py-2">
            <div className="flex justify-between items-center">
              <span>{groupName}</span>
              <span className={total >= 0 ? "text-green-600" : "text-red-500"}>
                {formatAmount(Math.abs(total))} ({transactions.length})
              </span>
            </div>
          </TableCell>
        </TableRow>
      )}
      {transactions.map((transaction) => (
        <TableRow
          key={transaction.id}
          className="transition-colors duration-150 hover:bg-muted/50"
        >
          <TableCell className="text-gray-600 dark:text-gray-300">
            {transaction.date}
          </TableCell>
          <TableCell
            className={`font-medium ${
              transaction.type === "income"
                ? "text-green-600 dark:text-green-400"
                : "text-red-500 dark:text-red-400"
            }`}
          >
            {transaction.type === "income" ? "+" : "-"}
            {formatAmount(transaction.amount)}
          </TableCell>
          <TableCell className="text-gray-600 dark:text-gray-300">
            {transaction.category}
          </TableCell>
          <TableCell>
            <Badge
              variant={transaction.type === "income" ? "default" : "destructive"}
              className={
                transaction.type === "income"
                  ? "bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-300"
                  : "bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-300"
              }
            >
              {transaction.type}
            </Badge>
          </TableCell>
          <TableCell className="text-gray-600 dark:text-gray-300 max-w-50 truncate">
            {transaction.description}
          </TableCell>
          {isAdmin && (
            <TableCell className="text-right">
              <div className="flex justify-end gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(transaction)}
                  className="h-8 w-8 p-0 transition-transform duration-150 hover:scale-110"
                >
                  <HugeiconsIcon
                    icon={PencilEdit01Icon}
                    className="w-4 h-4 text-gray-600 dark:text-gray-400"
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(transaction)}
                  className="h-8 w-8 p-0 transition-transform duration-150 hover:scale-110"
                >
                  <HugeiconsIcon
                    icon={Delete01Icon}
                    className="w-4 h-4 text-red-500 dark:text-red-400"
                  />
                </Button>
              </div>
            </TableCell>
          )}
        </TableRow>
      ))}
    </>
  );
}
