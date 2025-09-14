import React from "react";

export default function Transactions({ transactions }) {
  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="text-lg font-bold mb-2">Transactions</h2>
      <ul>
        {transactions.map((tx) => (
          <li key={tx.id} className="border-b py-2">
            {tx.date} - {tx.description} - ${tx.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
