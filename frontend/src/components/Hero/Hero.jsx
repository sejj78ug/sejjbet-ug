import { useRef, useEffect } from 'react';
import logo from "../../assets/logo.png";
import matchVideo from "../../assets/match.mp4";
import betslipVideo from "../../assets/betslip.mp4";
import fixturesImage from "../../assets/fixtures.png";

export default function Hero({ onHeightReady }) {
  const heroRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      onHeightReady(heroRef.current.offsetHeight);
    }
  }, [onHeightReady]);

  return (
    <section ref={heroRef} className="relative h-[250px] md:h-[350px] text-white">
      {/* ✨ Full-width overlay text */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <h2 className="text-center text-3xl md:text-5xl font-bold">
          <span className="text-red-400 drop-shadow-md">Every</span>{' '}
          <span className="text-blue-400 drop-shadow-md">BET</span>{' '}
           <span className="text-blue-400 drop-shadow-md">every</span>{' '}
          <span className="text-green-400 font-[cursive] italic text-5xl md:text-6xl drop-shadow-lg">WIN</span>
        </h2>
      </div>

      <div className="flex h-full w-full">
        {/* Left Tab */}
        <div className="w-1/2 flex h-full">
          <div className="w-1/2 relative overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover"
            >
              <source src={matchVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="w-1/2 relative overflow-hidden">
            <img
              src={logo}
              alt="SejjPawa Logo"
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Separator */}
        <div className="w-[2px] bg-gradient-to-b from-gray-300 to-gray-500" />

        {/* Right Tab */}
        <div className="w-1/2 flex h-full">
          <div className="w-1/2 relative overflow-hidden">
            <img
              src={fixturesImage}
              alt="Fixtures Preview"
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          </div>
          <div className="w-1/2 relative overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover"
            >
              <source src={betslipVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}