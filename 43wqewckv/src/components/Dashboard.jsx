import React from "react";

export default function Dashboard({ accounts, transactions }) {
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const recentTx = transactions.slice(0, 3);

  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="text-lg font-bold mb-2">Dashboard</h2>
      <p>Total Balance: ${totalBalance}</p>
      <h3 className="mt-4 font-semibold">Recent Transactions:</h3>
      <ul>
        {recentTx.map((tx) => (
          <li key={tx.id}>{tx.description} - ${tx.amount}</li>
        ))}
      </ul>
    </div>
  );
}
