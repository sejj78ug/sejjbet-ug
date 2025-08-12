export default function PremierLeagueFinal() {
  const final2024Table = [
    { pos: 1, team: "LIV", p: 38, w: 25, d: 9, l: 4, gf: 80, ga: 35, gd: 45, pts: 84 },
    { pos: 2, team: "ARS", p: 38, w: 20, d: 14, l: 4, gf: 74, ga: 39, gd: 35, pts: 74 },
    { pos: 3, team: "MCI", p: 38, w: 21, d: 7, l: 10, gf: 71, ga: 43, gd: 28, pts: 71 },
    { pos: 4, team: "CHE", p: 38, w: 20, d: 9, l: 9, gf: 69, ga: 48, gd: 21, pts: 69 },
    { pos: 5, team: "NEW", p: 38, w: 20, d: 6, l: 12, gf: 66, ga: 45, gd: 21, pts: 66 },
    { pos: 6, team: "AVL", p: 38, w: 19, d: 9, l: 10, gf: 66, ga: 59, gd: 7, pts: 66 },
    { pos: 7, team: "NFO", p: 38, w: 19, d: 8, l: 11, gf: 65, ga: 53, gd: 12, pts: 65 },
    { pos: 8, team: "BHA", p: 38, w: 16, d: 13, l: 9, gf: 61, ga: 54, gd: 7, pts: 61 },
    { pos: 9, team: "BOU", p: 38, w: 15, d: 11, l: 12, gf: 56, ga: 44, gd: 12, pts: 56 },
    { pos: 10, team: "BRE", p: 38, w: 15, d: 8, l: 15, gf: 53, ga: 52, gd: 1, pts: 53 },
    { pos: 11, team: "FUL", p: 38, w: 14, d: 9, l: 15, gf: 50, ga: 50, gd: 0, pts: 51 },
    { pos: 12, team: "CRY", p: 38, w: 13, d: 9, l: 16, gf: 48, ga: 52, gd: -4, pts: 48 },
    { pos: 13, team: "EVE", p: 38, w: 12, d: 10, l: 16, gf: 46, ga: 54, gd: -8, pts: 46 },
    { pos: 14, team: "WHU", p: 38, w: 11, d: 12, l: 15, gf: 45, ga: 55, gd: -10, pts: 45 },
    { pos: 15, team: "MUN", p: 38, w: 10, d: 11, l: 17, gf: 43, ga: 55, gd: -12, pts: 41 },
    { pos: 16, team: "WOL", p: 38, w: 9, d: 10, l: 19, gf: 40, ga: 61, gd: -21, pts: 37 },
    { pos: 17, team: "TOT", p: 38, w: 8, d: 9, l: 21, gf: 36, ga: 60, gd: -24, pts: 33 },
    { pos: 18, team: "LEI", p: 38, w: 6, d: 7, l: 25, gf: 33, ga: 80, gd: -47, pts: 25 },
    { pos: 19, team: "IPS", p: 38, w: 4, d: 10, l: 24, gf: 36, ga: 82, gd: -46, pts: 22 },
    { pos: 20, team: "SOU", p: 38, w: 2, d: 6, l: 30, gf: 26, ga: 86, gd: -60, pts: 12 },
  ];

  return (
    <div className="overflow-auto max-h-[calc(100vh-10rem)] p-2 shadow-lg rounded-md border border-gray-200 bg-white">
      <h2 className="font-extrabold text-pawaGreen mb-4 text-center text-lg sm:text-xl tracking-wide drop-shadow-sm">
        Premier League 2024/25 (Final Standings)
      </h2>
      <table className="w-full table-auto border-collapse text-center text-xs sm:text-sm">
        <thead className="sticky top-0 bg-gradient-to-r from-pawaGreen/90 to-pawaGreen/70 text-white shadow-md">
          <tr>
            <th className="px-3 py-2 border border-pawaGreen text-yellow-300">Pos</th>
            <th className="px-3 py-2 border border-pawaGreen text-cyan-200">Team</th>
            <th className="px-3 py-2 border border-pawaGreen text-green-300">P</th>
            <th className="px-3 py-2 border border-pawaGreen text-green-400">W</th>
            <th className="px-3 py-2 border border-pawaGreen text-gray-200">D</th>
            <th className="px-3 py-2 border border-pawaGreen text-red-400">L</th>
            <th className="px-3 py-2 border border-pawaGreen text-green-300">GF</th>
            <th className="px-3 py-2 border border-pawaGreen text-red-300">GA</th>
            <th className="px-3 py-2 border border-pawaGreen text-yellow-300">GD</th>
            <th className="px-3 py-2 border border-pawaGreen text-pawaGreen font-bold">Pts</th>
          </tr>
        </thead>
        <tbody>
          {final2024Table.map(({ pos, team, p, w, d, l, gf, ga, gd, pts }) => (
            <tr
              key={team}
              className={`hover:bg-pawaGreen/10 ${
                pos <= 4 ? "bg-green-50 font-semibold" : pos >= 18 ? "bg-red-50 font-semibold" : ""
              }`}
            >
              <td className="border border-gray-300 px-3 py-1">{pos}</td>
              <td className="border border-gray-300 px-3 py-1 font-semibold text-cyan-700">{team}</td>
              <td className="border border-gray-300 px-3 py-1">{p}</td>
              <td className="border border-gray-300 px-3 py-1">{w}</td>
              <td className="border border-gray-300 px-3 py-1">{d}</td>
              <td className="border border-gray-300 px-3 py-1">{l}</td>
              <td className="border border-gray-300 px-3 py-1">{gf}</td>
              <td className="border border-gray-300 px-3 py-1">{ga}</td>
              <td className="border border-gray-300 px-3 py-1">{gd}</td>
              <td className="border border-gray-300 px-3 py-1 font-bold">{pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
