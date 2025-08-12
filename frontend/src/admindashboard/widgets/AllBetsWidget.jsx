import React, { useState, useEffect } from "react";

export default function BettingAnalyticsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bets/stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-sm text-gray-500">Loading betting stats...</div>;
  if (!stats) return <div className="text-sm text-red-500">No data available.</div>;

  return (
    <section className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Betting Analytics</h2>
      <ul className="text-sm text-gray-700 space-y-2">
        <li>Total Bets: {stats.totalBets}</li>
        <li>Win Rate: {stats.winRate}%</li>
        <li>Total Payout: ${stats.totalPayout}</li>
        <li>Top Market: {stats.topMarket}</li>
      </ul>
    </section>
  );
}