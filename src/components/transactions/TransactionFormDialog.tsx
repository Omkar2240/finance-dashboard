// ===========================================
// TRANSACTION FORM DIALOG
// ===========================================
// This component shows a popup form to add or edit a transaction
// It's used by both "Add" and "Edit" actions

"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES } from "@/data/transactions";
import type { Transaction, TransactionType } from "@/types/transactions";

// Props this component accepts
interface TransactionFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    date: string;
    amount: number;
    category: string;
    type: TransactionType;
    description: string;
  }) => void;
  transaction?: Transaction; // If provided, we're editing; if not, we're adding
}

export default function TransactionFormDialog({
  isOpen,
  onClose,
  onSave,
  transaction,
}: TransactionFormDialogProps) {
  // Form state - these hold the values user types in
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [description, setDescription] = useState("");

  // When the dialog opens with a transaction (edit mode),
  // fill the form with existing values
  useEffect(() => {
    if (transaction) {
      // Editing - populate form with existing data
      setDate(transaction.date);
      setAmount(transaction.amount.toString());
      setCategory(transaction.category);
      setType(transaction.type);
      setDescription(transaction.description);
    } else {
      // Adding new - clear the form
      setDate("");
      setAmount("");
      setCategory("");
      setType("expense");
      setDescription("");
    }
  }, [transaction, isOpen]);

  // Handle form submission
  const handleSubmit = () => {
    // Basic validation - make sure required fields are filled
    if (!date || !amount || !category) {
      alert("Please fill in all required fields");
      return;
    }

    // Call the onSave function passed by parent
    onSave({
      date,
      amount: Number(amount),
      category,
      type,
      description,
    });

    // Close the dialog
    onClose();
  };

  // Determine if we're adding or editing (for the title)
  const isEditing = !!transaction;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Transaction" : "Add New Transaction"}
          </DialogTitle>
        </DialogHeader>

        {/* Form fields */}
        <div className="grid gap-4 py-4">
          {/* Date field */}
          <div className="grid gap-2">
            <Label htmlFor="date">Date *</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Amount field */}
          <div className="grid gap-2">
            <Label htmlFor="amount">Amount (₹) *</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Category dropdown */}
          <div className="grid gap-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Type dropdown (income/expense) */}
          <div className="grid gap-2">
            <Label htmlFor="type">Type *</Label>
            <Select value={type} onValueChange={(val) => setType(val as TransactionType)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description field */}
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="What was this for?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        {/* Footer with action buttons */}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {isEditing ? "Save Changes" : "Add Transaction"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
