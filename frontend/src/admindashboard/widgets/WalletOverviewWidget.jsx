import React, { useEffect, useState } from "react";

export default function WalletOverview() {
  const [wallets, setWallets] = useState([]);
  const [filteredWallets, setFilteredWallets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/wallets")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch wallets");
        return res.json();
      })
      .then(data => {
        setWallets(data);
        setFilteredWallets(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Wallet fetch error:", err);
        setError("Could not load wallet data.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = wallets.filter(w =>
      w.first_name.toLowerCase().includes(term) ||
      w.last_name.toLowerCase().includes(term) ||
      w.mobile.toLowerCase().includes(term)
    );
    setFilteredWallets(filtered);
  }, [searchTerm, wallets]);
    if (loading) {
    return (
      <div className="bg-white p-4 rounded shadow col-span-full">
        <p className="text-sm text-gray-500">Loading wallets...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-4 rounded shadow col-span-full">
        <p className="text-sm text-red-500">{error}</p>
      </div>
    );
  }

  const totalBalance = filteredWallets.reduce(
    (sum, w) => sum + parseFloat(w.balance),
    0
  );

  return (
    <div className="bg-white p-4 rounded shadow col-span-full overflow-auto">
      <h2 className="text-base font-semibold mb-3">Wallet Overview</h2>

      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          name="wallet_search"
          id="wallet_search"
          placeholder="Search by name or mobile..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded text-sm w-1/2"
        />
        <div className="text-sm font-medium text-gray-700">
          Total Balance: UGX {totalBalance.toLocaleString()}
        </div>
      </div>

      <table className="min-w-full text-xs text-left border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-2 py-1 border-b">Wallet ID</th>
            <th className="px-2 py-1 border-b">User ID</th>
            <th className="px-2 py-1 border-b">First Name</th>
            <th className="px-2 py-1 border-b">Last Name</th>
            <th className="px-2 py-1 border-b">Mobile</th>
            <th className="px-2 py-1 border-b">Balance</th>
            <th className="px-2 py-1 border-b">Currency</th>
            <th className="px-2 py-1 border-b">Created At</th>
          </tr>
        </thead>
        <tbody>
          {filteredWallets.map(w => (
            <tr key={w.wallet_id} className="border-t hover:bg-gray-50">
              <td className="px-2 py-1">{w.wallet_id}</td>
              <td className="px-2 py-1">{w.user_id}</td>
              <td className="px-2 py-1">{w.first_name}</td>
              <td className="px-2 py-1">{w.last_name}</td>
              <td className="px-2 py-1">{w.mobile}</td>
              <td className="px-2 py-1">UGX {parseFloat(w.balance).toLocaleString()}</td>
              <td className="px-2 py-1">{w.currency}</td>
              <td className="px-2 py-1">{new Date(w.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}