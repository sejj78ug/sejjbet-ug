import React from "react";
import { HeartIcon } from "@heroicons/react/24/outline";

export default function SystemHealthWidget() {
  const health = {
    uptime: "99.98%",
    latency: "120ms",
    errorsToday: 2,
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-5">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <HeartIcon className="h-6 w-6 text-red-500" />
        System Health
      </h2>
      <ul className="space-y-2 text-sm text-gray-700">
        <li>Uptime: <span className="font-semibold text-green-600">{health.uptime}</span></li>
        <li>Latency: <span className="font-semibold text-blue-600">{health.latency}</span></li>
        <li>Errors Today: <span className="font-semibold text-red-600">{health.errorsToday}</span></li>
      </ul>
    </div>
  );
}