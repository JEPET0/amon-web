import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useIdioma, SelectorIdioma } from "@/i18n";

const V = "#4300FF";
const B = "#1D1D1B";
const EMAIL = "victorjaenruiz@gmail.com";
const AEPD = "www.aepd.es";

function Multilinea({ texto }: { texto: string }) {
  return (
    <>
      {texto.split("\n").map((line, i) => (
        <span key={i}>{i > 0 && <br />}{line}</span>
      ))}
    </>
  );
}

/** Inserta mailto / AEPD cuando el texto los menciona. */
function TextoConEnlaces({ texto }: { texto: string }) {
  const parts: ReactNode[] = [];
  const tokens = [EMAIL, AEPD];
  let remaining = texto;
  let key = 0;

  while (remaining.length > 0) {
    let nearest = -1;
    let nearestToken = "";
    for (const token of tokens) {
      const idx = remaining.indexOf(token);
      if (idx !== -1 && (nearest === -1 || idx < nearest)) {
        nearest = idx;
        nearestToken = token;
      }
    }

    if (nearest === -1) {
      parts.push(remaining);
      break;
    }

    if (nearest > 0) {
      parts.push(remaining.slice(0, nearest));
    }

    if (nearestToken === EMAIL) {
      parts.push(
        <a
          key={key++}
          href={`mailto:${EMAIL}`}
          className="font-black underline underline-offset-2 hover:opacity-70 transition-opacity"
          style={{ color: V }}
        >
          {EMAIL}
        </a>,
      );
    } else {
      parts.push(
        <a
          key={key++}
          href="https://www.aepd.es"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:opacity-70 transition-opacity"
          style={{ color: V }}
        >
          {AEPD}
        </a>,
      );
    }

    remaining = remaining.slice(nearest + nearestToken.length);
  }

  return <>{parts}</>;
}

export default function PoliticaPrivacidad() {
  const { t } = useIdioma();
  const p = t.privacidad;

  return (
    <div className="relative w-full" style={{ background: B }}>
      {/* Header mínimo */}
      <header className="sticky top-0 z-50 flex h-20 items-center gap-4 px-6 md:px-16 border-b-4 border-white/10" style={{ background: B }}>
        <Link to="/" className="font-black text-xl uppercase tracking-widest text-white">
          AMŌN
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <SelectorIdioma />
          <Link
            to="/"
            className="text-sm font-black uppercase tracking-widest text-white/50 hover:text-white transition-colors"
          >
            {t.comun.volver}
          </Link>
        </div>
      </header>

      {/* Título */}
      <section className="border-b-4 border-white/10" style={{ paddingTop: "80px", paddingBottom: "64px" }}>
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <p className="text-xs font-black uppercase tracking-[0.3em] mb-6" style={{ color: V }}>
            {p.legal}
          </p>
          <h1 className="text-[clamp(40px,7vw,96px)] font-black text-white uppercase tracking-tight leading-[0.95]">
            <Multilinea texto={p.titulo} />
          </h1>
          <p className="mt-8 text-lg text-white/50 font-medium">
            {p.actualizacion}
          </p>
        </div>
      </section>

      {/* Contenido */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-16">
          {p.bloques.map((bloque) => (
            <Block key={bloque.num} num={bloque.num} title={bloque.title}>
              {bloque.paragraphs.map((parrafo, i) => (
                <p key={`p-${i}`} className={i > 0 ? "mt-4" : undefined}>
                  {parrafo}
                  {bloque.num === "06" && i === 0 && (
                    <>
                      {" "}
                      <a
                        href="https://web3forms.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-2 hover:opacity-70 transition-opacity"
                        style={{ color: V }}
                      >
                        web3forms.com/privacy
                      </a>
                      .
                    </>
                  )}
                </p>
              ))}

              {bloque.list && (
                <ul className={`mt-4 ${bloque.num === "03" ? "space-y-3" : "space-y-2"}`}>
                  {bloque.list.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-white/70 font-medium text-lg">
                      {bloque.num === "03" ? (
                        <span className="font-black flex-shrink-0" style={{ color: V }}>→</span>
                      ) : (
                        <span className="mt-1.5 w-2 h-2 flex-shrink-0 rounded-full" style={{ background: V }} />
                      )}
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {bloque.table && <Table rows={bloque.table} />}

              {bloque.rights && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {bloque.rights.map(([right, desc]) => (
                    <div key={right} className="border-2 border-white/10 p-5">
                      <p className="font-black uppercase tracking-wide text-white mb-1">{right}</p>
                      <p className="text-white/50 font-medium text-base">{desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {bloque.afterList?.map((texto, i) => (
                <p key={`a-${i}`} className={bloque.rights ? (i === 0 ? "mt-8" : "mt-4") : "mt-6"}>
                  {bloque.num === "08" ? <TextoConEnlaces texto={texto} /> : texto}
                </p>
              ))}
            </Block>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-6 md:px-16">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="font-black text-xl uppercase tracking-widest text-white">
            AMŌN
          </Link>
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
            © 2026 AMŌN
          </p>
          <Link
            to="/"
            className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors"
          >
            {t.comun.volverInicio}
          </Link>
        </div>
      </footer>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Block({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <div className="border-t-4 border-white/10 pt-10">
      <div className="flex items-start gap-6 mb-6">
        <p className="text-4xl font-black leading-none flex-shrink-0" style={{ color: V }}>{num}</p>
        <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-tight pt-1">
          {title}
        </h2>
      </div>
      <div className="pl-0 md:pl-16 text-white/60 font-medium text-lg leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  );
}

function Table({ rows }: { rows: [string, string][] }) {
  return (
    <div className="mt-6 border-2 border-white/10 overflow-hidden">
      {rows.map(([label, value], i) => (
        <div
          key={label}
          className={`flex flex-col sm:flex-row ${i < rows.length - 1 ? "border-b-2 border-white/10" : ""}`}
        >
          <div className="sm:w-44 flex-shrink-0 px-5 py-4 font-black uppercase tracking-wide text-sm text-white border-b-2 sm:border-b-0 sm:border-r-2 border-white/10">
            {label}
          </div>
          <div className="px-5 py-4 text-white/60 font-medium text-base">
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}
