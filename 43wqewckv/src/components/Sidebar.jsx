import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md p-4">
      <nav>
        <ul className="space-y-2">
          <li className="font-medium">Dashboard</li>
          <li className="font-medium">Accounts</li>
          <li className="font-medium">Transactions</li>
        </ul>
      </nav>
    </aside>
  );
}
