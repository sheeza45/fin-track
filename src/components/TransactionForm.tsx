"use client";

import { useState } from "react";

export default function TransactionForm({
  onAddTransaction,
}: {
  onAddTransaction: (title: string, amount: number, type: "income" | "expense") => void;
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("income");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;
    onAddTransaction(title, parseFloat(amount), type);
    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded-xl space-y-3">
      <input
        type="text"
        placeholder="Title (e.g. Salary, Food)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border rounded"
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full p-2 border rounded"
      />
      <select
        value={type}
        onChange={(e) => setType(e.target.value as "income" | "expense")}
        className="w-full p-2 border rounded"
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button className="w-full bg-blue-500 text-white p-2 rounded">Add Transaction</button>
    </form>
  );
}
