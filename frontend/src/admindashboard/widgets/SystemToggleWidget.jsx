import React, { useState } from "react";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";

export default function SystemToggleWidget() {
  const [isSystemOnline, setSystemOnline] = useState(true);

  return (
    <div className="bg-white shadow-md rounded-lg p-5">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
        System Controls
      </h2>
      <button
        onClick={() => setSystemOnline(!isSystemOnline)}
        className={`px-4 py-2 rounded font-semibold text-white transition ${
          isSystemOnline ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
        }`}
      >
        {isSystemOnline ? "System Online" : "System Offline"}
      </button>
    </div>
  );
}