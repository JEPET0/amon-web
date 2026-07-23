import type { Idioma } from "./tipos";

const STORAGE_KEY = "amon-idioma";

export function detectarIdioma(): Idioma {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado === "es" || guardado === "en") return guardado;
  } catch {
    // ignore
  }

  const nav = (navigator.language || "es").toLowerCase();
  return nav.startsWith("en") ? "en" : "es";
}

export function guardarIdioma(idioma: Idioma) {
  try {
    localStorage.setItem(STORAGE_KEY, idioma);
  } catch {
    // ignore
  }
}
