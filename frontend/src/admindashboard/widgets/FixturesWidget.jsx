import React, { useState, useEffect } from "react";

export default function FixtureManagementPage() {
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/fixtures")
      .then((res) => res.json())
      .then((data) => {
        setFixtures(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-sm text-gray-500">Loading fixtures...</div>;
  if (!fixtures.length) return <div className="text-sm text-red-500">No fixtures found.</div>;

  return (
    <section className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Fixture Management</h2>
      <ul className="text-sm text-gray-700 space-y-1 max-h-64 overflow-y-auto">
        {fixtures.map((f, idx) => (
          <li key={idx} className="border-b py-1">
            {f.homeTeam} vs {f.awayTeam} — {f.kickoff} ({f.status})
          </li>
        ))}
      </ul>
    </section>
  );
}