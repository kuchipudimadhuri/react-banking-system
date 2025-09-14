import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Accounts from "./components/Accounts";
import Transactions from "./components/Transactions";
import Dashboard from "./components/Dashboard";
import { getAccounts, getTransactions } from "./services/api";

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    setAccounts(getAccounts());
    setTransactions(getTransactions());
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-4 overflow-auto">
          <Dashboard accounts={accounts} transactions={transactions} />
          <div className="grid grid-cols-2 gap-4 mt-4">
            <Accounts accounts={accounts} />
            <Transactions transactions={transactions} />
          </div>
        </main>
      </div>
    </div>
  );
}
