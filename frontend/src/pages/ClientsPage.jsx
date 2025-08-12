import Betslip from "./BetslipForm";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBullhorn,
  FaTicketAlt,
  FaFileAlt,
  FaQuestionCircle,
  FaArrowRight,
  FaSignOutAlt,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaBars,
} from "react-icons/fa";
import { UserIcon } from "@heroicons/react/24/solid";
import logo from "../assets/logo1.png";

import PremierLeaguePreseason from "./PremierLeaguePreseason";
import PremierLeagueFinal from "./PremierLeagueFinal";
import LiveMatches from "./LiveMatches";

export default function ClientsPage() {
  const [user, setUser] = useState(null);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [leftMenuOpen, setLeftMenuOpen] = useState(false);
  const [dropdowns, setDropdowns] = useState({
    notifications: false,
    profile: false,
    bets: false,
    statement: false,
    help: false,
    more: false,
  });

  const [selectedTable, setSelectedTable] = useState("preseason");
  const [selections, setSelections] = useState([]);
  const [stake, setStake] = useState(100);
  const [acceptedOdds, setAcceptedOdds] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("sejjUser");
    if (!stored) {
      navigate("/loginpage");
    } else {
      const parsed = JSON.parse(stored);
      if (!parsed.user_id || isNaN(Number(parsed.user_id))) {
        console.warn("User ID missing or invalid in localStorage:", parsed);
        return;
      }

      setUser(parsed);
      console.log("User info:", parsed);

      fetch(`http://localhost:3000/api/users/${parsed.user_id}/balance`)
        .then((res) => res.json())
        .then((data) => {
          const updatedUser = { ...parsed, account_balance: data.balance };
          setUser(updatedUser);
          console.log("Account balance:", data.balance);

          if (sessionStorage.getItem("justDeposited")) {
            console.log("✅ Deposit successful.");
            sessionStorage.removeItem("justDeposited");
          }

          if (sessionStorage.getItem("justWithdrawn")) {
            console.log("✅ Withdrawal successful.");
            sessionStorage.removeItem("justWithdrawn");
          }
        })
        .catch((err) => {
          console.error("Balance fetch failed:", err);
        });
    }
  }, [navigate]);

  const toggleDropdown = (key) => {
    setDropdowns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("sejjUser");
    sessionStorage.clear();
    navigate("/loginpage");
  };

  if (!user) return null;

  // FIXED handleSelectMatch to allow only one pick per match and toggle correctly
  const handleSelectMatch = (match) => {
    const existsSamePick = selections.find(
      (m) => m.id === match.id && m.pick === match.pick
    );

    if (existsSamePick) {
      // Remove this pick (toggle off)
      setSelections(
        selections.filter((m) => !(m.id === match.id && m.pick === match.pick))
      );
    } else {
      // Remove any pick from this match, then add the new one
      setSelections([
        ...selections.filter((m) => m.id !== match.id),
        match,
      ]);
    }
  };

  const clearSelections = () => {
    setSelections([]);
    setStake(100);
    setAcceptedOdds(false);
  };

  // Safe parse for odds:
  const safeParseOdds = (odds) => {
    const val = parseFloat(odds);
    return isNaN(val) ? 1 : val;
  };

  const totalOdds = selections.reduce(
    (acc, m) => acc * safeParseOdds(m.odds),
    1
  );

  const stakeNum = Number(stake);
  const validStake = isNaN(stakeNum) || stakeNum <= 0 ? 0 : stakeNum;

  const potentialWinnings = totalOdds * validStake;
  const winBonus = potentialWinnings * 0.15;
  const payout = potentialWinnings + winBonus;

  const formatCurrency = (amount) =>
    isNaN(amount)
      ? "UGX 0.00"
      : "UGX " + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // UPDATED handlePlaceBet to POST to backend with correct payload
  const handlePlaceBet = async () => {
    if (!acceptedOdds) {
      alert("Please accept the current odds.");
      return;
    }
    if (validStake <= 0) {
      alert("Please enter a valid stake amount.");
      return;
    }
    if (selections.length === 0) {
      alert("Please select at least one match.");
      return;
    }

    // Transform selections to backend expected format
    const transformedSelections = selections.map(sel => ({
      fixture_id: sel.id,           // match id assumed as sel.id
      market_type: "full_time",     // or adapt if you have types, for now fixed as "full_time"
      selection: sel.pick,
      odds: sel.odds,
    }));

    const newBet = {
      user_id: user.user_id,  // include user_id here
      date: new Date().toISOString(),
      selections: transformedSelections,
      stake: validStake,
      totalOdds,
      potentialWinnings,
      winBonus,
      payout,
    };

    try {
      const response = await fetch("http://localhost:3000/api/bets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBet),
      });

      if (!response.ok) {
        throw new Error(`Failed to place bet: ${response.statusText}`);
      }

      const data = await response.json();
      console.log("Bet saved:", data);

      alert("Bet placed successfully!");
      clearSelections();
      navigate("/clientsprofile/bets/bet-history");
    } catch (error) {
      console.error(error);
      alert("Error placing bet. Please try again.");
    }
  };

  // Display label for picks, including full time, half time, cards etc
  const marketLabel = (pick) => {
    switch (pick) {
      case "home":
        return "FT Home Win";
      case "draw":
        return "FT Draw";
      case "away":
        return "FT Away Win";
      case "ht_home":
        return "HT Home Win";
      case "ht_draw":
        return "HT Draw";
      case "ht_away":
        return "HT Away Win";
      case "2h_home":
        return "2H Home Win";
      case "2h_draw":
        return "2H Draw";
      case "2h_away":
        return "2H Away Win";
      case "over":
        return "Over 2.5 Goals";
      case "under":
        return "Under 2.5 Goals";
      case "yellow":
        return "Over 1.5 Yellow Cards";
      case "red":
        return "Over 0.5 Red Cards";
      default:
        return "Custom Pick";
    }
  };

  // Custom Betslip rendering: small font, show home_team vs away_team, match day and pick label + odds
  // We will pass these formatted selections to Betslip component
  const formattedSelections = selections.map((sel) => {
    // sel structure assumed to have at least:
    // id, pick (e.g. 'home', 'draw'), odds, home_team, away_team, match_day
    return {
      ...sel,
      displayLabel: (
        <div className="text-xs leading-tight">
          <div>
            <span className="font-semibold">{sel.home_team}</span> vs{" "}
            <span className="font-semibold">{sel.away_team}</span> (MD {sel.match_day})
          </div>
          <div>
            <span className="italic">{marketLabel(sel.pick)}</span> @{" "}
            <span className="font-bold">{sel.odds}</span>
          </div>
        </div>
      ),
    };
  });

  return (
    <section className="h-screen bg-white text-gray-800 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 flex items-center justify-between px-4 py-3 border-b border-gray-300 bg-black z-50">
        <button
          onClick={() => setLeftMenuOpen(true)}
          className="absolute top-3 left-4 z-50 text-white hover:text-pawaGreen transition-colors duration-300"
        >
          <FaBars className="w-5 h-5 drop-shadow-[0_0_4px_#00ffcc]" />
        </button>

        <img
          src={logo}
          alt="SejjPawa Logo"
          className="absolute top-2 left-[114px] w-[40px] h-auto object-contain cursor-pointer z-50 brightness-125 drop-shadow-[0_0_6px_#00ffcc]"
          onClick={() => setAccountMenuOpen(true)}
        />

        <div className="text-xl font-bold text-pawaGreen ml-[160px]">SEJJBET Ug</div>

        <div className="flex items-center gap-4 relative">
          <div className="text-sm text-white font-medium">
            Balance: {user.account_balance || "UGX 0.00"}
          </div>

          <button
            className="bg-pawaGreen text-white px-3 py-1 rounded text-sm hover:bg-green-600"
            onClick={() => {
              sessionStorage.setItem("justDeposited", "true");
              navigate("/deposit");
            }}
          >
            DEPOSIT
          </button>

          <button
            className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600"
            onClick={() => {
              sessionStorage.setItem("justWithdrawn", "true");
              navigate("/withdraw");
            }}
          >
            WITHDRAW
          </button>

          <button
            onClick={() => setAccountMenuOpen(true)}
            className="flex items-center gap-1 bg-gray-200 text-gray-800 px-3 py-1 rounded text-sm hover:bg-gray-300"
          >
            <UserIcon className="h-4 w-4 text-gray-700" />
            ACCOUNT
          </button>
        </div>
      </header>

      {/* Left Sidebar */}
      {leftMenuOpen && (
        <aside className="fixed top-0 left-0 h-full w-72 bg-white p-4 z-[999] shadow-lg transition-all duration-300 flex flex-col border-4 border-pawaGreen rounded-r-lg shadow-pawaGreen/70">
          <div className="flex justify-end mb-2">
            <button onClick={() => setLeftMenuOpen(false)}>
              <FaTimes className="text-gray-500 hover:text-gray-700" />
            </button>
          </div>

          <h2 className="text-2xl font-bold text-pawaGreen text-center mb-4 tracking-wide drop-shadow-md">
            TABLE STANDINGS
          </h2>

          <div className="mb-4 flex justify-center gap-2">
            <button
              onClick={() => setSelectedTable("preseason")}
              className={`px-3 py-1 rounded text-sm font-semibold ${
                selectedTable === "preseason"
                  ? "bg-pawaGreen text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Preseason
            </button>
            <button
              onClick={() => setSelectedTable("final")}
              className={`px-3 py-1 rounded text-sm font-semibold ${
                selectedTable === "final"
                  ? "bg-pawaGreen text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Final Standings
            </button>
          </div>

          <div className="flex-grow overflow-auto">
            {selectedTable === "preseason" && <PremierLeaguePreseason />}
            {selectedTable === "final" && <PremierLeagueFinal />}
          </div>
        </aside>
      )}
      {/* Right Account Menu */}
      {accountMenuOpen && (
        <aside className="fixed top-0 right-0 h-full w-72 bg-white p-4 z-[999] shadow-lg flex flex-col justify-between transition-all duration-300 border-4 border-blue-600 rounded-l-lg shadow-blue-600/50">
          <div>
            <div className="flex justify-end mb-2">
              <button onClick={() => setAccountMenuOpen(false)}>
                <FaTimes className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">📞 {user.mobile}</p>
              <div className="flex gap-2">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                  onClick={() => {
                    sessionStorage.setItem("justDeposited", "true");
                    navigate("/deposit");
                  }}
                >
                  DEPOSIT
                </button>
                <button
                  className="border border-blue-700 text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-100"
                  onClick={() => {
                    sessionStorage.setItem("justWithdrawn", "true");
                    navigate("/withdraw");
                  }}
                >
                  WITHDRAW
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm text-gray-800">
              {[
                {
                  key: "profile",
                  icon: <FaUser />,
                  label: "Profile",
                  items: [, "Change Password", "Self Execution"],
                },
                {
                  key: "notifications",
                  icon: <FaBullhorn />,
                  label: "Notifications",
                  items: ["Promo Alerts", "System Messages"],
                },
                {
                  key: "bets",
                  icon: <FaTicketAlt />,
                  label: "My Bets",
                  items: ["Active Bets", "Bet History"],
                },
                {
                  key: "statement",
                  icon: <FaFileAlt />,
                  label: "Statement",
                  items: ["Transactions", "Summary"],
                },
                {
                  key: "help",
                  icon: <FaQuestionCircle />,
                  label: "Help",
                  items: ["FAQs", "Contact Support"],
                },
              ].map(({ key, icon, label, items }) => (
                <div key={key}>
                  <button
                    onClick={() => toggleDropdown(key)}
                    className="flex items-center justify-between w-full hover:text-blue-600"
                  >
                    <span className="flex items-center gap-2">
                      {icon}
                      {label}
                    </span>
                    {dropdowns[key] ? (
                      <FaChevronUp className="text-gray-400" />
                    ) : (
                      <FaChevronDown className="text-gray-400" />
                    )}
                  </button>
                  {dropdowns[key] && (
                    <div className="ml-6 mt-2 space-y-2">
                      {items.map((item, i) => {
                        const itemLabel =
                          typeof item === "string" ? item : item.label;
                        const itemIcon =
                          typeof item === "string" ? null : item.icon;
                        return (
                          <button
                            key={i}
                            onClick={() => {
                              const route = itemLabel
                                .toLowerCase()
                                .replace(/\s+/g, "-");
                              navigate(`/clientsprofile/${key}/${route}`);
                            }}
                            className="flex items-center gap-2 text-sm hover:text-blue-600"
                          >
                            {itemIcon}
                            {itemLabel}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm"
              >
                <FaSignOutAlt />
                Log Out
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content Layout */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left: Live Matches with selected count badge */}
        <div className="relative w-1/2 overflow-y-auto p-4 bg-gray-50">
          {selections.length > 0 && (
            <div className="absolute top-2 right-6 bg-pawaGreen text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold drop-shadow-lg z-10 select-none">
              {selections.length}
            </div>
          )}
          <LiveMatches onSelect={handleSelectMatch} selectedMatches={selections} />
        </div>

        {/* Right: Betslip */}
        <div className="w-1/2 overflow-y-auto p-4 bg-white border-l border-gray-200">
          <Betslip
            selections={formattedSelections}
            onRemove={handleSelectMatch}
            onClear={clearSelections}
            onPlaceBet={handlePlaceBet}
            userBalance={user.account_balance}
            userId={user.user_id}
            stake={stake}
            setStake={setStake}
            acceptedOdds={acceptedOdds}
            setAcceptedOdds={setAcceptedOdds}
            totalOdds={totalOdds}
            potentialWinnings={potentialWinnings}
            winBonus={winBonus}
            payout={payout}
            formatCurrency={formatCurrency}
          />
        </div>
      </main>
    </section>
  );
}
