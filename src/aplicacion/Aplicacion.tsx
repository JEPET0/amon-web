import { Routes, Route } from "react-router-dom";
import LogoPortada from "./componentes/LogoPortada";
import PaginaInicio from "./componentes/PaginaInicio";
import PaginaAutomatizacion from "./componentes/PaginaAutomatizacion";
import PoliticaPrivacidad from "./componentes/PoliticaPrivacidad";

export default function Aplicacion() {
  return (
    <Routes>
      <Route path="/" element={
        <div className="relative w-full bg-[#18181b] overflow-x-hidden">
          <div className="sticky top-0 h-screen w-full z-0">
            <LogoPortada />
          </div>
          <div className="relative z-10 w-full bg-transparent">
            <PaginaInicio />
          </div>
        </div>
      } />
      <Route path="/automatizacion" element={<PaginaAutomatizacion />} />
      <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
    </Routes>
  );
}
