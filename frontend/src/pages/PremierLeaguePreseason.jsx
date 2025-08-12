export default function PremierLeaguePreseason() {
  const preseasonTable = [
    { pos: 1, team: "BOU", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 2, team: "ARS", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 3, team: "AVL", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 4, team: "BRE", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 5, team: "BHA", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 6, team: "BUR", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 7, team: "CHE", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 8, team: "CRY", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 9, team: "EVE", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 10, team: "FUL", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 11, team: "LEE", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 12, team: "LIV", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 13, team: "MCI", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 14, team: "MUN", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 15, team: "NEW", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 16, team: "NFO", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 17, team: "SUN", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 18, team: "TOT", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 19, team: "WHU", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
    { pos: 20, team: "WOL", p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 },
  ];

  return (
    <div className="overflow-auto max-h-[calc(100vh-10rem)] p-4 bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 rounded-lg shadow-xl">
      <h2 className="font-extrabold text-pawaGreen mb-4 text-center text-lg sm:text-xl tracking-wide drop-shadow-lg">
        Premier League 2025/26 (Preseason)
      </h2>
      <table className="w-full table-auto border-collapse text-center text-xs sm:text-sm bg-black/80 rounded-lg overflow-hidden shadow-lg">
        <thead>
          <tr className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-400 text-white uppercase tracking-wide text-sm shadow-md">
            <th className="border-2 border-pink-400 px-3 py-2">Pos</th>
            <th className="border-2 border-red-400 px-3 py-2">Team</th>
            <th className="border-2 border-orange-400 px-3 py-2">P</th>
            <th className="border-2 border-yellow-400 px-3 py-2">W</th>
            <th className="border-2 border-green-400 px-3 py-2">D</th>
            <th className="border-2 border-teal-400 px-3 py-2">L</th>
            <th className="border-2 border-cyan-400 px-3 py-2">GF</th>
            <th className="border-2 border-blue-400 px-3 py-2">GA</th>
            <th className="border-2 border-indigo-400 px-3 py-2">GD</th>
            <th className="border-2 border-purple-400 px-3 py-2">Pts</th>
          </tr>
        </thead>
        <tbody>
          {preseasonTable.map(({ pos, team, p, w, d, l, gf, ga, gd, pts }) => (
            <tr
              key={team}
              className="hover:shadow-[0_0_12px_2px_rgba(255,182,193,0.8)] hover:bg-gradient-to-r hover:from-pink-600 hover:via-red-600 hover:to-yellow-500 transition-shadow transition-colors duration-300 cursor-pointer"
            >
              <td className="border-2 border-pink-300 px-3 py-1 text-pink-200 font-semibold">{pos}</td>
              <td className="border-2 border-red-300 px-3 py-1 font-bold text-red-300">{team}</td>
              <td className="border-2 border-orange-300 px-3 py-1 text-orange-300">{p}</td>
              <td className="border-2 border-yellow-300 px-3 py-1 text-yellow-300">{w}</td>
              <td className="border-2 border-green-300 px-3 py-1 text-green-300">{d}</td>
              <td className="border-2 border-teal-300 px-3 py-1 text-teal-300">{l}</td>
              <td className="border-2 border-cyan-300 px-3 py-1 text-cyan-300">{gf}</td>
              <td className="border-2 border-blue-300 px-3 py-1 text-blue-300">{ga}</td>
              <td className="border-2 border-indigo-300 px-3 py-1 text-indigo-300">{gd}</td>
              <td className="border-2 border-purple-300 px-3 py-1 font-bold text-purple-300">{pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
