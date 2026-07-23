
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Aplicacion from "./aplicacion/Aplicacion";
import { ProveedorIdioma } from "./i18n";
import "./estilos/index.css";

const redirectPath = new URLSearchParams(window.location.search).get("redirect");
if (redirectPath && redirectPath.startsWith("/")) {
  window.history.replaceState(null, "", redirectPath);
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ProveedorIdioma>
      <Aplicacion />
    </ProveedorIdioma>
  </BrowserRouter>
);