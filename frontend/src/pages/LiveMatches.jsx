import { useEffect, useState } from "react";

export default function LiveMatches({ onSelect }) {
  const [matches, setMatches] = useState([]);
  const [selectedMatches, setSelectedMatches] = useState([]);

  // Replace with actual user info if available
  const user = {
    name: "Atukwase",
    location: "Central Region, Uganda",
    device: "Windows 10",
  };

  // Fetch fixtures (no saved selections on mount)
  useEffect(() => {
    fetch("http://localhost:3000/api/fixtures")
      .then((res) => res.json())
      .then((data) => {
        setMatches(data); // use raw backend structure
      })
      .catch((err) => {
        console.error("Failed to fetch fixtures:", err);
      });
  }, []);

  const isPicked = (matchId, pick) =>
    selectedMatches.some((m) => m.id === matchId && m.pick === pick);

  const handleSelect = (match, pick, odds) => {
    if (!odds) return;

    const existing = selectedMatches.find((m) => m.id === match.id);

    // Clicking the same pick removes it
    if (existing && existing.pick === pick) {
      const cleared = selectedMatches.filter((m) => m.id !== match.id);
      setSelectedMatches(cleared);
      if (onSelect) onSelect(null);
      return;
    }

    // Replace old pick with new one
    const updated = [
      ...selectedMatches.filter((m) => m.id !== match.id),
      {
        id: match.id,
        team: match.home_team,
        fixture: `vs ${match.away_team}`,
        odds,
        pick,
      },
    ];

    setSelectedMatches(updated);

    const fullSelection = {
      user,
      selection: {
        id: match.id,
        team: match.home_team,
        fixture: `vs ${match.away_team}`,
        odds,
        pick,
      },
      allSelections: updated,
    };

    console.log("✅ Selection made:", fullSelection);

    if (onSelect) {
      onSelect(fullSelection.selection);
    }
  };

  return (
    <div className="space-y-3 h-[480px] overflow-y-auto px-2">
      {matches.map((match) => (
        <div
          key={match.id}
          className="border border-gray-300 rounded p-3 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-center mb-2">
            <div className="font-semibold text-sm">
              {match.home_team} <span className="text-gray-500">vs</span> {match.away_team}
            </div>
            <div className="text-xs text-gray-400">
              {new Date(match.match_date).toLocaleString()}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-sm">
            <OddsButton
              label="1"
              odds={match.odds_full_home_win}
              selected={isPicked(match.id, "home")}
              onClick={() => handleSelect(match, "home", match.odds_full_home_win)}
            />
            <OddsButton
              label="X"
              odds={match.odds_full_draw}
              selected={isPicked(match.id, "draw")}
              onClick={() => handleSelect(match, "draw", match.odds_full_draw)}
            />
            <OddsButton
              label="2"
              odds={match.odds_full_away_win}
              selected={isPicked(match.id, "away")}
              onClick={() => handleSelect(match, "away", match.odds_full_away_win)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function OddsButton({ label, odds, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-2 py-1 rounded font-semibold transition text-white
        ${selected ? "bg-pawaGreen hover:bg-green-700" : "bg-gray-600 hover:bg-gray-700"}
      `}
    >
      {label} @ {odds || "--"}
    </button>
  );
}
