import React, { useState, useEffect } from "react";

export default function LoginAuditPage() {
  const [logins, setLogins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/logins")
      .then((res) => res.json())
      .then((data) => {
        setLogins(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-sm text-gray-500">Loading login data...</div>;
  if (!logins.length) return <div className="text-sm text-red-500">No login attempts found.</div>;

  return (
    <section className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Login Audit</h2>
      <ul className="text-sm text-gray-700 space-y-1 max-h-64 overflow-y-auto">
        {logins.map((log, idx) => (
          <li key={idx} className="border-b py-1">
            <strong>{log.timestamp}</strong> — {log.username} from {log.ip} ({log.status})
          </li>
        ))}
      </ul>
    </section>
  );
}