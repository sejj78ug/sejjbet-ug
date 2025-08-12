import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

export default function Transactions() {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-white text-gray-800 relative pb-16">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 bg-green-600 text-white px-4 py-1 rounded text-sm hover:bg-green-700 z-50"
      >
        Back
      </button>

      <main className="px-4 pt-16 pb-6 max-w-xl mx-auto space-y-4">
        <h1 className="text-xl font-bold text-pawaGreen">Transactions</h1>
        <p>Track all your financial activity including deposits, withdrawals, and internal transfers.</p>
        <p>Each entry includes timestamps, amounts, and status indicators for full transparency.</p>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-gray-100 border-t border-gray-300 z-40 text-sm py-2 px-4">
        <Footer />
      </footer>
    </section>
  );
}