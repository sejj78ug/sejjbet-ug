import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChartBarIcon,
  BanknotesIcon,
  WrenchScrewdriverIcon,
  PresentationChartLineIcon,
  ClipboardDocumentListIcon,
  ShieldCheckIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

import UserStatsWidget from "./widgets/UserStatsWidget";
import TransactionLogWidget from "./widgets/TransactionLogWidget";
import SystemToggleWidget from "./widgets/SystemToggleWidget";
import SupportInboxWidget from "./widgets/SupportInboxWidget";
import OddsPanelWidget from "./widgets/OddsPanelWidget";
import SystemHealthWidget from "./widgets/SystemHealthWidget";
import WalletOverviewWidget from "./widgets/WalletOverviewWidget";
import MatchCenterWidget from "./widgets/MatchCenterWidget";
import AllBetsWidget from "./widgets/AllBetsWidget.jsx";
import LoginTrackingWidget from "./widgets/LoginTrackingWidget";
import FixturesWidget from "./widgets/FixturesWidget";

const tabs = [
  { id: "overview", label: "Overview", icon: ChartBarIcon },
  { id: "transactions", label: "Transactions", icon: BanknotesIcon },
  { id: "operations", label: "Operations", icon: WrenchScrewdriverIcon },
  { id: "match-center", label: "Match Center", icon: PresentationChartLineIcon },
  { id: "all-bets", label: "All Bets", icon: ClipboardDocumentListIcon },
  { id: "login-tracking", label: "Login Tracking", icon: ShieldCheckIcon },
  { id: "fixtures", label: "All Fixtures", icon: CalendarDaysIcon },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [fixtures, setFixtures] = useState([]);
  const [selectedFixtureId, setSelectedFixtureId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/fixtures")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setFixtures(data);
          setSelectedFixtureId(data[0].id);
        } else {
          console.warn("No fixtures found");
        }
      })
      .catch((err) => {
        console.error("Failed to fetch fixtures:", err);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminUsername");
    navigate("/admin/login");
  };

  return (
    <section className="min-h-screen bg-gray-100 text-gray-800 px-4 sm:px-6 py-8 sm:py-10">
      <header className="mb-6 sm:mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Monitor system activity, manage users, and control platform settings.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-medium px-4 py-2 rounded-md shadow transition"
        >
          Logout
        </button>
      </header>

      {/* Tab Navigation */}
      <nav className="sticky top-0 z-10 bg-gray-100 mb-6 flex gap-3 sm:gap-4 px-1 sm:px-2 py-2 border-b border-gray-200">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-blue-300 ${
              activeTab === id
                ? "bg-white shadow text-blue-600 border-blue-300"
                : "bg-gray-50 text-gray-500 hover:text-blue-500 border-gray-200"
            }`}
          >
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
            <span className="text-xs sm:text-sm font-medium">{label}</span>
          </button>
        ))}
      </nav>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <UserStatsWidget />
        </div>
      )}

      {activeTab === "transactions" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <TransactionLogWidget />
          <WalletOverviewWidget />
        </div>
      )}

      {activeTab === "operations" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SystemToggleWidget />
          <SystemHealthWidget />
          <OddsPanelWidget />
        </div>
      )}

      {activeTab === "match-center" && (
        <div className="space-y-6">
          {fixtures.length > 0 ? (
            <>
              <div className="flex items-center gap-4">
                <label htmlFor="fixture-select" className="text-sm font-medium text-gray-700">
                  Select Fixture:
                </label>
                <select
                  id="fixture-select"
                  className="p-2 border rounded bg-white text-sm"
                  value={selectedFixtureId}
                  onChange={(e) => setSelectedFixtureId(e.target.value)}
                >
                  {fixtures.map((fixture) => (
                    <option key={fixture.id} value={fixture.id}>
                      {fixture.home_team} vs {fixture.away_team} —{" "}
                      {new Date(fixture.match_date).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>

              <MatchCenterWidget fixtureId={selectedFixtureId} />
            </>
          ) : (
            <div className="text-gray-500 text-sm">No fixtures available</div>
          )}
        </div>
      )}

      {activeTab === "all-bets" && (
        <div className="space-y-6">
          <AllBetsWidget />
        </div>
      )}

      {activeTab === "login-tracking" && (
        <div className="space-y-6">
          <LoginTrackingWidget />
        </div>
      )}

      {activeTab === "fixtures" && (
        <div className="space-y-6">
          <FixturesWidget />
        </div>
      )}
    </section>
  );
}