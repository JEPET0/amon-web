import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BotonSubir from "./BotonSubir";

const V = "#4300FF";
const B = "#1D1D1B";

// ─── Header ───────────────────────────────────────────────────────────────────
function Header() {
  const { scrollY } = useScroll();
  const bgColor = useTransform(scrollY, [0, 80], [B, B]);
  const borderColor = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.1)"]);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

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
        style={{ backgroundColor: bgColor, borderColor }}
        initial={false}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 relative flex h-20 md:h-24 items-center justify-center xl:justify-end px-5 xl:px-16"
      >
        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 xl:flex items-center">
          {([["Inicio", "/"], ["Contacto", "#contacto"]] as [string, string][]).map(([label, href]) => (
            <motion.a
              key={label}
              href={href}
              whileHover={{ background: V, color: "#fff" }}
              className="text-sm font-black uppercase tracking-[0.2em] text-white px-5 py-3 border-r border-white/10 transition-colors"
            >
              {label}
            </motion.a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <motion.a
            href="#contacto"
            whileHover={{ x: -3, y: -3 }}
            className="hidden xl:inline-block text-sm font-black uppercase tracking-widest px-6 py-3 border-2"
            style={{ background: V, color: "#fff", borderColor: V, boxShadow: "4px 4px 0 rgba(67,0,255,0.4)" }}
          >
            QUIERO AUTOMATIZAR
          </motion.a>
          <button className="xl:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.header>
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col pt-16" style={{ background: B }}>
          <div className="flex justify-end px-5 pb-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-12 w-12 items-center justify-center border-2 border-white/20 text-white"
              aria-label="Cerrar menú"
            >
              <span className="text-3xl font-light leading-none">×</span>
            </button>
          </div>
          {([["Inicio", "/"], ["Contacto", "#contacto"]] as [string, string][]).map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="text-2xl font-black uppercase tracking-tight text-white px-8 py-6 border-b-2 border-white/10">
              {label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className="mx-8 mt-8 text-center text-lg font-black uppercase tracking-widest px-6 py-5" style={{ background: V, color: "#fff" }}>
            QUIERO AUTOMATIZAR
          </a>
        </div>
      )}
      <BotonSubir visible={showBackToTop && !open} />
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="bg-black border-b-4 border-black relative" style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-block border-2 px-4 py-1 mb-8" style={{ background: V, borderColor: V }}
        >
          <span className="text-xs font-black uppercase tracking-[0.3em] text-white">Automatización de Procesos</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[clamp(56px,9vw,130px)] font-black leading-[1] tracking-tight text-white uppercase mb-8"
        >
          AUTOMATIZA<br />
          <span className="relative inline-block" style={{ color: V }}>TU NEGOCIO.</span>
        </motion.h1>
        <div className="flex flex-col md:flex-row items-start gap-8 border-t-4 pt-8 mt-8" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-xl text-2xl text-white/70 font-medium flex-1"
          >
            Reservas, WhatsApp, reseñas en Google, atención al cliente — todo funcionando solo. Sin intervención manual.
          </motion.p>
          <div className="flex-shrink-0">
            <motion.a
              href="#que-automatizamos"
              whileHover={{ x: 4, y: -4 }}
              className="inline-block text-white text-lg font-black uppercase tracking-widest px-10 py-5"
              style={{ background: V, boxShadow: "6px 6px 0px rgba(67,0,255,0.4)", border: `3px solid ${V}` }}
            >
              PIDE UNA AUDITORÍA →
            </motion.a>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 mt-10 md:mt-16 border-t-4" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
          {[["15h", "Ahorro semanal medio"], ["0", "Citas perdidas por olvido"], ["24/7", "Tu negocio responde solo"]].map(([num, label], i) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.12 }}
              className="border-b-4 sm:border-b-0 sm:border-r-4 last:border-b-0 last:border-r-0 px-4 md:px-6 py-4 md:py-6" style={{ borderColor: "rgba(255,255,255,0.15)" }}
            >
              <p className="text-2xl md:text-3xl font-black text-white">{num}</p>
              <p className="text-sm font-semibold uppercase tracking-widest mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</p>
            </motion.div>
          ))}
          <p className="col-span-full text-[10px] uppercase tracking-widest pt-3 px-4" style={{ color: "rgba(255,255,255,0.25)" }}>
            Resultados medios de negocios que ya automatizan con nosotros
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Casos de uso ────────────────────────────────────────────────────────────
function UseCases() {
  const cases = [
    {
      num: "01",
      title: "RESERVAS AUTOMÁTICAS",
      desc: "Tu cliente reserva solo, recibe confirmación al instante y tú no tocas nada. Cero llamadas, cero WhatsApp manual.",
    },
    {
      num: "02",
      title: "RECORDATORIOS WHATSAPP",
      desc: "Se envían solos antes de cada cita. Los no-shows caen en picado.",
    },
    {
      num: "03",
      title: "RESEÑAS EN GOOGLE",
      desc: "Después de cada servicio, tu cliente recibe el enlace para dejarte reseña. Tú no mueves un dedo.",
    },
    {
      num: "04",
      title: "RESPUESTAS 24/7",
      desc: "Tu negocio responde consultas a cualquier hora. Tú descansas.",
    },
    {
      num: "05",
      title: "CRM AUTOMÁTICO",
      desc: "Cada cliente queda registrado, organizado y con seguimiento automático. Sin Excel, sin copiar datos a mano.",
    },
    {
      num: "06",
      title: "CAPTACIÓN DE LEADS",
      desc: "Cada nuevo contacto entra al sistema con todos sus datos. Nada se pierde, nada se olvida.",
    },
  ];

  return (
    <section id="que-automatizamos" className="bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b-4 border-black pb-8 md:pb-10 mb-0"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-black/40 mb-4">QUÉ AUTOMATIZAMOS</p>
          <h2 className="text-[clamp(32px,5vw,72px)] font-black text-black uppercase tracking-tight leading-[0.95]">
            LOS 6 AUTOMATISMOS<br />QUE TU NEGOCIO<br />NECESITA HOY.
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ background: "#f0ebff" }}
              className="p-6 md:p-8 transition-colors"
              style={{ borderRight: i % 3 !== 2 ? "4px solid #000" : "none", borderBottom: i < cases.length - 3 ? "4px solid #000" : "none" }}
            >
              <p className="text-4xl md:text-5xl font-black mb-4" style={{ color: V }}>{c.num}</p>
              <h3 className="text-base md:text-lg font-black text-black uppercase tracking-tight mb-3">{c.title}</h3>
              <p className="text-zinc-600 font-medium text-base md:text-lg leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Para quién ───────────────────────────────────────────────────────────────
function ForWhom() {
  return (
    <section className="border-b-4 border-black" style={{ background: V }}>
      <div className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-xs font-black uppercase tracking-[0.3em] text-white/60 mb-8">PARA QUIÉN</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[clamp(40px,5vw,64px)] font-black text-white uppercase tracking-tight leading-[0.95] mb-16"
        >
          ¿TE SUENA?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-10 border-2 border-white/30 md:border-r-4 md:border-r-white/30"
          >
            <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-6">CLÍNICAS Y CONSULTAS</h3>
            <ul className="space-y-3">
              {[
                "Confirmas citas por teléfono una por una",
                "Los pacientes se olvidan y no avisan",
                "El historial está en Excel o en papel",
                "Mandas facturas a mano",
                "No te da tiempo a hacer seguimiento",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white font-medium">
                  <span className="text-white/50 font-black mt-0.5">→</span> {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="p-10 border-2 border-white/30"
          >
            <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-6">NEGOCIOS Y SERVICIOS</h3>
            <ul className="space-y-3">
              {[
                "Gestionas reservas por WhatsApp a mano",
                "Los contactos entran por varios sitios y se pierden",
                "Envías recordatorios uno por uno",
                "No tienes datos claros de qué funciona",
                "Repites las mismas tareas cada semana",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white font-medium">
                  <span className="text-white/50 font-black mt-0.5">→</span> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        <div className="mt-12 p-8 border-2 border-white/30">
          <p className="text-2xl font-black text-white text-center">
            Si te has reconocido en 3 o más → <span className="underline underline-offset-4">tu negocio necesita automatizar.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Cómo funciona ────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { num: "01", title: "AUDITORÍA GRATIS", desc: "Te decimos qué automatizar y cuánto ahorras. 30 min. Sin compromiso.", tag: "DÍA 1" },
    { num: "02", title: "PROPUESTA EN 48H", desc: "Plan claro. Precios cerrados. Sin sorpresas.", tag: "DÍA 3" },
    { num: "03", title: "LO MONTAMOS", desc: "Sin parar tu negocio. Sin que nadie de tu equipo aprenda nada nuevo.", tag: "SEMANA 1–2" },
    { num: "04", title: "FUNCIONANDO", desc: "Todo en marcha. Soporte continuo incluido.", tag: "SEMANA 2–3" },
  ];

  return (
    <section className="bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b-4 border-black pb-10 mb-0"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-black/40 mb-4">CÓMO FUNCIONA</p>
          <h2 className="text-[clamp(40px,5vw,72px)] font-black text-black uppercase tracking-tight leading-[0.95]">
            EN 3 SEMANAS,<br />FUNCIONANDO.
          </h2>
        </motion.div>
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col md:grid md:grid-cols-[80px_1fr_auto] items-start gap-3 md:gap-8 border-b-4 border-black py-8 last:border-b-0"
          >
            <div className="flex items-center justify-between w-full md:block">
              <p className="text-5xl md:text-7xl font-black leading-none" style={{ color: V }}>{s.num}</p>
              <div className="md:hidden inline-block px-3 py-1 border-2 border-black">
                <span className="text-xs font-black uppercase tracking-widest">{s.tag}</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-black text-black uppercase tracking-tight mb-2">{s.title}</h3>
              <p className="text-zinc-600 font-medium text-lg md:text-xl max-w-2xl">{s.desc}</p>
            </div>
            <div className="hidden md:inline-block px-4 py-2 border-2 border-black self-start">
              <span className="text-xs font-black uppercase tracking-widest">{s.tag}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Precios ───────────────────────────────────────────────────────────────────
function Pricing() {
  const tiers = [
    {
      name: "AUTOMATIZACIÓN BÁSICA",
      price: "Desde 1.500€",
      desc: "Para eliminar el proceso que más tiempo te roba. Primer resultado visible en 2 semanas.",
      features: ["1 flujo de automatización", "Reservas o recordatorios", "Integración con 2 de tus herramientas", "Formación incluida", "Soporte 1 mes"],
      dark: false,
    },
    {
      name: "AUTOMATIZACIÓN COMPLETA",
      price: "Desde 3.000€",
      desc: "Para dejar de lado el trabajo mecánico de una vez. Flujos completos, datos conectados, operación sin manos.",
      features: ["Flujos ilimitados", "Reservas + fichas de clientes + facturación", "Integración con todas tus herramientas", "Panel de resultados semanal", "Soporte 3 meses incluido"],
      dark: true,
    },
    {
      name: "WEB + AUTOMATIZACIÓN",
      price: "Desde 4.000€",
      desc: "Presencia digital optimizada y operaciones automatizadas desde el primer día. Captáis, gestionáis y cerráis — el sistema se encarga del resto.",
      features: ["Web a medida incluida", "SEO local configurado", "Todos los flujos automáticos", "Fichas de clientes conectadas al formulario", "Soporte 6 meses incluido"],
      dark: false,
    },
  ];

  return (
    <section className="bg-black border-b-4 border-black relative">
      <div className="max-w-7xl mx-auto px-6 py-24 relative">
        <p className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: V }}>PRECIO</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[clamp(40px,5vw,72px)] font-black text-white uppercase tracking-tight leading-[0.95] mb-16"
        >
          PRECIOS CLAROS.<br />SIN SORPRESAS.
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <motion.div
              key={t.name}
              whileHover={{ y: -6 }}
              className="flex flex-col p-8 border-2"
              style={{ background: t.dark ? V : "#fff", borderColor: t.dark ? V : "#fff" }}
            >
              <p className="text-xs font-black uppercase tracking-[0.3em] mb-4" style={{ color: t.dark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.4)" }}>{t.name}</p>
              <p className="text-3xl font-black mb-4" style={{ color: t.dark ? "#fff" : "#000" }}>{t.price}</p>
              <p className="font-medium mb-6 text-lg" style={{ color: t.dark ? "rgba(255,255,255,0.8)" : "#52525b" }}>{t.desc}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-base font-semibold" style={{ color: t.dark ? "#fff" : "#000" }}>
                    <span className="w-4 h-4 flex items-center justify-center flex-shrink-0" style={{ background: t.dark ? "#fff" : V }}>
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3l2 2 4-4" stroke={t.dark ? V : "#fff"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <motion.a
                href="#contacto"
                whileHover={{ x: -3, y: -3 }}
                className="inline-block text-center py-4 font-black uppercase tracking-widest text-sm border-2"
                style={{ background: t.dark ? "#fff" : V, color: t.dark ? V : "#fff", borderColor: t.dark ? "#fff" : V, boxShadow: "4px 4px 0 rgba(0,0,0,0.3)" }}
              >
                ELEGIR ESTE PLAN →
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───────────────────────────────────────────────────────────────────────
function FAQ() {
  const faqs = [
    { q: "¿Necesitas cambiar las herramientas que ya usas?", a: "No. Trabajamos con lo que ya usas: calendario, WhatsApp, tu software de gestión, tu email. Las conectamos entre sí para que funcionen solas. No tiramos nada que funcione." },
    { q: "¿Ya tienes un sistema de reservas o fichas de clientes? ¿Podemos trabajar con él?", a: "Sí. Nos adaptamos a lo que ya tienes. Si funciona, lo integramos con el resto. Si tiene limitaciones, te lo decimos con transparencia antes de empezar." },
    { q: "¿Es muy complicado de mantener?", a: "No. Una vez implantado, los flujos funcionan solos. Te formamos para que puedas hacer ajustes simples sin depender de nosotros en el día a día." },
    { q: "¿Qué pasa si algo falla?", a: "Incluimos soporte activo durante el período acordado. Si algo no funciona, estamos disponibles el mismo día — no en 5 días hábiles con un ticket de soporte." },
    { q: "¿Cuánto tiempo tarda en implantarse?", a: "Entre 2 y 4 semanas, dependiendo de la complejidad. Los flujos más simples (como recordatorios de citas) pueden estar listos en menos de una semana." },
    { q: "¿Se puede hacer por fases?", a: "Sí, y es lo que recomendamos. Empezamos por el proceso que más tiempo te roba, ves el resultado, y si quieres seguimos. No tienes que comprometerte con todo de golpe." },
  ];

  return (
    <section className="bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="border-b-4 border-black pb-10 mb-0"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-black/40 mb-4">FAQ</p>
          <h2 className="text-[clamp(40px,5vw,72px)] font-black text-black uppercase tracking-tight leading-[0.95]">
            PREGUNTAS<br />FRECUENTES.
          </h2>
        </motion.div>
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="border-b-4 border-black py-8 last:border-b-0"
          >
            <p className="text-xl font-black text-black uppercase tracking-tight mb-3">{faq.q}</p>
            <p className="text-zinc-600 font-medium text-xl max-w-3xl">{faq.a}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── CTA Final ─────────────────────────────────────────────────────────────────
function CTAFinal() {
  return (
    <section id="contacto" className="border-b-4 border-black bg-black">
      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.3em] mb-6" style={{ color: V }}>HAZ LA PRUEBA</p>
            <h2 className="text-[clamp(40px,5vw,80px)] font-black text-white uppercase tracking-tight leading-[0.95]">
              ¿PREPARADO PARA<br />AUTOMATIZAR?
            </h2>
          </motion.div>
        <div className="flex flex-col gap-4 flex-shrink-0">
          <motion.a
            href="#contacto"
            whileHover={{ x: -4, y: -4 }}
            className="inline-block font-black text-white text-lg uppercase tracking-widest px-10 py-6 text-center"
            style={{ background: V, boxShadow: "6px 6px 0 rgba(67,0,255,0.4)", border: `3px solid ${V}` }}
          >
            QUIERO AUTOMATIZAR MI NEGOCIO →
          </motion.a>
          <p className="text-center text-xs font-medium" style={{ color: "rgba(255,255,255,0.3)" }}>
            Análisis inicial gratuito · Sin compromiso · Respuesta en menos de 24h
          </p>
          <Link to="/" className="text-center text-sm font-black uppercase tracking-widest underline underline-offset-4 pt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
            Volver al inicio →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-black py-10 px-8 md:px-16 flex justify-center border-t border-white/10">
      <Link to="/politica-de-privacidad" className="text-xs font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors">
        Privacidad
      </Link>
    </footer>
  );
}

// ─── Page export ───────────────────────────────────────────────────────────────
export default function PaginaAutomatizacion() {
  return (
    <div className="relative w-full">
      <Header />
      <Hero />
      <UseCases />
      <ForWhom />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <CTAFinal />
      <Footer />
    </div>
  );
}
