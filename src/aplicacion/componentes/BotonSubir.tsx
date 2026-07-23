import { AnimatePresence, motion } from "motion/react";
import { useIdioma } from "@/i18n";

type BotonSubirProps = {
  visible: boolean;
};

export default function BotonSubir({ visible }: BotonSubirProps) {
  const { t } = useIdioma();

  const subir = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={subir}
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.92 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center border-2 text-white md:bottom-8 md:right-8 md:h-14 md:w-14"
          style={{ background: "#4300FF", borderColor: "#4300FF", boxShadow: "4px 4px 0 rgba(67,0,255,0.35)" }}
          aria-label={t.comun.volverArriba}
          title={t.comun.volverArriba}
        >
          <span className="text-2xl font-black leading-none">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
