import { useEffect, useState } from "react";
import emptyBetslip from "../assets/empty-betslip.png";

export default function BetslipForm({
  selections,
  stake,
  setStake,
  acceptedOdds,
  setAcceptedOdds,
  onPlaceBet,
  onClear,
  onRemove,
  totalOdds,
  potentialWinnings,
  winBonus,
  payout,
}) {
  const [userBalance, setUserBalance] = useState(null);
  const hasSelections = selections.length > 0;

  // Robust formatCurrency function
  const formatCurrency = (amount) => {
    if (amount === null || amount === undefined || amount === "") return "UGX 0.00";

    // Clean string, keep digits and dot only
    const cleaned = String(amount).replace(/[^0-9.]/g, "");
    const num = parseFloat(cleaned);

    if (isNaN(num)) return "UGX 0.00";

    return "UGX " + num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Fetch user balance on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("sejjUser");
    if (!storedUser) {
      console.warn("⚠️ No sejjUser found in localStorage");
      return;
    }

    try {
      const parsed = JSON.parse(storedUser);
      if (!parsed.user_id) {
        console.warn("⚠️ user_id missing in parsed sejjUser:", parsed);
        return;
      }

      const userId = parsed.user_id;

      fetch(`http://localhost:3000/api/users/${userId}/balance`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          if (data && typeof data.balance === "string") {
            const numeric = Number(data.balance.replace(/[^\d.]/g, ""));
            setUserBalance(numeric);
            console.log("✅ Parsed balance from backend:", numeric);
          } else {
            console.warn("⚠️ Unexpected balance response:", data);
          }
        })
        .catch((err) => {
          console.error("❌ Failed to fetch balance:", err);
          setUserBalance(0); // fallback
        });
    } catch (err) {
      console.error("❌ Failed to parse sejjUser from localStorage:", err);
    }
  }, []);

  const handleStakeChange = (e) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) {
      setStake(val);
    }
  };

  return (
    <aside
      className={`w-72 h-full shadow-lg border-4 rounded-l-lg transition-all duration-300 ${
        hasSelections ? "bg-white border-pawaGreen shadow-pawaGreen/50" : "bg-gray-50 border-gray-300"
      }`}
    >
      <div className="h-full px-4 py-4 space-y-4 text-sm flex flex-col overflow-y-auto">
        <h2 className="text-xl font-bold text-pawaGreen text-center drop-shadow">🧾 Betslip</h2>

        {hasSelections ? (
          selections.map((match, i) => (
            <div
              key={i}
              className="border border-gray-300 rounded px-2 py-1 flex justify-between items-center bg-white shadow-sm hover:shadow-md"
            >
              <div className="max-w-[60%]">
                {match.displayLabel ? (
                  match.displayLabel
                ) : (
                  <>
                    <div className="font-semibold truncate">{match.home_team} vs {match.away_team}</div>
                    <div className="text-gray-500 text-xs truncate">MD {match.match_day}</div>
                    <div className="italic text-xs">{match.pick}</div>
                  </>
                )}
              </div>
              <div className="text-pawaGreen font-bold min-w-[40px] text-right">{match.odds}</div>
              <button
                className="text-red-500 hover:text-red-700 ml-2 text-xs"
                onClick={() => onRemove(match)}
                aria-label="Remove selection"
                title="Remove selection"
              >
                ✕
              </button>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-8 space-y-3 text-gray-500">
            <img src={emptyBetslip} alt="Empty Betslip" className="w-24 h-24 opacity-70" />
            <p className="text-sm font-medium">Your betslip is empty</p>
            <p className="text-xs">Start selecting matches to place your bet</p>
          </div>
        )}

        {hasSelections && (
          <>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Total Odds:</span>
                <span className="font-bold text-pawaGreen">{totalOdds.toFixed(2)}</span>
              </div>

              <div className="flex justify-between items-center gap-2">
                <label htmlFor="stake" className="select-none">Stake:</label>
                <input
                  type="text"
                  id="stake"
                  value={stake}
                  onChange={handleStakeChange}
                  className="w-20 border border-gray-300 rounded px-2 py-1 text-right"
                  inputMode="numeric"
                  pattern="[0-9]*"
                />
                <span className="text-xs text-gray-600">UGX</span>
              </div>

              <div className="flex justify-between">
                <span>Win Bonus (15%):</span>
                <span className="font-bold text-pawaGreen">{formatCurrency(winBonus)}</span>
              </div>
              <div className="flex justify-between">
                <span>Payout:</span>
                <span className="font-bold text-pawaGreen">
                  {payout && Number(payout) > 0 ? formatCurrency(payout) : "Pending"}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="acceptOdds"
                  checked={acceptedOdds}
                  onChange={(e) => setAcceptedOdds(e.target.checked)}
                />
                <label htmlFor="acceptOdds" className="text-xs select-none">
                  I accept the current odds
                </label>
              </div>

              {userBalance !== null && (
                <div className="text-xs text-gray-700">
                  Your balance: {formatCurrency(userBalance)}
                </div>
              )}
            </div>

            <button
              disabled={!acceptedOdds || stake === "" || Number(stake) <= 0}
              onClick={onPlaceBet}
              className={`w-full py-2 rounded mt-4 font-semibold text-white ${
                acceptedOdds && stake !== "" && Number(stake) > 0
                  ? "bg-pawaGreen hover:bg-green-600 cursor-pointer"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              PLACE BET
            </button>

            <button
              onClick={onClear}
              className="w-full py-2 rounded mt-2 font-semibold text-pawaGreen border border-pawaGreen hover:bg-pawaGreen hover:text-white transition"
            >
              CLEAR ALL
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
