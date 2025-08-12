import React, { useEffect, useState } from "react";

export default function TransactionWidgets() {
  const [transactions, setTransactions] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper: convert formatted "UGX 5,000.00" string to number
  function parseAmount(amountStr, id) {
    if (typeof amountStr !== "string") {
      console.warn(`Invalid amount for transaction id ${id}: Not a string`);
      return 0;
    }
    const cleaned = amountStr.replace(/UGX\s?|,/g, "").trim();
    const num = Number(cleaned);
    if (isNaN(num)) {
      console.warn(`Invalid amount for transaction id ${id}: ${amountStr}`);
      return 0;
    }
    return num;
  }

  useEffect(() => {
    fetch("http://localhost:3000/api/users/transactions")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch transactions");
        return res.json();
      })
      .then((data) => {
        setTransactions(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Transaction fetch error:", err);
        setError("Could not load transactions.");
        setLoading(false);
      });
  }, []);

  // Sort transactions by id ascending before filtering
  const sortedTransactions = [...transactions].sort((a, b) => a.id - b.id);

  const filtered = sortedTransactions.filter((tx) => {
    const term = searchTerm.toLowerCase();
    return (
      tx.first_name?.toLowerCase().includes(term) ||
      tx.last_name?.toLowerCase().includes(term) ||
      tx.payment_method?.toLowerCase().includes(term) ||
      tx.transaction_type?.toLowerCase().includes(term)
    );
  });

  if (loading) {
    return <div className="p-4">Loading transactions...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  return (
    <div className="bg-white p-4 rounded shadow col-span-full overflow-auto">
      <h2 className="text-base font-semibold mb-3">Recent Transactions</h2>

      {/* Accessible label for screen readers */}
      <label htmlFor="search" className="sr-only">
        Search Transactions
      </label>
      <input
        type="text"
        id="search"
        name="search"
        placeholder="Search by name, method, or type..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 px-3 py-2 border border-gray-300 rounded text-sm w-full max-w-md"
        autoComplete="off"
        aria-label="Search transactions by name, method, or type"
      />

      {/* Responsive scroll wrapper */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs text-left border border-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-2 py-1 border-b">ID</th>
              <th className="px-2 py-1 border-b">First Name</th>
              <th className="px-2 py-1 border-b">Last Name</th>
              <th className="px-2 py-1 border-b">Type</th>
              <th className="px-2 py-1 border-b">Amount</th>
              <th className="px-2 py-1 border-b">Method</th>
              <th className="px-2 py-1 border-b">Mobile</th>
              <th className="px-2 py-1 border-b">Status</th>
              <th className="px-2 py-1 border-b">Description</th>
              <th className="px-2 py-1 border-b">Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tx) => {
              const amountNum = parseAmount(tx.amount, tx.id);
              return (
                <tr key={tx.id} className="border-t hover:bg-gray-50">
                  <td className="px-2 py-1">{tx.id}</td>
                  <td className="px-2 py-1">{tx.first_name ?? ""}</td>
                  <td className="px-2 py-1">{tx.last_name ?? ""}</td>
                  <td className="px-2 py-1 capitalize">{tx.transaction_type}</td>
                  <td className="px-2 py-1">
                    UGX{" "}
                    {amountNum.toLocaleString("en-UG", {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                  <td className="px-2 py-1">{tx.payment_method}</td>
                  <td className="px-2 py-1">{tx.mobile}</td>
                  <td className="px-2 py-1 font-medium text-green-600">
                    completed
                  </td>
                  <td className="px-2 py-1">{tx.description}</td>
                  <td className="px-2 py-1">{tx.created_at}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
