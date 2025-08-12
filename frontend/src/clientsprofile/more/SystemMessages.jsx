import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

export default function SystemMessages() {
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
        <h1 className="text-xl font-bold text-pawaGreen">System Messages</h1>
        <p>Here you'll find important updates from the platform, including maintenance notices, feature rollouts, and security alerts.</p>
        <p>We recommend checking this section regularly to stay informed.</p>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-gray-100 border-t border-gray-300 z-40 text-sm py-2 px-4">
        <Footer />
      </footer>
    </section>
  );
}