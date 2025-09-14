export function getAccounts() {
    return [
      { id: 1, name: "Savings Account", balance: 5000 },
      { id: 2, name: "Checking Account", balance: 2000 },
    ];
  }
  
  export function getTransactions() {
    return [
      { id: 1, date: "2025-09-01", description: "Deposit", amount: 1000 },
      { id: 2, date: "2025-09-05", description: "Grocery", amount: -200 },
      { id: 3, date: "2025-09-10", description: "Transfer", amount: -500 },
      { id: 4, date: "2025-09-12", description: "Salary", amount: 3000 },
    ];
  }
  