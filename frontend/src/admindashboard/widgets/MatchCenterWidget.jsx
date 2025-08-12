import React, { useEffect, useState } from "react";

const MatchCenterWidget = ({ fixtureId }) => {
  const [matchData, setMatchData] = useState(null);
  const [events, setEvents] = useState([]);
  const [currentMinute, setCurrentMinute] = useState(0);

  useEffect(() => {
    if (!fixtureId) {
      console.warn("MatchCenterWidget: fixtureId is undefined");
      return;
    }

    // ✅ Simulated match state
    const sampleMatch = {
      homeTeam: "Arsenal",
      awayTeam: "Chelsea",
      score: { home: 2, away: 1 },
      match_time: 67,
      matchDate: "2025-08-12",
    };

    // ✅ Simulated event history
    const sampleEvents = [
      { minute: 12, type: "goal", player: "Saka", team: "home" },
      { minute: 34, type: "yellow card", player: "Sterling", team: "away" },
      { minute: 55, type: "substitution", player: "Martinelli", team: "home" },
    ];

    setMatchData(sampleMatch);
    setEvents(sampleEvents);
    setCurrentMinute(sampleMatch.match_time);
  }, [fixtureId]);

  if (!fixtureId) {
    return <div className="text-red-500">❌ No fixture selected</div>;
  }

  if (!matchData) {
    return <div className="text-white">Loading Match...</div>;
  }

  const { homeTeam, awayTeam, score, match_time, matchDate } = matchData;

  return (
    <div className="p-4 bg-gray-900 text-white rounded-lg shadow-lg max-w-xl mx-auto">
      {/* Match Header */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold">
          {homeTeam} vs {awayTeam}
        </h2>
        <span className="text-sm bg-gray-700 px-2 py-1 rounded">
          ⏱ {currentMinute}'
        </span>
      </div>

      {/* Match Date */}
      {matchDate && (
        <div className="text-sm text-gray-400 mb-4">
          🗓 {matchDate}
        </div>
      )}

      {/* Scoreboard */}
      <div className="text-center text-2xl font-semibold mb-4">
        {score?.home ?? 0} - {score?.away ?? 0}
      </div>

      {/* Event Feed */}
      <div className="space-y-2">
        {Array.isArray(events) && events.length > 0 ? (
          events.map((e, idx) => (
            <div
              key={idx}
              className="bg-gray-800 p-2 rounded flex justify-between items-center"
            >
              <span className="text-sm">{e.minute}'</span>
              <span className="text-sm capitalize">
                {e.type} - {e.player}
              </span>
              <span className="text-sm">
                {e.team === "home" ? homeTeam : awayTeam}
              </span>
            </div>
          ))
        ) : (
          <div className="text-sm text-gray-400">No events yet</div>
        )}
      </div>

      {/* Debug Output */}
      <pre className="text-xs text-gray-400 bg-gray-800 p-2 rounded mt-4 overflow-x-auto">
        {JSON.stringify({ matchData, events }, null, 2)}
      </pre>
    </div>
  );
};

export default MatchCenterWidget;