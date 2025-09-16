"use client";

type Transaction = {
  title: string;
  amount: number;
  type: "income" | "expense";
};

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="bg-white p-4 shadow rounded-xl">
      <h2 className="text-lg font-bold mb-2">Transactions</h2>
      <ul className="divide-y">
        {transactions.length === 0 ? (
          <li className="py-2 text-gray-500 text-center">No transactions yet</li>
        ) : (
          transactions.map((t, index) => (
            <li key={index} className="flex justify-between py-2">
              <span>{t.title}</span>
              <span className={t.type === "income" ? "text-green-600" : "text-red-600"}>
                {t.type === "income" ? "+" : "-"}${t.amount}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
