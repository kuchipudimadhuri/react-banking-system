import React from "react";

export default function Accounts({ accounts }) {
  return (
    <div className="bg-white p-4 shadow rounded">
      <h2 className="text-lg font-bold mb-2">Accounts</h2>
      <ul>
        {accounts.map((acc) => (
          <li key={acc.id} className="border-b py-2">
            {acc.name} - Balance: ${acc.balance}
          </li>
        ))}
      </ul>
    </div>
  );
}
