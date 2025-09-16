"use client";

export default function BalanceCard({
  balance,
  income,
  expense,
}: {
  balance: number;
  income: number;
  expense: number;
}) {
  return (
    <div className="bg-white p-6 shadow rounded-xl text-center">
      <h2 className="text-xl font-bold mb-2">Current Balance</h2>
      <p className="text-2xl font-semibold text-green-600">💲{balance}</p>
      <div className="flex justify-between mt-4">
        <div>
          <p className="text-green-500 font-semibold">Income</p>
          <p>💲{income}</p>
        </div>
        <div>
          <p className="text-red-500 font-semibold">Expenses</p>
          <p>💲{expense}</p>
        </div>
      </div>
    </div>
  );
}
