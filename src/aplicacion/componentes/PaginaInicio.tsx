import { useScroll, useTransform, motion, AnimatePresence } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useIdioma, SelectorIdioma } from "@/i18n";
import BotonSubir from "./BotonSubir";
import { enviarAuditoria } from "../servicios/enviarAuditoria";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? "";

export default function PaginaInicio() {
  const [showAudit, setShowAudit] = useState(false);

  return (
    <div className="relative overflow-x-hidden">
      <HeroSection onAudit={() => setShowAudit(true)} />
      <ProblemSection onAudit={() => setShowAudit(true)} />
      <AutomationSection onAudit={() => setShowAudit(true)} />
      <ProcessSection onAudit={() => setShowAudit(true)} />
      <FooterSection onAudit={() => setShowAudit(true)} />
      <div className="fixed top-0 left-0 right-0 z-50">
        <Header onAudit={() => setShowAudit(true)} />
      </div>
      <AnimatePresence>{showAudit && <AuditModal onClose={() => setShowAudit(false)} />}</AnimatePresence>
    </div>
  );
}

// ─── AUDIT MODAL ──────────────────────────────────────────────────────────────
function AuditModal({ onClose }: { onClose: () => void }) {
  const { t } = useIdioma();
  const f = t.inicio.formulario;
  const [form, setForm] = useState({
    nombre: "", email: "", prefijo: "+34", telefono: "", empresa: "", sector: "",
    empleados: "", herramientas: "", mensaje: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState(f.errorEnviar);
  const telefonoCompleto = form.telefono.trim() ? `${form.prefijo} ${form.telefono.trim()}` : "";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.nombre || !form.email) return;
    if (!WEB3FORMS_KEY) {
      setErrorMessage(f.errorConfig);
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMessage(f.errorEnviar);
    try {
      await enviarAuditoria({
        payload: {
          access_key: WEB3FORMS_KEY,
          subject: f.subject(form.nombre, form.sector || f.sinSector),
          from_name: "AMŌN Web",
          ...form,
          telefono: telefonoCompleto,
          source: "web-amon-audit",
          timestamp: new Date().toISOString(),
        },
      });

      setStatus("sent");
    } catch {
      setErrorMessage(f.errorReintento);
      setStatus("error");
    }
  };

  const inputClass = "w-full bg-transparent text-lg md:text-xl text-black placeholder-zinc-400 outline-none py-5 font-medium";
  const dividerClass = "border-b-2 border-zinc-200 focus-within:border-[#4300FF] transition-colors";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-3xl mx-4 my-8 md:my-16"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-2 right-0 md:-right-12 w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-black transition-colors text-2xl font-black"
        >
          ✕
        </button>

        {status === "sent" ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 flex items-center justify-center mb-8" style={{ background: V }}>
              <svg width="28" height="20" viewBox="0 0 24 18" fill="none">
                <path d="M2 9l7 7L22 2" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-black uppercase tracking-tight mb-4">{f.recibido}</h3>
            <p className="text-zinc-500 font-medium max-w-xs text-lg">
              {f.recibidoDesc}
            </p>
            <button onClick={onClose} className="mt-10 text-sm font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors">
              {f.cerrar}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-10 md:mb-14">
              <p className="text-sm font-black uppercase tracking-[0.3em] mb-4" style={{ color: V }}>{f.eyebrow}</p>
              <h2 className="text-[clamp(28px,4vw,48px)] font-black text-black uppercase tracking-tight leading-[0.95] mb-4">
                {f.titulo.split("\n").map((line, i) => (
                  <span key={i}>{i > 0 && <br />}{line}</span>
                ))}
              </h2>
              <p className="text-lg md:text-xl text-zinc-500 font-medium leading-relaxed">
                {f.intro}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-0">
              {/* Datos de contacto */}
              <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400 pt-6 pb-3">{f.datosContacto}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div className={dividerClass}>
                  <input type="text" placeholder={f.nombre} required value={form.nombre} onChange={(e) => setForm(prev => ({ ...prev, nombre: e.target.value }))} className={inputClass} />
                </div>
                <div className={dividerClass}>
                  <input type="email" placeholder={f.email} required value={form.email} onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))} className={inputClass} />
                </div>
                <div className={`${dividerClass} flex items-center gap-4`}>
                  <select
                    value={form.prefijo}
                    onChange={(e) => setForm(prev => ({ ...prev, prefijo: e.target.value }))}
                    className="bg-transparent text-lg md:text-xl text-black outline-none py-5 pr-2 font-medium cursor-pointer"
                    aria-label={f.prefijo}
                  >
                    <option value="+34">+34</option>
                    <option value="+1">+1</option>
                    <option value="+30">+30</option>
                    <option value="+31">+31</option>
                    <option value="+32">+32</option>
                    <option value="+33">+33</option>
                    <option value="+36">+36</option>
                    <option value="+40">+40</option>
                    <option value="+41">+41</option>
                    <option value="+43">+43</option>
                    <option value="+39">+39</option>
                    <option value="+44">+44</option>
                    <option value="+45">+45</option>
                    <option value="+46">+46</option>
                    <option value="+47">+47</option>
                    <option value="+48">+48</option>
                    <option value="+49">+49</option>
                    <option value="+351">+351</option>
                    <option value="+352">+352</option>
                    <option value="+353">+353</option>
                    <option value="+354">+354</option>
                    <option value="+355">+355</option>
                    <option value="+356">+356</option>
                    <option value="+357">+357</option>
                    <option value="+358">+358</option>
                    <option value="+359">+359</option>
                    <option value="+370">+370</option>
                    <option value="+371">+371</option>
                    <option value="+372">+372</option>
                    <option value="+373">+373</option>
                    <option value="+374">+374</option>
                    <option value="+375">+375</option>
                    <option value="+376">+376</option>
                    <option value="+377">+377</option>
                    <option value="+378">+378</option>
                    <option value="+380">+380</option>
                    <option value="+381">+381</option>
                    <option value="+382">+382</option>
                    <option value="+385">+385</option>
                    <option value="+386">+386</option>
                    <option value="+389">+389</option>
                  </select>
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder={f.telefono}
                    value={form.telefono}
                    onChange={(e) => setForm(prev => ({ ...prev, telefono: e.target.value }))}
                    className={`${inputClass} min-w-0`}
                  />
                </div>
                <div className={dividerClass}>
                  <input type="text" placeholder={f.empresa} value={form.empresa} onChange={(e) => setForm(prev => ({ ...prev, empresa: e.target.value }))} className={inputClass} />
                </div>
              </div>

              {/* Sobre tu negocio */}
              <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400 pt-10 pb-3">{f.sobreNegocio}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div className={dividerClass}>
                  <select value={form.sector} onChange={(e) => setForm(prev => ({ ...prev, sector: e.target.value }))} className={`${inputClass} appearance-none cursor-pointer ${!form.sector ? "text-zinc-400" : ""}`}>
                    <option value="">{f.sector}</option>
                    {f.sectores.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
                <div className={dividerClass}>
                  <select value={form.empleados} onChange={(e) => setForm(prev => ({ ...prev, empleados: e.target.value }))} className={`${inputClass} appearance-none cursor-pointer ${!form.empleados ? "text-zinc-400" : ""}`}>
                    <option value="">{f.tamano}</option>
                    {f.tamanos.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className={dividerClass}>
                <input type="text" placeholder={f.herramientas} value={form.herramientas} onChange={(e) => setForm(prev => ({ ...prev, herramientas: e.target.value }))} className={inputClass} />
              </div>

              {/* El problema */}
              <p className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400 pt-10 pb-3">{f.ayuda}</p>
              <div className={dividerClass}>
                <textarea
                  placeholder={f.mensaje}
                  rows={5}
                  value={form.mensaje}
                  onChange={(e) => setForm(prev => ({ ...prev, mensaje: e.target.value }))}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <div className="pt-8">
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={{ x: -4, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-5 text-white text-base font-black uppercase tracking-[0.2em] disabled:opacity-60"
                  style={{ background: V, boxShadow: "5px 5px 0 rgba(67,0,255,0.5)", border: `3px solid ${V}` }}
                >
                  {status === "sending" ? (
                    <span className="flex items-center justify-center gap-3">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                      {f.enviando}
                    </span>
                  ) : f.enviar}
                </motion.button>
                {status === "error" && (
                  <p className="text-center text-xs font-medium text-red-400 mt-3">
                    {errorMessage}
                  </p>
                )}

              </div>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

const V = "#4300FF";
const B = "#1D1D1B";

function Multilinea({ texto }: { texto: string }) {
  return (
    <>
      {texto.split("\n").map((line, i) => (
        <span key={i}>{i > 0 && <br />}{line}</span>
      ))}
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection({ onAudit }: { onAudit: () => void }) {
  const { t } = useIdioma();
  const h = t.inicio.hero;
  const stats = [
    { num: "+10h", label: h.stats[0], color: "#000", bg: "#fff", shadow: V },
    { num: "-80%", label: h.stats[1], color: "#fff", bg: V, shadow: "#000" },
    { num: "+30%", label: h.stats[2], color: "#000", bg: "#fff", shadow: V },
  ];

  return (
    <div
      className="bg-white relative w-full border-b-4 border-black"
      style={{ paddingTop: "100px", paddingBottom: "80px" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        <div className="mb-12 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[clamp(40px,9vw,120px)] font-black leading-[0.9] tracking-tight text-black uppercase"
          >
            <Multilinea texto={h.titulo} />
          </motion.h1>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-8 border-t-4 border-black pt-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl text-lg sm:text-xl md:text-2xl text-zinc-500 font-medium leading-snug"
          >
            {h.subtituloAntes}
            <span className="text-black font-black">{h.subtituloNegrita}</span>
            {h.subtituloDespues}
          </motion.p>
          <div className="md:ml-auto flex-shrink-0">
            <motion.button
              onClick={onAudit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ x: 4, y: -4 }}
              className="inline-block text-white text-base font-black uppercase tracking-widest px-8 py-4 cursor-pointer"
              style={{ background: V, boxShadow: "5px 5px 0px rgba(67,0,255,0.4)", border: `3px solid ${V}` }}
            >
              {h.cta}
            </motion.button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 lg:gap-8 mt-16 w-full pb-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.15 }}
              whileHover={{ y: -6, x: -6, boxShadow: `12px 12px 0px ${s.shadow}` }}
              className="flex-1 min-w-0 border-[4px] border-black p-6 md:p-8 flex flex-col justify-between transition-all"
              style={{ background: s.bg, boxShadow: `6px 6px 0px ${s.shadow}` }}
            >
              <p className="text-4xl sm:text-5xl md:text-7xl font-black leading-none mb-6" style={{ color: s.color }}>{s.num}</p>
              <p className="text-sm font-black uppercase tracking-[0.2em] opacity-90 leading-relaxed" style={{ color: s.color }}>{s.label}</p>
            </motion.div>
          ))}
        </div>

      </div>

    </div>
  );
}

// ─── PROBLEMA ─────────────────────────────────────────────────────────────────
function ProblemSection({ onAudit }: { onAudit: () => void }) {
  const { t } = useIdioma();
  const p = t.inicio.problema;

  return (
    <div className="relative w-full border-b-4 border-black" style={{ background: B }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b-4 border-white/10 pb-8 mb-12"
        >
          <h2 className="text-[clamp(32px,5vw,80px)] font-black text-white uppercase tracking-tight leading-[0.95]">
            <Multilinea texto={p.titulo} />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <ul className="space-y-0">
            {p.sintomas.map((symptom, i) => (
              <motion.li
                key={symptom}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-start gap-4 border-b border-white/10 py-5"
              >
                <span className="mt-1 w-5 h-5 flex-shrink-0 flex items-center justify-center border-2 border-white/20 text-white/30 text-xs font-black">
                  ✕
                </span>
                <p className="text-lg md:text-xl text-white/70 font-medium">{symptom}</p>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-between h-full"
          >
            <div
              className="border-2 p-8 md:p-10"
              style={{ borderColor: V }}
            >
              <p className="text-2xl md:text-3xl text-white font-medium leading-relaxed mb-8">
                {p.caja}
              </p>
              <motion.button
                onClick={onAudit}
                whileHover={{ x: 4, y: -4 }}
                className="inline-block text-white text-base font-black uppercase tracking-widest px-8 py-4 cursor-pointer"
                style={{ background: V, boxShadow: "4px 4px 0 rgba(67,0,255,0.5)", border: `2px solid ${V}` }}
              >
                {p.cta}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── QUÉ AUTOMATIZO ───────────────────────────────────────────────────────────
function AutomationSection({ onAudit }: { onAudit: () => void }) {
  const { t } = useIdioma();
  const a = t.inicio.automatizacion;
  const [pausedRow, setPausedRow] = useState<"row1" | "row2" | null>(null);
  const row1 = a.cards1;
  const row2 = a.cards2;

  type CardItem = { title: string; tag: string; desc: string; featured: boolean };
  const toggleRow = (row: "row1" | "row2") => {
    setPausedRow((current) => (current === row ? null : row));
  };

  const renderCard = (c: CardItem, i: number, row: "row1" | "row2") => (
    <div
      key={`${row}-${i}`}
      onClick={() => toggleRow(row)}
      className={`w-[280px] md:w-[360px] shrink-0 border-4 border-black px-6 py-8 md:px-8 md:py-10 flex flex-col gap-3 relative ${
        c.featured ? "bg-black" : "bg-white"
      } cursor-pointer select-none`}
      style={{ boxShadow: `6px 6px 0px ${V}` }}
    >
      {c.featured && (
        <div className="absolute -top-3 right-3 px-3 py-1.5 border-3 border-black bg-white" style={{ transform: "rotate(2deg)" }}>
          <span className="text-[10px] md:text-xs font-black uppercase tracking-widest text-black leading-none">{a.masVendido}</span>
        </div>
      )}
      <h3 className={`text-lg md:text-2xl font-black uppercase tracking-tight leading-none ${c.featured ? "text-white" : "text-black"}`}>{c.title}</h3>
      <p className="text-base md:text-lg font-black uppercase tracking-widest" style={{ color: V }}>{c.tag}</p>
      <p className={`text-base md:text-lg font-medium leading-relaxed ${c.featured ? "text-white/60" : "text-zinc-500"}`}>{c.desc}</p>
    </div>
  );

  return (
    <div id="automatizo" className="bg-white relative w-full border-b-4 border-black overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
        .animate-marquee-reverse {
          animation: marquee-reverse 60s linear infinite;
        }
        @media (min-width: 768px) {
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .animate-marquee-reverse {
            animation: marquee-reverse 40s linear infinite;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b-4 border-black py-16 md:py-24"
        >
          <h2 className="text-[clamp(36px,5vw,80px)] font-black text-black uppercase tracking-tight leading-[0.95]">
            <Multilinea texto={a.titulo} />
          </h2>
        </motion.div>
      </div>

      <div className="py-12 md:py-20 bg-zinc-50 flex flex-col gap-8 md:gap-12">
        <div
          className="flex w-max animate-marquee"
          style={{ animationPlayState: pausedRow === "row1" ? "paused" : "running" }}
        >
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8">
            {row1.map((c, i) => renderCard(c, i, "row1"))}
          </div>
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8">
            {row1.map((c, i) => renderCard(c, i, "row1"))}
          </div>
        </div>

        <div
          className="flex w-max animate-marquee-reverse"
          style={{ animationPlayState: pausedRow === "row2" ? "paused" : "running" }}
        >
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8">
            {row2.map((c, i) => renderCard(c, i, "row2"))}
          </div>
          <div className="flex gap-6 md:gap-8 pr-6 md:pr-8">
            {row2.map((c, i) => renderCard(c, i, "row2"))}
          </div>
        </div>
      </div>

      <div className="bg-zinc-50 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-zinc-400 mb-6">
            {a.trust}
          </p>
          <p className="text-lg md:text-xl font-medium text-zinc-500 mb-8">
            {a.muestra}
          </p>
          <motion.button
            onClick={onAudit}
            whileHover={{ x: 4, y: -4 }}
            className="inline-block text-white text-base md:text-lg font-black uppercase tracking-widest px-10 md:px-14 py-5 md:py-6 cursor-pointer"
            style={{ background: V, boxShadow: "5px 5px 0px rgba(67,0,255,0.4)", border: `3px solid ${V}` }}
          >
            {a.cta}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

// ─── PROCESO ──────────────────────────────────────────────────────────────────
function ProcessSection({ onAudit }: { onAudit: () => void }) {
  const { t } = useIdioma();
  const p = t.inicio.proceso;

  return (
    <div id="proceso" className="bg-white relative w-full border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b-4 border-black pb-8 mb-0"
        >
          <h2 className="text-[clamp(36px,5vw,72px)] font-black text-black uppercase tracking-tight leading-[0.95]">
            <Multilinea texto={p.titulo} />
          </h2>
        </motion.div>
        {p.steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex flex-col md:grid md:grid-cols-[80px_1fr] items-start gap-3 md:gap-8 border-b-4 border-black py-8 md:py-10"
          >
            <div>
              <p className="text-5xl md:text-7xl font-black leading-none" style={{ color: V }}>{step.num}</p>
            </div>
            <div>
              <h3 className="text-lg md:text-2xl font-black text-black uppercase tracking-tight mb-3">{step.title}</h3>
              <p className="text-lg md:text-xl text-zinc-500 max-w-2xl font-medium leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}

        <div className="py-10 md:py-12 flex justify-center">
          <motion.button
            onClick={onAudit}
            whileHover={{ x: 4, y: -4 }}
            className="inline-block text-white text-base font-black uppercase tracking-widest px-10 py-5 cursor-pointer"
            style={{ background: V, boxShadow: "5px 5px 0px rgba(67,0,255,0.4)", border: `3px solid ${V}` }}
          >
            {p.cta}
          </motion.button>
        </div>
      </div>
    </div>
  );
}



// ─── FOOTER ──────────────────────────────────────────────────────────────────
function FooterSection({ onAudit }: { onAudit: () => void }) {
  const { t } = useIdioma();
  const ft = t.inicio.footer;

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-16 py-16 text-center">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-white/30 mb-4">{ft.eyebrow}</p>
        <h3 className="text-[clamp(24px,4vw,48px)] font-black text-white uppercase tracking-tight leading-[0.95] mb-3">
          <Multilinea texto={ft.titulo} />
        </h3>
        <p className="text-sm text-white/40 font-medium mb-8">{ft.subtitulo}</p>
        <motion.button
          onClick={onAudit}
          whileHover={{ x: -4, y: -4 }}
          className="inline-block text-white text-base font-black uppercase tracking-widest px-10 py-5 cursor-pointer"
          style={{ background: V, boxShadow: "5px 5px 0 rgba(67,0,255,0.5)", border: `3px solid ${V}` }}
        >
          {ft.cta}
        </motion.button>
        <div className="mt-10 flex justify-center">
          <Link
            to="/politica-de-privacidad"
            className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors"
          >
            {t.comun.politicaPrivacidad}
          </Link>
        </div>
      </div>
    </footer>
  );
}

// ─── HEADER ───────────────────────────────────────────────────────────────────
function Header({ onAudit }: { onAudit: () => void }) {
  const { t } = useIdioma();
  const { scrollY } = useScroll();
  const borderColor = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0.05)", "rgba(255,255,255,0.12)"]);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const navLinks: [string, string][] = [
    [t.inicio.nav.soluciones, "#automatizo"],
    [t.inicio.nav.proceso, "#proceso"],
  ];

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const goingDown = y > last;

        if (y < 40) setHidden(false);
        else if (goingDown && y - last > 6) setHidden(true);
        else if (!goingDown && last - y > 6) setHidden(false);

        setShowBackToTop(y > 220);
        last = y;
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        style={{ borderColor, backgroundColor: B }}
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-40 md:h-44 items-center justify-center xl:justify-end px-6 xl:px-16"
      >
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 xl:flex items-center">
          {navLinks.map(([link, href]) => (
            <motion.a
              key={href}
              href={href}
              whileHover={{ background: V, color: "#fff" }}
              className="text-lg font-black uppercase tracking-[0.15em] text-white px-6 2xl:px-7 py-4 border-r border-white/10 transition-colors"
            >
              {link}
            </motion.a>
          ))}
          <motion.button
            onClick={onAudit}
            whileHover={{ background: V, color: "#fff" }}
            className="text-lg font-black uppercase tracking-[0.15em] text-white px-6 2xl:px-7 py-4 transition-colors cursor-pointer"
          >
            {t.comun.contacto}
          </motion.button>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden xl:block">
            <SelectorIdioma />
          </div>
          <motion.button
            onClick={onAudit}
            whileHover={{ x: -3, y: -3 }}
            className="hidden xl:inline-block text-base font-black uppercase tracking-widest px-8 2xl:px-10 py-5 text-white border-2 cursor-pointer"
            style={{ background: V, borderColor: V, boxShadow: "4px 4px 0 rgba(67,0,255,0.45)" }}
          >
            {t.comun.hablemos}
          </motion.button>
          <motion.button
            className="xl:hidden flex flex-col gap-1.5 p-2 text-white"
            onClick={() => setOpen((o) => !o)}
            aria-label={t.comun.menu}
          >
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }} className="block w-6 h-0.5 bg-current origin-center" />
            <motion.span animate={{ opacity: open ? 0 : 1 }} className="block w-6 h-0.5 bg-current" />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }} className="block w-6 h-0.5 bg-current origin-center" />
          </motion.button>
        </div>
      </motion.header>
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col pt-16 bg-[#18181b]">
          <div className="flex items-center justify-between px-6 pb-4">
            <SelectorIdioma />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-12 w-12 items-center justify-center border-2 border-white/20 text-white"
              aria-label={t.comun.cerrarMenu}
            >
              <span className="text-3xl font-light leading-none">×</span>
            </button>
          </div>
          {navLinks.map(([link, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="text-2xl font-black uppercase tracking-tight text-white px-8 py-6 border-b-2 border-white/10">
              {link}
            </a>
          ))}
          <button onClick={() => { setOpen(false); onAudit(); }} className="text-2xl font-black uppercase tracking-tight text-white px-8 py-6 border-b-2 border-white/10 text-left cursor-pointer">
            {t.comun.contacto}
          </button>
          <button onClick={() => { setOpen(false); onAudit(); }} className="mx-8 mt-8 text-center text-lg font-black uppercase tracking-widest px-6 py-5 text-white cursor-pointer" style={{ background: V }}>
            {t.comun.hablemos}
          </button>
        </div>
      )}
      <BotonSubir visible={showBackToTop && !open} />
    </>
  );
}
