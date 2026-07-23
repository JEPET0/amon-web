import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { detectarIdioma, guardarIdioma } from "./detectar";
import { en } from "./en";
import { es } from "./es";
import type { Diccionario, Idioma } from "./tipos";

const diccionarios: Record<Idioma, Diccionario> = { es, en };

type IdiomaContextValue = {
  idioma: Idioma;
  t: Diccionario;
  setIdioma: (idioma: Idioma) => void;
};

const IdiomaContext = createContext<IdiomaContextValue | null>(null);

function aplicarMeta(t: Diccionario, idioma: Idioma) {
  document.documentElement.lang = idioma;
  document.title = t.meta.title;

  const setMeta = (selector: string, attr: "content" | "content", value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', "content", t.meta.description);
  setMeta('meta[property="og:title"]', "content", t.meta.title);
  setMeta('meta[property="og:description"]', "content", t.meta.description);
  setMeta('meta[property="og:locale"]', "content", t.meta.ogLocale);
  setMeta('meta[name="twitter:title"]', "content", t.meta.title);
  setMeta('meta[name="twitter:description"]', "content", t.meta.description);
}

export function ProveedorIdioma({ children }: { children: ReactNode }) {
  const [idioma, setIdiomaState] = useState<Idioma>(() => detectarIdioma());

  const setIdioma = (nuevo: Idioma) => {
    setIdiomaState(nuevo);
    guardarIdioma(nuevo);
  };

  const t = diccionarios[idioma];

  useEffect(() => {
    aplicarMeta(t, idioma);
  }, [t, idioma]);

  const value = useMemo(() => ({ idioma, t, setIdioma }), [idioma, t]);

  return <IdiomaContext.Provider value={value}>{children}</IdiomaContext.Provider>;
}

export function useIdioma() {
  const ctx = useContext(IdiomaContext);
  if (!ctx) throw new Error("useIdioma debe usarse dentro de ProveedorIdioma");
  return ctx;
}
