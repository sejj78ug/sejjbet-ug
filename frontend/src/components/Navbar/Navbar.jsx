import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch, FaUser } from "react-icons/fa";
import PremDrawer from "./PremDrawer";
import logo from "../../assets/logo1.png"; // ✅ correct

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userMobile, setUserMobile] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("sejjUser");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUserMobile(parsed.mobile || "");
    }
  }, []);

  return (
    <>
      <header className="bg-pawaGray text-white shadow-md relative z-50">
        {/* ✅ Logo placed 3cm from left, with glow + hover slide */}
        <img
          src={logo}
          alt="SejjPawa Logo"
          className="absolute top-2 left-[114px] w-[40px] h-auto object-contain cursor-pointer z-50 transition-transform duration-500 hover:-translate-x-4 brightness-125 drop-shadow-[0_0_6px_#00ffcc]"
          onClick={() => setDrawerOpen(!drawerOpen)}
        />

        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Left: Title only (logo is now separate) */}
          <div className="flex items-baseline gap-2 ml-[50px]">
            <h1 className="text-2xl font-bold flex items-baseline">
              <span className="text-white">Sejj</span>
              <span className="text-pawaGreen">Pawa</span>
              <span className="text-sm text-lightGray ml-1">Uganda</span>
            </h1>
          </div>

          {/* Center: Slogan */}
          <div className="hidden md:block text-center flex-grow">
            <span className="text-pawaGreen text-xl md:text-2xl font-extrabold tracking-wide">
              Bet Small, Win BIG
            </span>
          </div>

          {/* Right: Search + Login / Join + Account */}
          <div className="flex items-center gap-4 text-sm">
            <FaSearch className="text-lightGray text-lg cursor-pointer" />

            <button
              className="hover:text-pawaGreen"
              onClick={() => navigate("/loginpage")}
            >
              LOGIN
            </button>

            <button
              className="bg-pawaGreen px-3 py-1 rounded text-white hover:bg-green-600"
              onClick={() => navigate("/join")}
            >
              JOIN NOW
            </button>

            <button
              className="flex items-center gap-1 hover:text-pawaGreen"
              onClick={() => navigate("/loginpage")}
            >
              <FaUser className="text-white" />
              <span>ACCOUNT</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar with Premier League Matches */}
      <PremDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}