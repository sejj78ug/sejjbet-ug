import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

export default function BetHistory() {
  const navigate = useNavigate();

  const [bets, setBets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeSection, setActiveSection] = useState("");

  const settleBetsAfter2Min = (betsList) => {
    const now = new Date();
    return betsList.map((bet) => {
      if (bet.status === "pending") {
        const placedAt = new Date(bet.placed_at);
        const diffMs = now - placedAt;
        if (diffMs > 2 * 60 * 1000) {
          const isWin = Math.random() > 0.5;
          return {
            ...bet,
            status: isWin ? "win" : "lost",
          };
        }
      }
      return bet;
    });
  };

  const fetchBets = async () => {
    setLoading(true);
    setError("");
    const userInfoStr = localStorage.getItem("sejjUser");

    if (!userInfoStr) {
      setError("No user ID found. Please login or place a bet first.");
      setLoading(false);
      return;
    }

    let userInfo;
    try {
      userInfo = JSON.parse(userInfoStr);
    } catch {
      setError("User info corrupted. Please login again.");
      setLoading(false);
      return;
    }

    if (!userInfo.user_id) {
      setError("User ID missing. Please login again.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`http://localhost:3000/api/bets/user/${userInfo.user_id}`);
      if (!res.ok) throw new Error("Failed to fetch bets");
      const data = await res.json();

      const settledBets = settleBetsAfter2Min(data);
      setBets(settledBets);
    } catch {
      setError("Failed to load bets");
    } finally {
      setLoading(false);
    }
  };

  const openBets = bets.filter((b) => b.status === "pending");
  const settledBets = bets.filter((b) => b.status === "win" || b.status === "lost");

  const formatCurrency = (amount) => {
    if (amount == null) return "UGX 0.00";
    const cleanAmount = String(amount).replace(/[^0-9.]/g, "");
    const num = parseFloat(cleanAmount);
    if (isNaN(num)) return "UGX 0.00";
    return "UGX " + num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const handleSectionClick = (section) => {
    if (bets.length === 0) {
      fetchBets();
    }
    setActiveSection(section);
  };

  return (
    <section className="min-h-screen bg-white text-gray-900 relative flex flex-col">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 bg-green-700 text-white px-4 py-1 rounded text-sm hover:bg-green-800 z-50"
      >
        Back
      </button>

      <main
        className="flex-grow px-6 pt-16 max-w-xl mx-auto space-y-8 overflow-auto pb-24"
      >
        <h1 className="text-2xl font-extrabold text-[#00b140] mb-6">Bet History</h1>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => handleSectionClick("open")}
            className={`flex-1 py-3 rounded-md font-semibold transition-colors duration-200 ${
              activeSection === "open"
                ? "bg-yellow-400 text-black shadow-lg"
                : "bg-yellow-100 text-yellow-900 hover:bg-yellow-300"
            }`}
          >
            Open Bets
          </button>
          <button
            onClick={() => handleSectionClick("settled")}
            className={`flex-1 py-3 rounded-md font-semibold transition-colors duration-200 ${
              activeSection === "settled"
                ? "bg-green-700 text-white shadow-lg"
                : "bg-green-100 text-green-900 hover:bg-green-400"
            }`}
          >
            Settled Bets
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500 mt-8">Loading bets...</p>
        ) : error ? (
          <>
            <p className="text-center text-red-600 mt-8 font-semibold">{error}</p>
            <button
              onClick={() => navigate("/login")}
              className="mt-4 bg-[#00b140] text-white px-5 py-2 rounded-md hover:bg-green-800 transition"
            >
              Go to Login
            </button>
          </>
        ) : bets.length === 0 && activeSection !== "" ? (
          <p className="text-center text-gray-500 mt-8 italic">No bets found in this category.</p>
        ) : activeSection === "open" ? (
          <>
            {openBets.length === 0 ? (
              <p className="text-gray-600 italic">No open bets currently.</p>
            ) : (
              openBets
                .slice()
                .reverse()
                .map((bet, i) => (
                  <div
                    key={`open-${i}`}
                    className="bg-white rounded-lg border border-yellow-300 shadow-md p-5 mb-5 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex justify-between text-sm text-yellow-700 mb-3 font-semibold">
                      <div>Placed: {new Date(bet.placed_at).toLocaleString()}</div>
                      <div>Stake: {formatCurrency(bet.stake)}</div>
                    </div>

                    <div className="mb-3 text-yellow-800 font-bold text-lg">
                      Total Odds: {Number(bet.odds).toFixed(2)}
                    </div>

                    <div className="mb-3 flex justify-between font-bold text-yellow-600 text-xl">
                      <span>Payout:</span>
                      <span>{formatCurrency(bet.payout)} (Pending)</span>
                    </div>

                    <div className="text-gray-800 text-lg font-semibold mb-1">
                      {bet.home_team} <span className="text-yellow-500">vs</span> {bet.away_team}
                    </div>
                    <div className="text-sm text-gray-500 mb-2">
                      Match Date: {new Date(bet.match_date).toLocaleDateString()}
                    </div>

                    <div className="text-gray-700 text-sm">
                      Market: <span className="font-semibold">{bet.market_type}</span> | Selection:{" "}
                      <span className="font-semibold">{bet.selection}</span>
                    </div>
                  </div>
                ))
            )}
          </>
        ) : activeSection === "settled" ? (
          <>
            {settledBets.length === 0 ? (
              <p className="text-gray-600 italic">No settled bets yet.</p>
            ) : (
              settledBets
                .slice()
                .reverse()
                .map((bet, i) => {
                  const isWin = bet.status === "win";
                  return (
                    <div
                      key={`settled-${i}`}
                      className={`rounded-lg p-5 mb-5 shadow-md border ${
                        isWin ? "border-green-600 bg-green-50" : "border-red-600 bg-red-50"
                      } hover:shadow-xl transition-shadow`}
                    >
                      <div className="flex justify-between text-sm text-gray-700 mb-3 font-semibold">
                        <div>Placed: {new Date(bet.placed_at).toLocaleString()}</div>
                        <div>Stake: {formatCurrency(bet.stake)}</div>
                      </div>

                      <div className={`mb-3 text-lg font-bold ${isWin ? "text-green-700" : "text-red-700"}`}>
                        Total Odds: {Number(bet.odds).toFixed(2)}
                      </div>

                      <div
                        className={`mb-3 flex justify-between text-xl font-extrabold ${
                          isWin ? "text-green-800" : "text-red-800"
                        }`}
                      >
                        <span>Payout:</span>
                        <span>{formatCurrency(bet.payout)}</span>
                      </div>

                      <div className="text-gray-900 font-semibold text-lg mb-1">
                        {bet.home_team} <span className="text-yellow-600">vs</span> {bet.away_team}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        Match Date: {new Date(bet.match_date).toLocaleDateString()}
                      </div>

                      <div className="text-gray-700 text-sm">
                        Market: <span className="font-semibold">{bet.market_type}</span> | Selection:{" "}
                        <span className="font-semibold">{bet.selection}</span>
                      </div>

                      <div
                        className={`mt-3 font-extrabold text-xl ${
                          isWin ? "text-green-800" : "text-red-800"
                        }`}
                      >
                        {isWin ? "WIN" : "LOST"}
                      </div>
                    </div>
                  );
                })
            )}
          </>
        ) : (
          <p className="text-center text-gray-500 mt-8 italic">Select a section above to view bets.</p>
        )}
      </main>

      <footer className="sticky bottom-0 left-0 w-full bg-gray-100 border-t border-gray-300 z-50 text-sm py-3 px-6">
        <Footer />
      </footer>
    </section>
  );
}
