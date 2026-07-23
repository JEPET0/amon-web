import { motion } from "motion/react";
import logoAmonFondoOscuro from "@/recursos/logo-amon-fondo-oscuro.png";
import { useIdioma } from "@/i18n";

export default function LogoPortada() {
  const { t } = useIdioma();

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundImage: `url(${logoAmonFondoOscuro})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#1D1D1B",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="pointer-events-none absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm md:text-base font-medium tracking-wide text-white/70 text-center px-6">
            {t.portada.tagline}
          </p>
          <span className="text-sm md:text-base font-black uppercase tracking-[0.35em] text-white/60">
            {t.portada.desliza}
          </span>
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.35, 1, 0.35], y: [0, 8, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            <span className="text-3xl md:text-4xl leading-none text-white/80">↓</span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
