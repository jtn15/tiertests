import React, { useState, useMemo } from "react";

// Single-file React component using Tailwind CSS.
// Drop this into a React + Tailwind project (Vite/CRA) as e.g. src/components/TierTestSite.jsx
// Default export is the component.

const GAMEMODES = [
  "bedwars",
  "bridge",
  "fireball fight",
  "bed fight",
  "sumo",
  "no debuff",
  "build uhc",
  "boxing",
  "emerald rush",
];

const TIERS = [
  "S",
  "A+",
  "A-",
  "B+",
  "B-",
  "C+",
  "C-",
  "D+",
  "D-",
  "F",
];

// Example mock data. Replace with real data source / API later.
const SAMPLE_PLAYERS = [
  { name: "PlayerOne", discord: "PlayerOne#1234", minecraft: "PlayerOne_MC", ranks: { "bedwars": "A+", bridge: "B-", "fireball fight": "S" } },
  { name: "GigaGamer", discord: "Giga#9876", minecraft: "Giga_MC", ranks: { "bedwars": "S", bridge: "A-", "sumo": "B+" } },
  { name: "BuilderBob", discord: "Bob#2020", minecraft: "BuilderBob_MC", ranks: { "build uhc": "A+", "boxing": "C-" } },
  { name: "NoobMaster", discord: "Noob#0001", minecraft: "NoobMaster_MC", ranks: { "bed fight": "D-", "emerald rush": "F" } },
];

function TierPill({ tier }) {
  const color = {
    S: "bg-gradient-to-r from-yellow-400 to-yellow-300 text-black",
    "A+": "bg-indigo-600",
    "A-": "bg-indigo-500",
    "B+": "bg-violet-600",
    "B-": "bg-violet-500",
    "C+": "bg-sky-600",
    "C-": "bg-sky-500",
    "D+": "bg-amber-600",
    "D-": "bg-amber-500",
    F: "bg-rose-600",
  }[tier] || "bg-gray-600";

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${color}`}>{tier}</span>
  );
}

export default function TierTestSite() {
  const [mode, setMode] = useState(GAMEMODES[0]);
  const [query, setQuery] = useState("");
  const [players, setPlayers] = useState(SAMPLE_PLAYERS);

  // Derived leaderboard for current mode
  const leaderboard = useMemo(() => {
    // We want to sort players by tier order (TIERS index)
    const tierIndex = (t) => {
      const idx = TIERS.indexOf(t);
      return idx === -1 ? TIERS.length : idx;
    };

    return players
      .map((p) => ({ ...p, tier: p.ranks?.[mode] ?? "F" }))
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.minecraft?.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => tierIndex(a.tier) - tierIndex(b.tier));
  }, [players, mode, query]);

  // Register flow (mock): open discord link or show instructions
  const discordLink = "https://discord.gg/txqCjMycD5";
  const youtubeLink = "https://youtube.com/watch?v=GT43ImNpn5I&feature=youtu.be";

  // Mock function to add a new player (in real site you'd have an API/register flow)
  function mockRegister() {
    const name = prompt("Enter your display name (for demo):");
    const mc = prompt("Enter your Minecraft username:");
    if (!name || !mc) return;
    const entry = { name, discord: "(connect to discord)", minecraft: mc, ranks: {} };
    // default to F for all modes
    GAMEMODES.forEach((g) => (entry.ranks[g] = "F"));
    setPlayers((s) => [entry, ...s]);
    alert("Mock registered! Now click the Discord button to link account as described in the guide.");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-slate-900 to-gray-800 text-gray-100">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">TierTests</h1>
          <p className="text-sm text-gray-300">Community-driven tier testing — academic-style tiers for fun, fairness & clarity.</p>
        </div>
        <div className="flex items-center gap-3">
          <a href={youtubeLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500 font-semibold">Watch: How Tier Testing Works</a>
          <a href={discordLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 font-semibold">Join Discord</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Controls & Info */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-slate-900 p-4 rounded-2xl shadow-md">
            <h2 className="text-lg font-bold">Select Gamemode</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {GAMEMODES.map((g) => (
                <button
                  key={g}
                  onClick={() => setMode(g)}
                  className={`text-sm px-3 py-2 rounded-xl text-left font-medium ${mode === g ? "bg-gradient-to-r from-purple-600 to-indigo-600 shadow" : "bg-slate-800/60 hover:bg-slate-800/80"}`}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl shadow-md">
            <h2 className="text-lg font-bold">Tiers (best → worst)</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {TIERS.map((t) => (
                <TierPill key={t} tier={t} />
              ))}
            </div>
            <p className="mt-3 text-sm text-gray-300">These tiers are modeled after academic grades — S is top, F is failing.</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl shadow-md">
            <h2 className="text-lg font-bold">Quick Registration</h2>
            <p className="text-sm text-gray-300">To tier test: 1) Register below (demo) or click Join Discord. 2) Link your Minecraft account in the Discord using the registration bot/system. 3) Play and get ranked.</p>
            <div className="mt-3 flex gap-2">
              <button onClick={mockRegister} className="px-4 py-2 rounded-md bg-green-600 hover:bg-green-500 font-semibold">Register (demo)</button>
              <a href={discordLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500 font-semibold">Open Discord</a>
            </div>
          </div>

          <div className="bg-slate-900 p-4 rounded-2xl shadow-md text-sm text-gray-300">
            <h3 className="font-semibold">How to link your Minecraft account</h3>
            <ol className="list-decimal list-inside mt-2 space-y-1">
              <li>Join the Discord using the button.</li>
              <li>Find the registration bot or #register channel (instructions in the server).</li>
              <li>Follow the bot prompts to verify your Minecraft account (it will ask for your in-game name or link an auth token).</li>
              <li>After linking, play in the gamemodes and your matches will be collected for tiering.</li>
            </ol>
          </div>
        </aside>

        {/* Right: Leaderboard */}
        <section className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 p-4 rounded-2xl shadow-md">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{mode.toUpperCase()} — Leaderboard</h2>
              <div className="flex items-center gap-2">
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search player or mc name" className="px-3 py-2 rounded-md bg-slate-800/60 placeholder-gray-400" />
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left table-auto">
                <thead>
                  <tr className="text-xs text-gray-400 uppercase">
                    <th className="py-2">#</th>
                    <th className="py-2">Player</th>
                    <th className="py-2">Minecraft</th>
                    <th className="py-2">Tier</th>
                    <th className="py-2">Discord</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((p, i) => (
                    <tr key={p.name} className={`border-t border-slate-800/60 ${i % 2 === 0 ? "bg-slate-900/20" : ""}`}>
                      <td className="py-3 pr-4 align-top">{i + 1}</td>
                      <td className="py-3 align-top font-semibold">{p.name}</td>
                      <td className="py-3 align-top text-sm text-gray-300">{p.minecraft}</td>
                      <td className="py-3 align-top"><TierPill tier={p.tier} /></td>
                      <td className="py-3 align-top text-sm">{p.discord}</td>
                      <td className="py-3 align-top">
                        <div className="flex gap-2">
                          <button onClick={() => alert(`Viewing ${p.name} profile (demo)`)} className="px-3 py-1 rounded-md bg-slate-700 hover:bg-slate-700/80">View</button>
                          <button onClick={() => alert('Report flow (demo)')} className="px-3 py-1 rounded-md bg-rose-600 hover:bg-rose-500">Report</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {leaderboard.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-gray-400">No players found for this search/mode.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

          <div className="bg-slate-900 p-4 rounded-2xl shadow-md">
            <h3 className="font-bold">About this tier testing system</h3>
            <p className="mt-2 text-sm text-gray-300">This site models a tier test system similar to community tier-testers. Tiers follow an academic-like scale: S (top), A+, A-, B+, B-, C+, C-, D+, D-, F. Players register (link their Minecraft account) in the Discord server and follow the bot's verification. Matches are then used to assign tiers per gamemode.</p>
            <p className="mt-2 text-sm text-gray-300">Watch the short guide and then join the Discord to register and link your account.</p>
            <div className="mt-3 flex gap-2">
              <a href={youtubeLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500">Watch Guide</a>
              <a href={discordLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-500">Join Discord</a>
            </div>
          </div>

        </section>
      </main>

      <footer className="max-w-6xl mx-auto p-6 text-center text-gray-400">
        <small>Made with ♥ — TierTests demo. Replace mock registration with your real backend & Discord linking flow.</small>
      </footer>
    </div>
  );
}
