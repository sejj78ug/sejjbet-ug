import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
import PremDrawer from "../components/Navbar/PremDrawer";

export default function LandingPage() {
  const [heroHeight, setHeroHeight] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="bg-pawaGray text-white min-h-screen font-sans flex flex-col">
      <Navbar />
      <Hero onHeightReady={setHeroHeight} />

      <main className="px-4 py-6 space-y-8 flex-grow">
        {/* Panels removed */}
      </main>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 z-10 bg-pawaGray border-t border-gray-700">
        <Footer />
      </div>

      {/* Sidebar, positioned exactly under Hero */}
      <PremDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        heroHeight={heroHeight}
      />
    </div>
  );
}