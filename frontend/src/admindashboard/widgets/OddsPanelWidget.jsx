import React from "react";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";

export default function OddsPanelWidget() {
  const odds = [
    { match: "Team A vs Team B", odds: "2.5", status: "Active" },
    { match: "Team C vs Team D", odds: "1.8", status: "Suspended" },
  ];

  return (
    <div className="bg-white shadow-md rounded-lg p-5">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <AdjustmentsHorizontalIcon className="h-6 w-6 text-orange-600" />
        Odds Management
      </h2>
      <ul className="space-y-2 text-sm text-gray-700">
        {odds.map((item, idx) => (
          <li key={idx} className="border-b pb-2">
            <span className="font-medium">{item.match}</span> — Odds: {item.odds}
            <span
              className={`ml-2 px-2 py-0.5 rounded text-xs ${
                item.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}
            >
              {item.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}