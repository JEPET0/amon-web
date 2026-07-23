import { useIdioma } from "./contexto";
import type { Idioma } from "./tipos";

const V = "#4300FF";

type Props = {
  variant?: "oscuro" | "claro";
};

export default function SelectorIdioma({ variant = "oscuro" }: Props) {
  const { idioma, setIdioma } = useIdioma();
  const inactivo = variant === "oscuro" ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.35)";
  const activo = V;

  const Boton = ({ code }: { code: Idioma }) => {
    const selected = idioma === code;
    return (
      <button
        type="button"
        onClick={() => setIdioma(code)}
        className="text-sm font-black uppercase tracking-[0.2em] px-2 py-1 transition-colors cursor-pointer"
        style={{ color: selected ? activo : inactivo }}
        aria-pressed={selected}
        aria-label={code === "es" ? "Español" : "English"}
      >
        {code.toUpperCase()}
      </button>
    );
  };

  return (
    <div className="flex items-center border-2 px-1 py-0.5" style={{ borderColor: variant === "oscuro" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)" }}>
      <Boton code="es" />
      <span className="text-sm font-black" style={{ color: inactivo }}>|</span>
      <Boton code="en" />
    </div>
  );
}
