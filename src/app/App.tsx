import { Routes, Route } from "react-router-dom";
import ParallaxMakeThisWebsiteReal from "./components/ParallaxMakeThisWebsiteReal";
import LogoHero from "./components/LogoHero";
import Automatizacion from "./components/Automatizacion";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={
        <div className="relative w-full bg-[#18181b] overflow-x-hidden">
          <div className="sticky top-0 h-screen w-full z-0">
            <LogoHero />
          </div>
          <div className="relative z-10 w-full bg-transparent">
            <ParallaxMakeThisWebsiteReal />
          </div>
        </div>
      } />
      <Route path="/automatizacion" element={<Automatizacion />} />
    </Routes>
  );
}
