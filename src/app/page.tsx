"use client";

import { useState } from "react";
import TransactionForm from "@/components/TransactionForm";
import TransactionList from "@/components/TransactionList";
import BalanceCard from "@/components/BalanceCard";

type Transaction = {
  title: string;
  amount: number;
  type: "income" | "expense";
};

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (title: string, amount: number, type: "income" | "expense") => {
    setTransactions([...transactions, { title, amount, type }]);
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">💳 Personal Finance Dashboard</h1>
      <div className="max-w-2xl mx-auto space-y-6">
        <BalanceCard balance={balance} income={income} expense={expense} />
        <TransactionForm onAddTransaction={addTransaction} />
        <TransactionList transactions={transactions} />
      </div>
    </main>
  );
}
